import type { Balance } from "./game";
import {
  V2,
  add,
  angleDifference,
  clamp,
  degToRad,
  dot,
  forwardOf,
  headingOf,
  len,
  lerp,
  lerpAngle,
  moveToward,
  moveTowardV,
  mulberry32,
  norm,
  rotateY,
  scale,
  sub,
  wrapAngle,
} from "./math";
import { World } from "./world";

export interface CameraSubject {
  pos: V2;
  vel: V2;
  /** Heading of the courier model, same convention as the camera yaw. */
  facingHeading: number;
  inputYaw: number;
}

export interface V3 {
  x: number;
  y: number;
  z: number;
}

export interface CameraPose {
  position: V3;
  lookAt: V3;
  fov: number;
  yaw: number;
  /** True on the tick of a cut, so the renderer does not interpolate through it. */
  cut: boolean;
}

/**
 * Port of the playtested BACK camera ("Sau lưng mới").
 * Algorithm: Camera design docs/Thiet_ke_camera_Chuyen_Hang_Cuoi.md, sections 3 to 7 and 9.
 * This build has flat ground, so the floor-height rules of section 3.2 are not ported.
 */
export class BackCamera {
  yaw: number;
  private speed = 0;
  private heading = 0;
  private headingTime = 0;
  private swinging = false;
  private wait = 0;
  /** While this runs, the leash is off too: any automatic turn would pull against the finger. */
  private manualHold = 0;
  private goal: number | null = null;
  private lookBack = false;
  private pressTime = -1;
  private restTime = 0;
  private lastStick: { x: number; y: number } | null = null;
  private leashEye: V2;
  private leashAngle: number;
  private anchor: V2;
  private ahead: V2 = { x: 0, z: 0 };
  private arm: number;
  private armHold = 0;
  private lift = 0;
  private cutPending = true;
  private shakeTime = 0;
  private shakeDuration = 0;
  private shakeAmplitude = 0;
  private readonly rng = mulberry32(7);

  constructor(private readonly b: Balance, subject: CameraSubject) {
    this.yaw = subject.facingHeading;
    this.leashAngle = this.yaw;
    this.leashEye = { ...subject.pos };
    this.anchor = { ...subject.pos };
    this.arm = b.CAMERA_01.camera_back_distance;
    this.syncLeash(subject);
  }

  private get c(): Balance["CAMERA_01"] {
    return this.b.CAMERA_01;
  }

  private leashLength(): number {
    return this.c.camera_back_distance * Math.cos(degToRad(this.c.camera_back_pitch_deg));
  }

  private syncLeash(s: CameraSubject): void {
    this.leashEye = add(s.pos, scale({ x: Math.sin(this.yaw), z: Math.cos(this.yaw) }, this.leashLength()));
    this.leashAngle = this.yaw;
  }

  private cutTo(yaw: number, s: CameraSubject): void {
    this.yaw = wrapAngle(yaw);
    this.speed = 0;
    this.goal = null;
    this.syncLeash(s);
    this.cutPending = true;
  }

  /** Cut to right behind the courier after a respawn or any other jump (GDD 13.6). */
  teleport(s: CameraSubject): void {
    this.anchor = { ...s.pos };
    this.ahead = { x: 0, z: 0 };
    this.arm = this.c.camera_back_distance;
    this.armHold = 0;
    this.lift = 0;
    this.lookBack = false;
    this.pressTime = -1;
    this.lastStick = null;
    this.restTime = 0;
    this.headingTime = 0;
    this.cutTo(s.facingHeading, s);
  }

  /**
   * Manual turn by the player. The automatic turn waits camera_back_action_delay afterwards,
   * as it does after the 180 button, so it does not pull against the finger.
   */
  turnBy(deltaYaw: number, s: CameraSubject): void {
    this.yaw = wrapAngle(this.yaw + deltaYaw);
    this.speed = 0;
    this.goal = null;
    this.swinging = false;
    this.headingTime = 0;
    this.wait = this.c.camera_back_action_delay;
    this.manualHold = this.c.camera_back_action_delay;
    this.syncLeash(s);
  }

  shake(amplitude: number, duration: number): void {
    this.shakeAmplitude = amplitude;
    this.shakeDuration = duration;
    this.shakeTime = duration;
  }

