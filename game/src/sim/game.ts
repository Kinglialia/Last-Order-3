import balanceJson from "../../data/balance.json";
import { BackCamera, CameraPose } from "./camera";
import { Goblin } from "./enemy";
import {
  V2,
  add,
  angleDifference,
  clamp,
  closestOnSegment,
  degToRad,
  dist,
  headingOf,
  len,
  lerp,
  moveToward,
  norm,
  rotateY,
  scale,
  sub,
} from "./math";
import { MapData, World, toV2 } from "./world";

export type Balance = typeof balanceJson;

export const TICK = 1 / 60;
const HAND_HEIGHT = 1.2;
const BODY_HIT_HEIGHT = 0.7;
/** The auto-approach stops this far outside the range line, so equal throw range and detection radius do not trigger an alert. */
const RANGE_SLACK = 0.02;

export interface InputFrame {
  /** x: right is positive. y: back is positive. Length is at most 1. */
  stick: { x: number; y: number };
  throwPressed: boolean;
  actionPressed: boolean;
  flipHeld: boolean;
  /** Manual camera turn for this tick, in radians. Positive turns the view to the left. */
  lookYaw?: number;
}

export const NO_INPUT: InputFrame = { stick: { x: 0, y: 0 }, throwPressed: false, actionPressed: false, flipHeld: false };

export type ThrowDenyReason = "no_fruit" | "no_target" | "too_far";

export type GameEvent =
  | { type: "enemy_alert"; id: string }
  | { type: "enemy_lost"; id: string }
  | { type: "enemy_windup"; id: string }
  | { type: "enemy_attack"; id: string; hit: boolean }
  | { type: "enemy_feared"; id: string }
  | { type: "throw_started"; targetId: string }
  | { type: "throw_released"; projectileId: number }
  | { type: "throw_denied"; reason: ThrowDenyReason }
  | { type: "fruit_hit"; projectileId: number; targetId: string; pos: V2; dir: V2 }
  | { type: "fruit_blocked"; projectileId: number; pos: V2; height: number }
  | { type: "player_hit"; hearts: number; from: V2 }
  | { type: "player_died" }
  | { type: "resource_picked"; id: string; amount: number }
  | { type: "action_started"; kind: ActionKind }
  | { type: "action_cancelled" }
  | { type: "delivered"; order: string; gold: number; xp: number };

export type ActionKind = "deliver" | "pick";

export interface Projectile {
  id: number;
  start: V2;
  targetId: string;
  /** Last position of the target, used if the target leaves the scene. */
  aim: V2;
  pos: V2;
  height: number;
  time: number;
  flightTime: number;
  peak: number;
}

export interface PlayerState {
  pos: V2;
  vel: V2;
  speed: number;
  moveDir: V2;
  facingHeading: number;
  inputYaw: number;
  hearts: number;
  maxHearts: number;
  protect: number;
  recoil: { dir: V2; left: number } | null;
}

interface Swing {
  targetId: string;
  time: number;
}

interface Approach {
  targetId: string;
  time: number;
  travelled: number;
}

export interface ResourceState {
  id: string;
  pos: V2;
  yield: number;
  full: boolean;
}

export class Game {
  readonly world: World;
  readonly flags = new Set<string>();
  readonly player: PlayerState;
  readonly enemies: Goblin[];
  readonly projectiles: Projectile[] = [];
  readonly resources: ResourceState[];
  readonly camera: BackCamera;
  cameraPose: CameraPose;
  tomatoes: number;
  gold = 0;
  xp = 0;
  carrying: string | null = "D01";
  time = 0;
  hitstop = 0;
  swing: Swing | null = null;
  pending: { targetId: string } | null = null;
  approach: Approach | null = null;
  action: { kind: ActionKind; time: number; duration: number; refId: string } | null = null;
  private heldThrow = false;
  private heldAction = false;
  private nextProjectileId = 1;
  private readonly spawnPos: V2;
  private readonly spawnHeading: number;

