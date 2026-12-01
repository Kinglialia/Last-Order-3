import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { EnemyState } from "../sim/enemy";
import { addOutline, toonMaterial } from "./toon";

/** Model yaw (rotation.y of a model that faces +Z) for a sim heading. */
export const yawFromHeading = (heading: number): number => heading + Math.PI;

const LOWER_BODY = /^(Root|Hips|.*(UpperLeg|LowerLeg|Foot|Toes).*)\./;
const THROW_RELEASE_FRACTION = 0.42;
/** Share of the sprint clip at full run speed. More than this leans the short body too far forward. */
const SPRINT_SHARE = 0.25;
/** Backward pitch added while running, in radians, so the short body does not dive head first. */
const UPRIGHT_SPINE = 0.14;
const UPRIGHT_NECK = 0.16;
const BLEND_RATE = 9;
const MAX_CADENCE = 2.4;
const OVERLAY_FADE = 0.12;

function splitClip(clip: THREE.AnimationClip): { upper: THREE.AnimationClip; lower: THREE.AnimationClip } {
  // The backpack is driven by a spring in CourierView, so the clips must not move it.
  const upper = clip.tracks.filter((t) => !LOWER_BODY.test(t.name) && !t.name.startsWith("Backpack."));
  const lower = clip.tracks.filter((t) => LOWER_BODY.test(t.name));
  return {
    upper: new THREE.AnimationClip(`${clip.name}_upper`, clip.duration, upper),
    lower: new THREE.AnimationClip(`${clip.name}_lower`, clip.duration, lower),
  };
}

const LOCOMOTION = ["Walk_Loop", "Jog_Fwd_Loop", "Sprint_Loop"] as const;
type Gait = (typeof LOCOMOTION)[number];
const X_AXIS = new THREE.Vector3(1, 0, 0);
const PACK_SWING = new THREE.Quaternion();

interface GaitInfo {
  upper: THREE.AnimationAction;
  lower: THREE.AnimationAction;
  duration: number;
  /** Ground the feet cover in one cycle, measured from the clip on this model. */
  stride: number;
  /** Speed at which this clip's feet do not slide. */
  speed: number;
  weight: number;
}

/**
 * Courier model view. Locomotion is a speed-driven blend of walk, jog and sprint whose phases stay
 * locked, and the cycle rate follows the ground speed so the feet match the ground.
 */
export class CourierView {
  readonly root = new THREE.Group();
  private mixer!: THREE.AnimationMixer;
  private model!: THREE.Object3D;
  private baseY = 0;
  private readonly upper = new Map<string, THREE.AnimationAction>();
  private readonly lower = new Map<string, THREE.AnimationAction>();
  private readonly gaits = new Map<Gait, GaitInfo>();
  private idleWeight = 1;
  private phase = 0;
  private lastStep = 0;
  private lastYaw = 0;
  private lastSpeed = 0;
  private lean = 0;
  private bank = 0;
  private overlay: THREE.AnimationAction | null = null;
  private overlayLeft = 0;
  private overlayWeight = 0;
  private flash = 0;
  private spine: THREE.Object3D | null = null;
  private neck: THREE.Object3D | null = null;
  private backpack: THREE.Object3D | null = null;
  private readonly backpackRest = new THREE.Quaternion();
  private readonly uprightSpine = new THREE.Quaternion();
  private readonly uprightNeck = new THREE.Quaternion();
  private packAngle = 0;
  private packVelocity = 0;
  private readonly materials: THREE.MeshToonMaterial[] = [];