  /** Must run before the courier moves in the same tick (doc section 2). */
  updateInput(dt: number, stick: { x: number; y: number }, s: CameraSubject): void {
    const c = this.c;
    const length = Math.hypot(stick.x, stick.y);
    const resting = length <= this.b.PLAYER_01.joystick_deadzone;
    this.restTime = resting ? this.restTime + dt : 0;
    let turned = false;
    if (this.restTime >= c.camera_back_input_resync) {
      this.lastStick = null;
    } else if (!resting) {
      const firm = length > c.camera_back_input_firm;
      let apart = false;
      if (this.lastStick) {
        const a = Math.atan2(this.lastStick.y, this.lastStick.x);
        const bAngle = Math.atan2(stick.y, stick.x);
        apart = Math.abs(angleDifference(a, bAngle)) > degToRad(c.camera_back_input_turn_deg);
      }
      turned = firm && apart;
      if (firm || (this.lastStick && !apart)) this.lastStick = { ...stick };
    }
    if (this.restTime >= c.camera_back_input_resync || turned) {
      s.inputYaw = this.yaw + (this.lookBack ? Math.PI : 0);
      this.swinging = false;
      this.headingTime = 0;
    }
  }

  private updateButton(dt: number, held: boolean, s: CameraSubject): void {
    const c = this.c;
    if (held && this.pressTime < 0) this.pressTime = 0;
    if (held) {
      this.pressTime += dt;
      if (!this.lookBack && this.pressTime >= c.camera_back_look_back_hold) {
        this.lookBack = true;
        this.cutTo(this.yaw + Math.PI, s);
      }
      return;
    }
    if (this.pressTime < 0) return;
    if (this.lookBack) {
      this.lookBack = false;
      this.cutTo(this.yaw + Math.PI, s);
    } else if (Math.abs(angleDifference(this.yaw, s.facingHeading)) > degToRad(c.camera_back_cut_deg)) {
      this.cutTo(s.facingHeading, s);
    } else {
      this.goal = s.facingHeading;
    }
    this.pressTime = -1;
    this.wait = c.camera_back_action_delay;
  }

  private leashTarget(dt: number, s: CameraSubject): number {
    const c = this.c;
    const arm = sub(this.leashEye, s.pos);
    if (len(arm) > c.camera_back_leash_min_arm) {
      this.leashEye = add(s.pos, scale(norm(arm), this.leashLength()));
      const w = 1 - Math.exp(-dt / Math.max(c.camera_back_leash_smooth, c.camera_back_leash_smooth_floor));
      this.leashAngle = lerpAngle(this.leashAngle, Math.atan2(arm.x, arm.z), w);
    }
    const gap = angleDifference(this.yaw, this.leashAngle);
    return this.yaw + Math.sign(gap) * Math.max(Math.abs(gap) - degToRad(c.camera_back_leash_dead_deg), 0);
  }

  private updateYaw(dt: number, s: CameraSubject): void {
    const c = this.c;
    const moving = len(s.vel) > this.b.PLAYER_01.min_run_speed * c.camera_moving_speed_ratio;
    const heading = headingOf(s.vel);
    if (moving && Math.abs(angleDifference(heading, this.heading)) < degToRad(c.camera_back_heading_tolerance_deg)) {
      this.headingTime += dt;
    } else {
      this.heading = heading;
      this.headingTime = 0;
    }
    this.wait = Math.max(this.wait - dt, 0);
    this.manualHold = Math.max(this.manualHold - dt, 0);

    let target = this.yaw;
    let leashing = false;
    let swinging = false;
    if (this.goal !== null) {
      target = this.goal;
    } else if (this.manualHold === 0 && moving && !this.lookBack && Math.abs(angleDifference(this.yaw, heading)) < degToRad(c.camera_back_away_deg)) {
      if (this.wait === 0 && (this.swinging || this.headingTime >= c.camera_back_recenter_delay)) {
        swinging = true;
        target = heading;
      } else {
        leashing = true;
        target = this.leashTarget(dt, s);
      }
    }

    const diff = angleDifference(this.yaw, target);
    const resting = Math.abs(diff) < degToRad(c.camera_back_rest_deg);
    if (this.goal !== null && resting) this.goal = null;
    this.swinging = swinging && !resting;
    const top = degToRad(c.camera_back_yaw_speed);
    const accel = top / c.camera_back_yaw_ease;
    const wanted = resting ? 0 : Math.sign(diff) * Math.min(top, Math.sqrt(2 * accel * Math.abs(diff)));
    this.speed = moveToward(this.speed, wanted, accel * dt);
    this.yaw = wrapAngle(this.yaw + this.speed * dt);
    if (!leashing) this.syncLeash(s);
  }

  private follow(dt: number, s: CameraSubject, target: V2 | null): void {
    const c = this.c;
    const forward = forwardOf(this.yaw);
    const along = clamp(dot(s.vel, forward) / this.b.PLAYER_01.run_speed, 0, 1);
    this.ahead = moveTowardV(this.ahead, scale(forward, c.camera_back_look_ahead * along), c.camera_back_look_ahead_speed * dt);
    let bias: V2 = { x: 0, z: 0 };
    if (target) {
      const half = scale(sub(target, s.pos), 0.5);
      const l = len(half);
      bias = l > c.camera_target_bias_max ? scale(half, c.camera_target_bias_max / l) : half;
    }
    const goal = add(add(s.pos, this.ahead), bias);
    const w = 1 - Math.exp(-c.camera_follow_lerp * dt);
    this.anchor = { x: lerp(this.anchor.x, goal.x, w), z: lerp(this.anchor.z, goal.z, w) };
  }