  constructor(readonly map: MapData, readonly balance: Balance = balanceJson) {
    this.world = new World(map, this.flags);
    this.spawnPos = toV2(map.spawn.pos);
    this.spawnHeading = headingOf(toV2(map.spawn.facing));
    const p = balance.PLAYER_01;
    this.player = {
      pos: { ...this.spawnPos },
      vel: { x: 0, z: 0 },
      speed: 0,
      moveDir: toV2(map.spawn.facing),
      facingHeading: this.spawnHeading,
      inputYaw: this.spawnHeading,
      hearts: p.health_hearts_start,
      maxHearts: p.health_hearts_start,
      protect: 0,
      recoil: null,
    };
    this.enemies = map.enemies.map(
      (e) => new Goblin({ id: e.id, anchor: toV2(e.anchor), restFacing: toV2(e.rest_facing), idle: e.idle }, balance),
    );
    this.resources = map.resources.map((r) => ({ id: r.id, pos: toV2(r.pos), yield: r.yield, full: true }));
    this.tomatoes = balance.DELIVERY_01.D01.tomatoes_on_accept;
    this.flags.add("d01_tomatoes_granted");
    this.camera = new BackCamera(balance, this.player);
    this.cameraPose = this.camera.update(0, this.player, this.world, null, false);
  }

  enemy(id: string): Goblin | undefined {
    return this.enemies.find((e) => e.id === id);
  }

  /** Nearest enemy the courier may throw at now (GDD 3.5.1). */
  throwTarget(): Goblin | null {
    const radius = this.balance.PLAYER_01.target_acquisition_radius;
    let best: Goblin | null = null;
    let bestDist = Infinity;
    for (const e of this.enemies) {
      const d = dist(e.pos, this.player.pos);
      if (d <= radius && d < bestDist && this.world.hasLineOfSight(this.player.pos, e.pos)) {
        best = e;
        bestDist = d;
      }
    }
    return best;
  }

  /** What the Action button would do at this spot, or null. */
  actionContext(): { kind: ActionKind; refId: string } | null {
    const radius = this.balance.DELIVERY_01.delivery_interaction_radius;
    for (const npc of this.map.npcs) {
      if (this.carrying === npc.order && dist(toV2(npc.pos), this.player.pos) <= radius) return { kind: "deliver", refId: npc.id };
    }
    for (const r of this.resources) {
      if (r.full && dist(r.pos, this.player.pos) <= radius) return { kind: "pick", refId: r.id };
    }
    return null;
  }

  /** A point on the order's guide path a short way ahead of the courier, for the direction marker. */
  guidePoint(lookAhead = 8): V2 | null {
    if (!this.carrying) return null;
    const path = this.map.paths[this.map.orders[this.carrying].guide_path].map(toV2);
    let bestIndex = 0;
    let bestPoint = path[0];
    let bestDist = Infinity;
    for (let i = 0; i + 1 < path.length; i++) {
      const c = closestOnSegment(this.player.pos, path[i], path[i + 1]);
      const d = dist(c, this.player.pos);
      if (d < bestDist) {
        bestDist = d;
        bestIndex = i;
        bestPoint = c;
      }
    }
    let left = lookAhead;
    let point = bestPoint;
    for (let i = bestIndex; i + 1 < path.length; i++) {
      const d = dist(point, path[i + 1]);
      if (d >= left) return add(point, scale(norm(sub(path[i + 1], point)), left));
      left -= d;
      point = path[i + 1];
    }
    return point;
  }

  step(dt: number, input: InputFrame): GameEvent[] {
    const events: GameEvent[] = [];
    if (this.hitstop > 0) {
      // Hitstop freezes the whole scene and the gameplay clock with it, so no timing window changes.
      this.hitstop = Math.max(this.hitstop - dt, 0);
      // A press during the freeze must not be lost: it runs on the first live tick.
      this.heldThrow ||= input.throwPressed;
      this.heldAction ||= input.actionPressed;
      return events;
    }
    this.time += dt;
    this.camera.updateInput(dt, input.stick, this.player);
    const pushing = Math.hypot(input.stick.x, input.stick.y) > this.balance.PLAYER_01.joystick_deadzone;
    if (input.throwPressed || this.heldThrow) this.pressThrow(pushing, events);
    if (input.actionPressed || this.heldAction) this.pressAction(events);
    this.heldThrow = this.heldAction = false;
    this.stepPlayer(dt, input, events);
    this.stepThrow(dt, events);
    this.stepAction(dt, input, events);
    for (const e of this.enemies) {
      const others = this.enemies.filter((o) => o !== e).map((o) => o.body);
      const before = events.length;
      e.step(dt, { pos: this.player.pos, radius: this.balance.PLAYER_01.body_radius }, this.world, others, events);
      for (let i = before; i < events.length; i++) {
        const ev = events[i];
        if (ev.type === "enemy_attack" && ev.hit) this.hitPlayer(e.pos, events);
      }
    }
    this.stepProjectiles(dt, events);
    const target = this.swing || this.approach ? this.enemy((this.swing ?? this.approach)!.targetId) : this.throwTarget();
    if (input.lookYaw) this.camera.turnBy(input.lookYaw, this.player);
    this.cameraPose = this.camera.update(dt, this.player, this.world, target ? target.pos : null, input.flipHeld);
    return events;
  }

