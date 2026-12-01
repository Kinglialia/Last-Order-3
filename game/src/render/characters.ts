import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { EnemyState } from "../sim/enemy";
import { addOutline, toonMaterial } from "./toon";

/** Model yaw (rotation.y of a model that faces +Z) for a sim heading. */
export const yawFromHeading = (heading: number): number => heading + Math.PI;

const LOWER_BODY = /^(Root|Hips|.*(UpperLeg|LowerLeg|Foot|Toes).*)\./;
const THROW_RELEASE_FRACTION = 0.42;

function splitClip(clip: THREE.AnimationClip): { upper: THREE.AnimationClip; lower: THREE.AnimationClip } {
  const upper = clip.tracks.filter((t) => !LOWER_BODY.test(t.name));
  const lower = clip.tracks.filter((t) => LOWER_BODY.test(t.name));
  return {
    upper: new THREE.AnimationClip(`${clip.name}_upper`, clip.duration, upper),
    lower: new THREE.AnimationClip(`${clip.name}_lower`, clip.duration, lower),
  };
}

export class CourierView {
  readonly root = new THREE.Group();
  private mixer!: THREE.AnimationMixer;
  private readonly upper = new Map<string, THREE.AnimationAction>();
  private readonly lower = new Map<string, THREE.AnimationAction>();
  private currentBase = "";
  private oneShot: THREE.AnimationAction | null = null;
  private oneShotLeft = 0;
  private flash = 0;
  private readonly materials: THREE.MeshToonMaterial[] = [];
  private model!: THREE.Object3D;
  private baseY = 0;
  private lastYaw = 0;
  private lastStep = 0;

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
    view.root.add(model);
    view.mixer = new THREE.AnimationMixer(model);
    for (const clip of gltf.animations) {
      const parts = splitClip(clip);
      view.upper.set(clip.name, view.mixer.clipAction(parts.upper));
      view.lower.set(clip.name, view.mixer.clipAction(parts.lower));
    }
    for (const name of ["Idle_Loop", "Jog_Fwd_Loop"]) {
      for (const set of [view.upper, view.lower]) {
        const action = set.get(name);
        if (!action) throw new Error(`courier model has no "${name}" clip`);
        action.play();
        action.setEffectiveWeight(0);
      }
    }
    view.setBase("Idle_Loop", 0);
    return view;
  }

  private setBase(name: string, fade: number): void {
    if (name === this.currentBase) return;
    for (const set of [this.upper, this.lower]) {
      const next = set.get(name)!;
      const prev = set.get(this.currentBase);
      next.enabled = true;
      next.setEffectiveWeight(1);
      if (prev && fade > 0) next.crossFadeFrom(prev, fade, false);
      else prev?.setEffectiveWeight(0);
    }
    this.currentBase = name;
  }

  /** Plays a clip once on the upper body while the legs keep the run or idle clip. */
  private playUpper(name: string, timeScale: number): void {
    const action = this.upper.get(name);
    if (!action) return;
    this.oneShot?.stop();
    action.reset();
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = false;
    action.timeScale = timeScale;
    action.setEffectiveWeight(1);
    action.play();
    this.oneShot = action;
    this.oneShotLeft = action.getClip().duration / timeScale;
    this.upper.get(this.currentBase)?.setEffectiveWeight(0);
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
    // The sprint clip leans far forward and reads heavy on this short body, so the whole run uses
    // the upright jog at a quick cadence. The sprint clip stays for the Dash milestone.
    const base = speed < 0.3 ? "Idle_Loop" : "Jog_Fwd_Loop";
    this.setBase(base, 0.1);
    const rate = base === "Idle_Loop" ? 1 : THREE.MathUtils.clamp(0.9 + 0.75 * (speed / runSpeed), 0.9, 1.65);
    this.upper.get(base)!.timeScale = rate;
    this.lower.get(base)!.timeScale = rate;

    const running = base !== "Idle_Loop";
    const cycle = this.lower.get("Jog_Fwd_Loop")!;
    const phase = (cycle.time / cycle.getClip().duration) * Math.PI * 2;
    const bounce = running ? Math.abs(Math.sin(phase)) * 0.06 * (speed / runSpeed) : 0;
    const yaw = this.root.rotation.y;
    const turn = dt > 0 ? Math.atan2(Math.sin(yaw - this.lastYaw), Math.cos(yaw - this.lastYaw)) / dt : 0;
    this.lastYaw = yaw;
    const bank = running ? THREE.MathUtils.clamp(-turn * 0.045, -0.3, 0.3) : 0;
    const k = Math.min(1, dt * 12);
    this.model.position.y = this.baseY + bounce;
    this.model.rotation.z += (bank - this.model.rotation.z) * k;
    const step = running && Math.floor(phase / Math.PI) !== this.lastStep;
    this.lastStep = Math.floor(phase / Math.PI);
    if (this.oneShot) {
      this.oneShotLeft -= dt;
      if (this.oneShotLeft <= 0.12) {
        this.oneShot.fadeOut(0.12);
        this.upper.get(this.currentBase)?.setEffectiveWeight(1).fadeIn(0.12);
        this.oneShot = null;
      } else {
        this.upper.get(this.currentBase)?.setEffectiveWeight(0);
      }
    }
    this.mixer.update(dt);
    this.flash = Math.max(this.flash - dt, 0);
    const tint = this.flash > 0 ? 1 + 2.5 * (this.flash / 0.25) : 1;
    for (const m of this.materials) m.emissive.setRGB((tint - 1) * 0.35, 0, 0);
    return step;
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