  private updateLift(dt: number, s: CameraSubject, world: World): void {
    const c = this.c;
    const back = { x: Math.sin(this.yaw), z: Math.cos(this.yaw) };
    const ahead = dot(sub(this.anchor, s.pos), back);
    const reach = c.camera_back_min_arm + Math.max(ahead, 0);
    const y = c.camera_look_height;
    const fraction = world.cameraArmFraction(s.pos, y, add(s.pos, scale(back, reach)), y, c.camera_collision_radius);
    let needed = 0;
    if (fraction < 1) {
      const fit = clamp((reach * Math.max(fraction, 0) - ahead) / c.camera_back_min_arm, 0, 1);
      const base = degToRad(c.camera_back_pitch_deg);
      needed = clamp(Math.acos(fit) - base, 0, degToRad(c.camera_max_pitch_deg) - base);
    }
    const step = (needed - this.lift) * (1 - Math.exp(-c.camera_lift_lerp * dt));
    const cap = degToRad(c.camera_back_yaw_speed) * dt;
    this.lift += clamp(step, -cap, cap);
  }

  update(dt: number, s: CameraSubject, world: World, target: V2 | null, flipHeld: boolean): CameraPose {
    const c = this.c;
    this.updateButton(dt, flipHeld, s);
    this.updateYaw(dt, s);
    this.follow(dt, s, target);
    this.updateLift(dt, s, world);

    const pitch = degToRad(c.camera_back_pitch_deg) + this.lift;
    const offset = rotateY({ x: 0, z: Math.cos(pitch) }, this.yaw);
    const anchorY = c.camera_look_height;
    const desired: V3 = {
      x: this.anchor.x + offset.x * c.camera_back_distance,
      y: anchorY + Math.sin(pitch) * c.camera_back_distance,
      z: this.anchor.z + offset.z * c.camera_back_distance,
    };
    const pivotY = c.camera_look_height;
    const flat = sub({ x: desired.x, z: desired.z }, s.pos);
    const full = Math.hypot(flat.x, flat.z, desired.y - pivotY);
    const fraction = world.cameraArmFraction(s.pos, pivotY, { x: desired.x, z: desired.z }, desired.y, c.camera_collision_radius);
    let reach = full * Math.min(fraction, 1);
    // A post beside the courier must not act like a wall behind it: below the minimum arm,
    // only something that really stands between camera and courier may pull the camera in (doc 7.2).
    if (reach < c.camera_back_min_arm && world.cameraRayClear(s.pos, pivotY, { x: desired.x, z: desired.z }, desired.y)) {
      reach = Math.min(c.camera_back_min_arm, full);
    }
    if (reach < this.arm) {
      this.arm = reach;
      this.armHold = c.camera_back_arm_hold;
    } else {
      this.armHold = Math.max(this.armHold - dt, 0);
      if (this.armHold === 0) {
        const w = 1 - Math.exp((-c.camera_back_arm_return_tau_count / c.camera_back_arm_return) * dt);
        this.arm = lerp(this.arm, reach, w);
      }
    }
    this.arm = clamp(this.arm, c.camera_collision_radius, full);
    const k = full > 1e-6 ? this.arm / full : 0;
    const position: V3 = {
      x: s.pos.x + flat.x * k,
      y: pivotY + (desired.y - pivotY) * k,
      z: s.pos.z + flat.z * k,
    };
    const chestY = c.courier_chest_height;
    const lookAt: V3 = {
      x: lerp(s.pos.x, this.anchor.x, k),
      y: lerp(chestY, anchorY, k),
      z: lerp(s.pos.z, this.anchor.z, k),
    };

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(this.shakeTime - dt, 0);
      const strength = this.shakeAmplitude * (this.shakeTime / this.shakeDuration);
      const side = (this.rng() * 2 - 1) * strength;
      const up = (this.rng() * 2 - 1) * strength;
      // Shake along the camera's own right and up axes so it reads the same at every yaw (GDD 13.6).
      const right = { x: Math.cos(this.yaw), z: -Math.sin(this.yaw) };
      for (const p of [position, lookAt]) {
        p.x += right.x * side;
        p.z += right.z * side;
        p.y += up;
      }
    }

    const cut = this.cutPending;
    this.cutPending = false;
    return { position, lookAt, fov: c.camera_back_fov, yaw: this.yaw, cut };
  }
}