  private pressThrow(pushing: boolean, events: GameEvent[]): void {
    // The fruit of a running swing is already spoken for.
    if (this.tomatoes - (this.swing ? 1 : 0) <= 0) {
      events.push({ type: "throw_denied", reason: "no_fruit" });
      return;
    }
    const target = this.throwTarget();
    if (!target) {
      events.push({ type: "throw_denied", reason: "no_target" });
      return;
    }
    if (this.swing) {
      this.pending = { targetId: target.id };
      return;
    }
    if (dist(target.pos, this.player.pos) <= this.balance.FRUIT_TOMATO_01.throw_range + RANGE_SLACK) {
      this.startSwing(target.id, events);
    } else if (pushing) {
      // The stick cancels an auto-approach at once (GDD 3.5.1), so the press can only report "too far".
      events.push({ type: "throw_denied", reason: "too_far" });
    } else if (!this.approach) {
      // A second press must not restart the path and time limits, or taps would chase without end.
      this.approach = { targetId: target.id, time: 0, travelled: 0 };
    }
  }

  private startSwing(targetId: string, events: GameEvent[]): void {
    this.approach = null;
    this.swing = { targetId, time: 0 };
    events.push({ type: "throw_started", targetId });
  }

  private stepThrow(dt: number, events: GameEvent[]): void {
    if (!this.swing) return;
    const target = this.enemy(this.swing.targetId);
    this.swing.time += dt;
    if (!target) {
      this.swing = null;
      return;
    }
    if (this.swing.time < this.balance.FRUIT_COMMON.throw_animation_duration) return;
    const range = dist(target.pos, this.player.pos);
    this.tomatoes -= this.balance.FRUIT_COMMON.fruit_consumption;
    const projectile: Projectile = {
      id: this.nextProjectileId++,
      start: { ...this.player.pos },
      targetId: target.id,
      aim: { ...target.pos },
      pos: { ...this.player.pos },
      height: HAND_HEIGHT,
      time: 0,
      flightTime: Math.max(range / this.balance.FRUIT_TOMATO_01.projectile_speed, TICK),
      peak: range * this.balance.THROW_FEEL_01.arc_peak_height_ratio,
    };
    this.projectiles.push(projectile);
    events.push({ type: "throw_released", projectileId: projectile.id });
    this.swing = null;
    const queued = this.pending;
    this.pending = null;
    if (!queued || this.tomatoes <= 0) return;
    const next = this.enemy(queued.targetId);
    const valid =
      next &&
      dist(next.pos, this.player.pos) <= this.balance.FRUIT_TOMATO_01.throw_range + RANGE_SLACK &&
      this.world.hasLineOfSight(this.player.pos, next.pos);
    if (valid) this.startSwing(next.id, events);
  }