  static async load(url: string, height: number): Promise<CourierView> {
    const gltf = await new GLTFLoader().loadAsync(url);
    const view = new CourierView();
    const model = gltf.scene;
    const box = new THREE.Box3().setFromObject(model);
    const scale = height / (box.max.y - box.min.y);
    model.scale.setScalar(scale);
    model.position.y = -box.min.y * scale;
    const skinned: THREE.SkinnedMesh[] = [];
    model.traverse((o) => {
      if (o instanceof THREE.SkinnedMesh) skinned.push(o);
    });
    for (const mesh of skinned) {
      const source = mesh.material as THREE.MeshStandardMaterial;
      const material = toonMaterial(source.map ? 0xffffff : source.color, { map: source.map ?? undefined });
      view.materials.push(material);
      mesh.material = material;
      mesh.castShadow = true;
      mesh.frustumCulled = false;
      addOutline(mesh, 0.012 / scale);
    }
    view.model = model;
    view.baseY = model.position.y;
    view.spine = model.getObjectByName("Spine") ?? null;
    view.neck = model.getObjectByName("Neck") ?? null;
    view.backpack = model.getObjectByName("Backpack") ?? null;
    if (view.backpack) view.backpackRest.copy(view.backpack.quaternion);
    view.root.add(model);
    view.mixer = new THREE.AnimationMixer(model);
    for (const clip of gltf.animations) {
      const parts = splitClip(clip);
      view.upper.set(clip.name, view.mixer.clipAction(parts.upper));
      view.lower.set(clip.name, view.mixer.clipAction(parts.lower));
    }
    for (const name of ["Idle_Loop", ...LOCOMOTION]) {
      for (const set of [view.upper, view.lower]) {
        const action = set.get(name);
        if (!action) throw new Error(`courier model has no "${name}" clip`);
        action.play();
        action.setEffectiveWeight(name === "Idle_Loop" ? 1 : 0);
      }
    }
    for (const name of LOCOMOTION) {
      const upper = view.upper.get(name)!;
      const lower = view.lower.get(name)!;
      // The mixer does not advance these: update() sets their time from one shared phase.
      upper.timeScale = lower.timeScale = 0;
      const duration = lower.getClip().duration;
      const stride = view.measureStride(lower, scale);
      view.gaits.set(name, { upper, lower, duration, stride, speed: stride / duration, weight: 0 });
    }
    return view;
  }

  /**
   * Ground one cycle covers when the planted foot does not slide, in metres.
   * While a foot is planted it moves back under the body at exactly the ground speed, so the clip's
   * own speed is the backward speed of the foot during its low, planted part of the cycle.
   */
  private measureStride(action: THREE.AnimationAction, scale: number): number {
    const foot = this.model.getObjectByName("LeftFoot");
    const hips = this.model.getObjectByName("Hips");
    if (!foot || !hips) return 1;
    const duration = action.getClip().duration;
    const p = new THREE.Vector3();
    const h = new THREE.Vector3();
    const idle = this.lower.get("Idle_Loop")!;
    idle.setEffectiveWeight(0);
    action.setEffectiveWeight(1);
    const samples = 48;
    const forward: number[] = [];
    const height: number[] = [];
    for (let i = 0; i < samples; i++) {
      action.time = (i / samples) * duration;
      this.mixer.update(0);
      this.model.updateMatrixWorld(true);
      foot.getWorldPosition(p);
      hips.getWorldPosition(h);
      forward.push(p.z - h.z);
      height.push(p.y);
    }
    action.setEffectiveWeight(0);
    idle.setEffectiveWeight(1);
    action.time = 0;
    this.mixer.update(0);
    const low = Math.min(...height);
    const band = (Math.max(...height) - low) * 0.2;
    const step = duration / samples;
    const speeds: number[] = [];
    for (let i = 0; i < samples; i++) {
      const next = (i + 1) % samples;
      const back = (forward[i] - forward[next]) / step;
      if (height[i] <= low + band && height[next] <= low + band && back > 0) speeds.push(back);
    }
    if (speeds.length === 0) return 0.5 * scale;
    speeds.sort((a, b) => a - b);
    const planted = speeds[Math.floor(speeds.length * 0.6)];
    return planted * duration;
  }

  private playUpper(name: string, timeScale: number): void {
    const action = this.upper.get(name);
    if (!action) return;
    this.overlay?.stop();
    action.reset();
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    action.timeScale = timeScale;
    action.setEffectiveWeight(0);
    action.play();
    this.overlay = action;
    this.overlayLeft = action.getClip().duration / timeScale;
  }