  private stepProjectiles(dt: number, events: GameEvent[]): void {
    const hitRadius = this.balance.FRUIT_COMMON.fruit_hit_radius;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      const target = this.enemy(pr.targetId);
      if (target) pr.aim = { ...target.pos };
      const from = pr.pos;
      const fromHeight = pr.height;
      pr.time += dt;
      const u = clamp(pr.time / pr.flightTime, 0, 1);
      const heightAt = (k: number) => lerp(HAND_HEIGHT, BODY_HIT_HEIGHT, k) + 4 * pr.peak * k * (1 - k);
      const to = { x: lerp(pr.start.x, pr.aim.x, u), z: lerp(pr.start.z, pr.aim.z, u) };
      const toHeight = heightAt(u);
      const blockedAt = this.world.fruitBlock(from, to, (t) => lerp(fromHeight, toHeight, t));
      if (blockedAt !== null) {
        const pos = add(from, scale(sub(to, from), blockedAt));
        events.push({ type: "fruit_blocked", projectileId: pr.id, pos, height: lerp(fromHeight, toHeight, blockedAt) });
        this.projectiles.splice(i, 1);
        continue;
      }
      pr.pos = to;
      pr.height = toHeight;
      // The first body on the flight path takes the fruit, not only the chosen target (GDD 3.5.2).
      const struck =
        u >= 1
          ? target ?? null
          : this.enemies.find((e) => e.id !== pr.targetId && toHeight < 1.3 && dist(e.pos, to) <= e.radius + hitRadius) ?? null;
      if (struck) {
        const dir = norm(sub(struck.pos, pr.start));
        struck.applyFear(this.player.pos, events);
        events.push({ type: "fruit_hit", projectileId: pr.id, targetId: struck.id, pos: { ...struck.pos }, dir });
        this.hitstop = this.balance.THROW_FEEL_01.hitstop_duration;
        this.camera.shake(this.balance.THROW_FEEL_01.hit_shake_amplitude, this.balance.THROW_FEEL_01.hit_shake_duration);
        this.projectiles.splice(i, 1);
      } else if (u >= 1) {
        events.push({ type: "fruit_blocked", projectileId: pr.id, pos: to, height: 0 });
        this.projectiles.splice(i, 1);
      }
    }
  }

  private pressAction(events: GameEvent[]): void {
    if (this.action) return;
    const ctx = this.actionContext();
    if (!ctx) return;
    const duration =
      ctx.kind === "pick" ? this.balance.INTERACT_01.harvest_action_duration : this.balance.DELIVERY_01.delivery_action_duration;
    this.action = { kind: ctx.kind, time: 0, duration, refId: ctx.refId };
    events.push({ type: "action_started", kind: ctx.kind });
  }

  private stepAction(dt: number, input: InputFrame, events: GameEvent[]): void {
    if (!this.action) return;
    const moving = Math.hypot(input.stick.x, input.stick.y) > this.balance.PLAYER_01.joystick_deadzone;
    if (moving || this.player.recoil) {
      this.action = null;
      events.push({ type: "action_cancelled" });
      return;
    }
    this.action.time += dt;
    if (this.action.time < this.action.duration) return;
    const done = this.action;
    this.action = null;
    if (done.kind === "deliver") {
      this.commitDelivery(events);
      return;
    }
    const resource = this.resources.find((r) => r.id === done.refId);
    if (!resource || !resource.full) return;
    resource.full = false;
    const amount = this.balance.INTERACT_01.wild_pick_yield;
    this.tomatoes += amount;
    events.push({ type: "resource_picked", id: resource.id, amount });
  }

  /** One commit: a repeated call must not pay the reward twice (GDD 12.3). */
  private commitDelivery(events: GameEvent[]): void {
    const order = this.carrying;
    if (!order || this.flags.has(`delivery_${order}_completed`)) return;
    const reward = (this.balance.DELIVERY_01 as unknown as Record<string, { gold: number; xp: number }>)[order];
    this.carrying = null;
    for (const flag of this.map.orders[order].on_deliver_flags) this.flags.add(flag);
    this.gold += reward.gold;
    this.xp += reward.xp;
    events.push({ type: "delivered", order, gold: reward.gold, xp: reward.xp });
  }

  private hitPlayer(from: V2, events: GameEvent[]): void {
    const p = this.balance.PLAYER_01;
    const pl = this.player;
    if (pl.protect > 0) return;
    pl.hearts = Math.max(pl.hearts - p.standard_enemy_hit_damage, 0);
    pl.protect = p.hit_protection_after_damage;
    const away = norm(sub(pl.pos, from));
    pl.recoil = { dir: len(away) > 0 ? away : { x: 0, z: 1 }, left: p.hit_recoil_duration };
    this.swing = null;
    this.pending = null;
    this.approach = null;
    if (this.action) {
      this.action = null;
      events.push({ type: "action_cancelled" });
    }
    this.camera.shake(this.balance.CAMERA_01.camera_hit_shake, this.balance.CAMERA_01.camera_shake_duration);
    events.push({ type: "player_hit", hearts: pl.hearts, from: { ...from } });
    if (pl.hearts <= 0) {
      pl.pos = { ...this.spawnPos };
      pl.vel = { x: 0, z: 0 };
      pl.speed = 0;
      pl.recoil = null;
      pl.hearts = pl.maxHearts;
      pl.facingHeading = this.spawnHeading;
      pl.inputYaw = this.spawnHeading;
      this.action = null;
      this.camera.teleport(pl);
      events.push({ type: "player_died" });
    }
  }

  private stepPlayer(dt: number, input: InputFrame, events: GameEvent[]): void {
    const p = this.balance.PLAYER_01;
    const pl = this.player;
    pl.protect = Math.max(pl.protect - dt, 0);
    const bodies = this.enemies.map((e) => e.body);
    const before = pl.pos;

    if (pl.recoil) {
      const speed = p.hit_recoil_distance / p.hit_recoil_duration;
      pl.pos = this.world.resolve(add(pl.pos, scale(pl.recoil.dir, speed * dt)), p.body_radius, bodies);
      pl.recoil.left -= dt;
      if (pl.recoil.left <= 0) pl.recoil = null;
      pl.speed = 0;
      pl.vel = { x: 0, z: 0 };
      return;
    }

    const stickLength = Math.min(Math.hypot(input.stick.x, input.stick.y), 1);
    const pushing = stickLength > p.joystick_deadzone;
    let wanted = 0;
    if (pushing) {
      this.approach = null;
      pl.moveDir = norm(rotateY({ x: input.stick.x, z: input.stick.y }, pl.inputYaw));
      wanted = lerp(p.min_run_speed, p.run_speed, (stickLength - p.joystick_deadzone) / (1 - p.joystick_deadzone));
    } else if (this.approach) {
      wanted = this.stepApproach(dt, events);
    }
    const rate = wanted > pl.speed ? p.acceleration : p.deceleration;
    pl.speed = moveToward(pl.speed, wanted, rate * dt);
    if (this.approach) pl.speed = Math.min(pl.speed, wanted);
    pl.pos = this.world.resolve(add(pl.pos, scale(pl.moveDir, pl.speed * dt)), p.body_radius, bodies);
    const moved = sub(pl.pos, before);
    // A courier who runs into a wall slows to the real speed, so the camera does not see a run in place.
    pl.speed = Math.min(pl.speed, len(moved) / dt);
    pl.vel = scale(moved, 1 / dt);
    if (this.approach) this.approach.travelled += len(moved);

    const swingTarget = this.swing ? this.enemy(this.swing.targetId) : undefined;
    const faceGoal = swingTarget && pl.speed < p.min_run_speed ? headingOf(sub(swingTarget.pos, pl.pos)) : pl.speed > 0.1 ? headingOf(pl.moveDir) : null;
    if (faceGoal !== null) {
      const diff = angleDifference(pl.facingHeading, faceGoal);
      const maxTurn = degToRad(p.turn_speed_deg) * dt;
      pl.facingHeading += clamp(diff, -maxTurn, maxTurn);
    }
  }

  /** Walks the courier into throw range, within the path and time limits of GDD 3.5.1. Returns the wanted speed. */
  private stepApproach(dt: number, events: GameEvent[]): number {
    const p = this.balance.PLAYER_01;
    const ap = this.approach!;
    const target = this.enemy(ap.targetId);
    if (!target) {
      this.approach = null;
      return 0;
    }
    const gap = dist(target.pos, this.player.pos) - this.balance.FRUIT_TOMATO_01.throw_range;
    if (gap <= RANGE_SLACK) {
      // The courier plants both feet: a slide past the range line would walk it into the detection radius.
      this.player.speed = 0;
      this.startSwing(target.id, events);
      return 0;
    }
    ap.time += dt;
    const left = p.auto_approach_path_limit - ap.travelled;
    if (ap.time >= p.auto_approach_timeout || left <= 1e-6) {
      this.approach = null;
      this.player.speed = 0;
      events.push({ type: "throw_denied", reason: "too_far" });
      return 0;
    }
    this.player.moveDir = norm(sub(target.pos, this.player.pos));
    return Math.min(p.run_speed, (gap - RANGE_SLACK / 2) / dt, left / dt);
  }
}