  throwNow(swingDuration: number): void {
    const clip = this.upper.get("Throw")?.getClip();
    if (clip) this.playUpper("Throw", (clip.duration * THROW_RELEASE_FRACTION) / swingDuration);
  }

  reach(): void {
    this.playUpper("PickUp_Table", 1.6);
  }

  hurt(): void {
    this.flash = 0.25;
    this.playUpper("Hit_Chest", 1.8);
  }

  /** Returns true on the frames a foot lands, for dust. */
  update(dt: number, speed: number, runSpeed: number): boolean {
    const walk = this.gaits.get("Walk_Loop")!;
    const jog = this.gaits.get("Jog_Fwd_Loop")!;
    const sprint = this.gaits.get("Sprint_Loop")!;

    // Targets: idle below a crawl, then walk, jog and a share of sprint as the speed passes each clip's own speed.
    const moving = THREE.MathUtils.smoothstep(speed, 0.15, 0.9);
    const toJog = THREE.MathUtils.smoothstep(speed, walk.speed * 0.9, Math.max(jog.speed, walk.speed * 1.6));
    const toSprint = THREE.MathUtils.smoothstep(speed, jog.speed * 1.1, Math.max(runSpeed, jog.speed * 1.6)) * SPRINT_SHARE;
    const targets: [GaitInfo, number][] = [
      [walk, moving * (1 - toJog)],
      [jog, moving * toJog * (1 - toSprint)],
      [sprint, moving * toJog * toSprint],
    ];
    const k = 1 - Math.exp(-dt * BLEND_RATE);
    this.idleWeight += (1 - moving - this.idleWeight) * k;
    let stride = 0;
    let total = 0;
    for (const [gait, target] of targets) {
      gait.weight += (target - gait.weight) * k;
      stride += gait.weight * gait.stride;
      total += gait.weight;
    }
    if (total > 1e-3) {
      stride /= total;
      // Feet follow the ground. The cap keeps very short legs from a blur at full speed.
      const rate = THREE.MathUtils.clamp(speed / stride, 0.6, MAX_CADENCE);
      this.phase = (this.phase + rate * dt) % 1;
    }

    this.overlayLeft -= dt;
    const overlayTarget = this.overlay && this.overlayLeft > OVERLAY_FADE ? 1 : 0;
    this.overlayWeight += (overlayTarget - this.overlayWeight) * (1 - Math.exp(-dt / (OVERLAY_FADE / 3)));
    if (this.overlay) {
      this.overlay.setEffectiveWeight(this.overlayWeight);
      if (this.overlayLeft <= 0 && this.overlayWeight < 0.02) {
        this.overlay.stop();
        this.overlay = null;
      }
    }
    const base = 1 - this.overlayWeight;
    this.upper.get("Idle_Loop")!.setEffectiveWeight(this.idleWeight * base);
    this.lower.get("Idle_Loop")!.setEffectiveWeight(this.idleWeight);
    for (const [gait] of targets) {
      gait.upper.time = gait.lower.time = this.phase * gait.duration;
      gait.upper.setEffectiveWeight(gait.weight * base);
      gait.lower.setEffectiveWeight(gait.weight);
    }
    // The mixer rewrites a bone only when its value changes, so last frame's correction is taken off first.
    this.spine?.quaternion.multiply(this.uprightSpine.invert());
    this.neck?.quaternion.multiply(this.uprightNeck.invert());
    this.mixer.update(dt);
    const run = jog.weight + sprint.weight;
    this.uprightSpine.setFromAxisAngle(X_AXIS, -UPRIGHT_SPINE * run);
    this.uprightNeck.setFromAxisAngle(X_AXIS, -UPRIGHT_NECK * run);
    this.spine?.quaternion.multiply(this.uprightSpine);
    this.neck?.quaternion.multiply(this.uprightNeck);

    // Body language of the physics: lean into acceleration, sit back on a stop, bank into a turn.
    const accel = dt > 0 ? (speed - this.lastSpeed) / dt : 0;
    this.lastSpeed = speed;
    const yaw = this.root.rotation.y;
    const turn = dt > 0 ? Math.atan2(Math.sin(yaw - this.lastYaw), Math.cos(yaw - this.lastYaw)) / dt : 0;
    this.lastYaw = yaw;
    const settle = 1 - Math.exp(-dt * 9);
    this.lean += (THREE.MathUtils.clamp(accel * 0.006, -0.1, 0.07) - this.lean) * settle;
    this.bank += (THREE.MathUtils.clamp(-turn * 0.035 * moving, -0.22, 0.22) - this.bank) * settle;
    this.model.rotation.x = this.lean;
    this.model.rotation.z = this.bank;
    this.model.position.y = this.baseY;

    if (this.backpack && dt > 0) {
      // The pack sits on the back and lags the body: it swings back on a start, forward on a stop,
      // and bounces twice per cycle with the footfalls (GDD 3.8.1: "balo nảy có lực").
      const drive = -accel * 0.004 + Math.sin(this.phase * Math.PI * 4) * 0.05 * run;
      const target = THREE.MathUtils.clamp(drive, -0.22, 0.22);
      this.packVelocity += ((target - this.packAngle) * 180 - this.packVelocity * 16) * dt;
      this.packAngle = THREE.MathUtils.clamp(this.packAngle + this.packVelocity * dt, -0.3, 0.3);
      this.backpack.quaternion.copy(this.backpackRest).multiply(PACK_SWING.setFromAxisAngle(X_AXIS, this.packAngle));
    }

    this.flash = Math.max(this.flash - dt, 0);
    const tint = this.flash > 0 ? 1 + 2.5 * (this.flash / 0.25) : 1;
    for (const m of this.materials) m.emissive.setRGB((tint - 1) * 0.35, 0, 0);

    const stepIndex = Math.floor(this.phase * 2);
    const step = moving > 0.6 && speed > 2.5 && stepIndex !== this.lastStep;
    this.lastStep = stepIndex;
    return step;
  }

  /** Measured clip speeds, for the debug overlay and tests in the browser. */
  gaitSpeeds(): Record<string, number> {
    const out: Record<string, number> = {};
    for (const [name, g] of this.gaits) out[name] = g.speed;
    return out;
  }
}

type Part = { geometry: THREE.BufferGeometry; color: number; matrix: THREE.Matrix4 };

const m4 = (
  px: number,
  py: number,
  pz: number,
  sx = 1,
  sy = sx,
  sz = sx,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Matrix4 =>
  new THREE.Matrix4().compose(
    new THREE.Vector3(px, py, pz),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  );

const sphere = (): THREE.BufferGeometry => new THREE.SphereGeometry(1, 12, 9);
const cone = (): THREE.BufferGeometry => new THREE.ConeGeometry(1, 1, 8);
const tube = (): THREE.BufferGeometry => new THREE.CylinderGeometry(1, 1, 1, 8);
const box = (): THREE.BufferGeometry => new THREE.BoxGeometry(1, 1, 1);

let vertexToon: THREE.MeshToonMaterial | null = null;

function mesh(parts: Part[], outline = 0.02): THREE.Mesh {
  const geometries = parts.map((p) => {
    const g = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry;
    g.applyMatrix4(p.matrix);
    const color = new THREE.Color(p.color);
    const count = g.attributes.position.count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) color.toArray(colors, i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.deleteAttribute("uv");
    return g;
  });
  if (!vertexToon) {
    vertexToon = toonMaterial(0xffffff);
    vertexToon.vertexColors = true;
  }
  const merged = mergeGeometries(geometries);
  merged.computeVertexNormals();
  const result = new THREE.Mesh(merged, vertexToon);
  result.castShadow = true;
  if (outline > 0) addOutline(result, outline);
  return result;
}

const SKIN = 0x7c9a3a;
const SKIN_DARK = 0x64802c;
const HOOD = 0x8fb83a;
const EAR_INNER = 0xe3a070;
const NOSE = 0xe08a3c;
const SACK = 0x9a6a3c;
const CLOTH = 0x7a4f2c;
const EYE = 0xfff6e0;
const PUPIL = 0x2a1d14;

/** Stand-in for the Goblin model, shaped after art_style_concepts/v8_monsters/1_meadow.png. */
export class GoblinView {
  readonly root = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly upper: THREE.Mesh;
  private readonly armL: THREE.Mesh;
  private readonly armR: THREE.Mesh;
  private readonly legL: THREE.Mesh;
  private readonly legR: THREE.Mesh;
  private readonly sack: THREE.Mesh;
  private phase = Math.random() * 6;

  constructor(private readonly idleKind: string) {
    this.upper = mesh([
      { geometry: sphere(), color: SKIN, matrix: m4(0, 0.52, 0, 0.27, 0.3, 0.24) },
      { geometry: tube(), color: CLOTH, matrix: m4(0, 0.36, 0, 0.26, 0.2, 0.24) },
      { geometry: sphere(), color: SKIN, matrix: m4(0, 0.92, 0.06, 0.25, 0.23, 0.23) },
      { geometry: sphere(), color: HOOD, matrix: m4(0, 0.99, 0.0, 0.275, 0.24, 0.26) },
      { geometry: cone(), color: HOOD, matrix: m4(0, 1.24, -0.06, 0.13, 0.3, 0.13, -0.5, 0, 0) },
      { geometry: sphere(), color: HOOD, matrix: m4(0, 1.37, -0.17, 0.06) },
      { geometry: cone(), color: SKIN, matrix: m4(0.36, 0.95, 0.02, 0.08, 0.36, 0.14, 0, 0, -1.25) },
      { geometry: cone(), color: SKIN, matrix: m4(-0.36, 0.95, 0.02, 0.08, 0.36, 0.14, 0, 0, 1.25) },
      { geometry: cone(), color: EAR_INNER, matrix: m4(0.33, 0.95, 0.05, 0.05, 0.26, 0.09, 0, 0, -1.25) },
      { geometry: cone(), color: EAR_INNER, matrix: m4(-0.33, 0.95, 0.05, 0.05, 0.26, 0.09, 0, 0, 1.25) },
      { geometry: cone(), color: NOSE, matrix: m4(0, 0.88, 0.33, 0.06, 0.22, 0.06, 1.75, 0, 0) },
      { geometry: sphere(), color: EYE, matrix: m4(0.1, 0.95, 0.24, 0.065, 0.055, 0.04) },
      { geometry: sphere(), color: EYE, matrix: m4(-0.1, 0.95, 0.24, 0.065, 0.055, 0.04) },
      { geometry: sphere(), color: PUPIL, matrix: m4(0.1, 0.945, 0.275, 0.03) },
      { geometry: sphere(), color: PUPIL, matrix: m4(-0.1, 0.945, 0.275, 0.03) },
      { geometry: box(), color: SKIN_DARK, matrix: m4(0.11, 1.02, 0.25, 0.13, 0.03, 0.04, 0, 0, -0.45) },
      { geometry: box(), color: SKIN_DARK, matrix: m4(-0.11, 1.02, 0.25, 0.13, 0.03, 0.04, 0, 0, 0.45) },
      { geometry: box(), color: EYE, matrix: m4(0, 0.8, 0.27, 0.12, 0.03, 0.02) },
    ]);
    this.sack = mesh([
      { geometry: sphere(), color: SACK, matrix: m4(0, 0.62, -0.3, 0.27, 0.3, 0.25) },
      { geometry: cone(), color: SACK, matrix: m4(0, 0.93, -0.25, 0.09, 0.14, 0.09, 0.3, 0, 0) },
    ]);
    const arm = (side: number): THREE.Mesh => {
      const a = mesh([
        { geometry: tube(), color: SKIN, matrix: m4(0, -0.17, 0, 0.055, 0.34, 0.055) },
        { geometry: sphere(), color: SKIN, matrix: m4(0, -0.36, 0, 0.085) },
      ]);
      a.position.set(side * 0.27, 0.68, 0.02);
      return a;
    };
    const leg = (side: number): THREE.Mesh => {
      const l = mesh([
        { geometry: tube(), color: SKIN, matrix: m4(0, -0.13, 0, 0.065, 0.26, 0.065) },
        { geometry: sphere(), color: SKIN_DARK, matrix: m4(0, -0.27, 0.06, 0.09, 0.05, 0.15) },
      ]);
      l.position.set(side * 0.12, 0.3, 0);
      return l;
    };
    this.armL = arm(1);
    this.armR = arm(-1);
    this.legL = leg(1);
    this.legR = leg(-1);
    this.body.add(this.upper, this.sack, this.armL, this.armR, this.legL, this.legR);
    this.root.add(this.body);
  }

  update(dt: number, state: EnemyState, stateTime: number, speed: number): void {
    this.phase += dt * (speed > 0.1 ? 4 + speed * 2.2 : 2);
    const swing = Math.sin(this.phase);
    let lean = 0.25;
    let bob = 0;
    let armL = 0;
    let armR = 0;
    let legs = 0;
    let squash = 1;
    let shiver = 0;
    switch (state) {
      case "idle":
        if (this.idleKind === "rummage_crate") {
          // A two-second dig into the crate, then a look up (Prototype_Nem_Tham_So section 7).
          const dig = stateTime % 3 < 2;
          lean = dig ? 0.95 + 0.08 * Math.sin(this.phase * 3) : 0.2;
          armL = armR = dig ? -1.5 + 0.5 * Math.sin(this.phase * 3) : 0;
        } else {
          squash = 0.82;
          lean = 0.15 + 0.03 * swing;
          armL = armR = -0.6;
        }
        break;
      case "alert":
        lean = -0.1;
        bob = 0.18 * Math.max(0, 1 - stateTime * 5);
        armL = armR = -2.6;
        break;
      case "chase":
      case "return":
      case "fear_flee":
        lean = state === "fear_flee" ? 0.6 : 0.4;
        legs = swing * 0.9;
        armL = state === "fear_flee" ? -2.8 + 0.4 * swing : -swing * 0.9;
        armR = state === "fear_flee" ? -2.8 - 0.4 * swing : swing * 0.9;
        bob = Math.abs(Math.cos(this.phase)) * 0.06;
        break;
      case "windup":
        lean = -0.35;
        squash = 0.85 + 0.1 * Math.min(stateTime / 0.7, 1);
        armR = -3.0;
        shiver = 0.02;
        break;
      case "recovery":
        lean = 0.8 - 0.5 * Math.min(stateTime, 1);
        armR = -0.9;
        break;
      case "search":
      case "look_around":
        this.upper.rotation.y = 0.7 * Math.sin(stateTime * 5);
        armL = -2.4;
        break;
      case "fear_freeze":
        lean = -0.3;
        squash = 1.15;
        armL = armR = -2.9;
        shiver = 0.035;
        break;
    }
    if (state !== "search" && state !== "look_around") this.upper.rotation.y *= 0.8;
    this.body.rotation.x = THREE.MathUtils.lerp(this.body.rotation.x, lean, Math.min(1, dt * 14));
    this.body.position.y = bob;
    this.body.position.x = shiver ? (Math.random() - 0.5) * shiver * 2 : 0;
    this.body.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
    this.armL.rotation.x = armL;
    this.armR.rotation.x = armR;
    this.legL.rotation.x = legs;
    this.legR.rotation.x = -legs;
  }

  /** Where a tomato splat sits, in root space. */
  get chestHeight(): number {
    return 0.65;
  }
}

/** Stand-in for N01, the gardener, after the left figure of art_style_concepts/v9_npcs/3_meadow.png. */
export class GardenerView {
  readonly root = new THREE.Group();
  private readonly figure: THREE.Mesh;
  private readonly arm: THREE.Mesh;
  private time = 0;
  private cheer = 0;

  constructor() {
    const SHIRT = 0xf3e6c4;
    const APRON = 0x34437a;
    const FACE = 0xf5c9a0;
    const HAIR = 0x7a4a2c;
    const HAT = 0xf0d9a0;
    const RED = 0xd9432f;
    const BOOT = 0x2c3a66;
    this.figure = mesh([
      { geometry: tube(), color: BOOT, matrix: m4(0.11, 0.17, 0, 0.09, 0.34, 0.1) },
      { geometry: tube(), color: BOOT, matrix: m4(-0.11, 0.17, 0, 0.09, 0.34, 0.1) },
      { geometry: cone(), color: APRON, matrix: m4(0, 0.62, 0, 0.34, 0.62, 0.3) },
      { geometry: box(), color: RED, matrix: m4(0.12, 0.48, 0.21, 0.1, 0.1, 0.02, 0, 0, 0.2) },
      { geometry: sphere(), color: SHIRT, matrix: m4(0, 1.0, 0, 0.25, 0.24, 0.2) },
      { geometry: tube(), color: SHIRT, matrix: m4(-0.3, 0.9, 0.04, 0.07, 0.36, 0.07, 0.3, 0, -0.25) },
      { geometry: sphere(), color: FACE, matrix: m4(-0.36, 0.73, 0.1, 0.08) },
      { geometry: cone(), color: RED, matrix: m4(0, 1.16, 0.12, 0.16, 0.16, 0.08, 3.14, 0, 0) },
      { geometry: sphere(), color: FACE, matrix: m4(0, 1.36, 0.02, 0.2, 0.2, 0.19) },
      { geometry: sphere(), color: HAIR, matrix: m4(0, 1.38, -0.07, 0.21, 0.2, 0.18) },
      { geometry: sphere(), color: HAIR, matrix: m4(0, 1.2, -0.2, 0.1, 0.12, 0.1) },
      { geometry: sphere(), color: PUPIL, matrix: m4(0.075, 1.38, 0.19, 0.025, 0.035, 0.02) },
      { geometry: sphere(), color: PUPIL, matrix: m4(-0.075, 1.38, 0.19, 0.025, 0.035, 0.02) },
      { geometry: sphere(), color: 0xf0a090, matrix: m4(0.13, 1.31, 0.15, 0.04, 0.03, 0.02) },
      { geometry: sphere(), color: 0xf0a090, matrix: m4(-0.13, 1.31, 0.15, 0.04, 0.03, 0.02) },
      { geometry: tube(), color: HAT, matrix: m4(0, 1.5, 0, 0.42, 0.03, 0.42) },
      { geometry: sphere(), color: HAT, matrix: m4(0, 1.53, 0, 0.21, 0.16, 0.21) },
      { geometry: tube(), color: RED, matrix: m4(0, 1.53, 0, 0.215, 0.04, 0.215) },
    ]);
    this.arm = mesh([
      { geometry: tube(), color: SHIRT, matrix: m4(0, -0.18, 0, 0.07, 0.36, 0.07) },
      { geometry: sphere(), color: 0xf2ead8, matrix: m4(0, -0.4, 0, 0.1, 0.12, 0.07) },
    ]);
    this.arm.position.set(0.3, 1.08, 0.02);
    this.root.add(this.figure, this.arm);
  }

  celebrate(): void {
    this.cheer = 2.5;
  }

  update(dt: number, waving: boolean): void {
    this.time += dt;
    this.cheer = Math.max(this.cheer - dt, 0);
    const lively = this.cheer > 0;
    this.figure.position.y = lively ? Math.abs(Math.sin(this.time * 9)) * 0.12 : 0.01 * Math.sin(this.time * 2);
    this.arm.position.y = 1.08 + this.figure.position.y;
    this.arm.rotation.z = waving || lively ? 2.5 + 0.45 * Math.sin(this.time * (lively ? 14 : 7)) : 0.15;
  }
}
