import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Batch, type Materials } from "./batch";
import { map, type GateData, type Vec2, type WallData } from "./mapData";
import { SHADOW_PROXY_LAYER } from "./scatter";
import { makeRng, mat4, prepare, range, type Rng } from "./util";

export const STONE_WALL_THICKNESS = 0.6;
export const TOWN_WALL_THICKNESS = 1.2;

const STONE_TONES = ["#b9b2a6", "#a39b8d", "#cfc6b5", "#958d80", "#bfae95", "#d2c4a8", "#aab0a6"];
const IVY = ["#4c8f37", "#5fa53f", "#3f7d31", "#72b84a"];
const MOSS = ["#9cbf3c", "#8fb53a", "#a9c94a"];

/** Local frame with +X along the wall direction, +Z across it, origin at `p`. */
export function frame(p: Vec2, alongX: number, alongZ: number): THREE.Matrix4 {
  const theta = Math.atan2(-alongZ, alongX);
  return new THREE.Matrix4().compose(
    new THREE.Vector3(p[0], 0, p[1]),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), theta),
    new THREE.Vector3(1, 1, 1),
  );
}

type Put = (key: Parameters<Batch["add"]>[0], geo: THREE.BufferGeometry, color: THREE.ColorRepresentation, m: THREE.Matrix4) => void;

function framed(batch: Batch, f: THREE.Matrix4): Put {
  return (key, geo, color, m) => batch.add(key, geo, color, f.clone().multiply(m));
}

const pick = <T,>(rng: Rng, arr: T[]): T => arr[Math.floor(rng() * arr.length)];

function ivyClump(put: Put, rng: Rng, x: number, y: number, z: number, size: number): void {
  for (let k = 0; k < 3; k++) {
    const s = size * range(rng, 0.6, 1.0);
    put("plain", new THREE.IcosahedronGeometry(s, 0), pick(rng, IVY), mat4(x + range(rng, -s, s), y + range(rng, -s, s) * 0.6, z, rng() * 6, rng() * 6, 0, new THREE.Vector3(1, 0.8, 0.45)));
  }
}

function hangingIvy(put: Put, rng: Rng, x: number, top: number, z: number, len: number): void {
  for (let k = 0; k < 3; k++) {
    const l = len * range(rng, 0.5, 1);
    put("plain", new THREE.BoxGeometry(0.12, l, 0.06), pick(rng, IVY), mat4(x + k * 0.13 - 0.13, top - l / 2, z, 0, 0, range(rng, -0.08, 0.08)));
  }
}

/**
 * Block courses over a core, all inside [0, len] x [-t/2, t/2] so the mesh matches collision.
 * The core stops one course short of the top, so a missing top block shows the stone below instead of a dark strip.
 * `chunky` picks chamfered blocks where the camera looks closely, near gates; plain boxes elsewhere keep the triangle count.
 */
function stoneCourses(put: Put, rng: Rng, len: number, height: number, thick: number, ivy: boolean, ruinAt: (x: number) => number = () => 0, chunky: (x: number) => boolean = () => false): void {
  const courses = Math.max(2, Math.round(height / 0.5));
  const ch = height / courses;
  const coreH = (courses - 1) * ch - 0.04;
  put("plain", new THREE.BoxGeometry(len - 0.04, coreH, thick * 0.7), "#6f665a", mat4(len / 2, coreH / 2, 0));
  for (let r = 0; r < courses; r++) {
    let x = r % 2 === 0 ? 0 : -range(rng, 0.2, 0.45);
    const top = r === courses - 1;
    while (x < len - 0.05) {
      const bl = range(rng, 0.55, 1.05);
      const a = Math.max(0, x);
      const b = Math.min(len, x + bl);
      x += bl;
      if (b - a < 0.2) continue;
      const ruin = ruinAt((a + b) / 2);
      if (top && rng() < 0.18 + ruin * 0.5) continue;
      if (r === courses - 2 && rng() < ruin * 0.25) continue;
      const hh = ch - 0.05 + (top ? range(rng, -0.1, 0.08) : 0);
      const tz = thick - range(rng, 0, 0.06);
      const color = pick(rng, STONE_TONES);
      const mid = (a + b) / 2;
      const geo = chunky(mid) ? chunkyBlock(b - a - 0.04, hh - 0.02, tz) : new THREE.BoxGeometry(b - a - 0.08, hh - 0.03, tz);
      put("rock", geo, color, mat4(mid, r * ch + hh / 2 + 0.01, range(rng, -0.02, 0.02), range(rng, -0.03, 0.03), 0, range(rng, -0.02, 0.02)));
      if (top && rng() < 0.5 + ruin * 0.3) mossCap(put, rng, mid, r * ch + hh + 0.01, (b - a) * range(rng, 0.55, 0.95), thick * 0.9);
    }
  }
  if (!ivy) return;
  for (let x = 0.6; x < len - 0.6; x += range(rng, 1.2, 3.2)) {
    if (rng() < 0.55) continue;
    const side = rng() < 0.5 ? -1 : 1;
    ivyClump(put, rng, x, range(rng, height * 0.4, height), side * (thick / 2 + 0.05), range(rng, 0.25, 0.4));
    if (rng() < 0.6) hangingIvy(put, rng, x, height, side * (thick / 2 + 0.04), range(rng, 0.5, 1.1));
  }
}

/** Distance from the point `x` metres along wall `w` to the nearest garden gate. */
function gateDist(w: WallData, x: number): number {
  const len = Math.hypot(w.to[0] - w.from[0], w.to[1] - w.from[1]);
  const px = w.from[0] + ((w.to[0] - w.from[0]) / len) * x;
  const pz = w.from[1] + ((w.to[1] - w.from[1]) / len) * x;
  return Math.min(...map.gates.filter((g) => g.kind !== "town_gate").map((g) => Math.hypot(px - g.pos[0], pz - g.pos[1])));
}

function stoneWall(batch: Batch, w: WallData, rng: Rng): void {
  const dx = w.to[0] - w.from[0];
  const dz = w.to[1] - w.from[1];
  const len = Math.hypot(dx, dz);
  // Walls crumble near gates so the stone arch reads as a ruin, as in the concept.
  const ruinAt = (x: number): number => 1 - THREE.MathUtils.smoothstep(gateDist(w, x), 2, 6);
  const nearGate = (x: number): boolean => ruinAt(x) > 0 || gateDist(w, x) < 10;
  stoneCourses(framed(batch, frame(w.from, dx / len, dz / len)), rng, len, w.height, STONE_WALL_THICKNESS, true, ruinAt, nearGate);
}

function townWall(batch: Batch, w: WallData, rng: Rng): void {
  const dx = w.to[0] - w.from[0];
  const dz = w.to[1] - w.from[1];
  const len = Math.hypot(dx, dz);
  const put = framed(batch, frame(w.from, dx / len, dz / len));
  const t = TOWN_WALL_THICKNESS;
  put("townStone", new THREE.BoxGeometry(len, w.height, t), "#ffffff", mat4(len / 2, w.height / 2, 0));
  put("townStone", new THREE.BoxGeometry(len, 0.3, t + 0.2), "#f3e2cc", mat4(len / 2, w.height + 0.15, 0));
  put("plain", new THREE.BoxGeometry(len, 0.35, 0.06), "#d0664a", mat4(len / 2, w.height - 1.1, t / 2 + 0.03));
  for (let x = 0; x + 0.8 < len; x += 1.2) {
    put("plain", new THREE.ConeGeometry(0.22, 0.32, 3), "#e9b45a", mat4(x + 0.6, w.height - 1.1, t / 2 + 0.07, 0, Math.PI / 2, 0, new THREE.Vector3(1, 1, 0.3)));
  }
  for (let x = 0.4; x + 0.8 <= len; x += 1.6) {
    put("townStone", new THREE.BoxGeometry(0.85, 0.7, t + 0.15), "#f8e6d0", mat4(x + 0.42, w.height + 0.65, 0, 0, 0, range(rng, -0.01, 0.01)));
  }
  put("plain", new THREE.BoxGeometry(len, 0.4, t + 0.3), "#b7a38e", mat4(len / 2, 0.2, 0));
}

function tower(put: Put, x: number, z: number, h: number, r: number, banner: boolean): void {
  put("townStone", new THREE.CylinderGeometry(r, r * 1.06, h, 10), "#ffffff", mat4(x, h / 2, z));
  put("townStone", new THREE.CylinderGeometry(r * 1.15, r * 1.15, 0.5, 10), "#f5e3cc", mat4(x, h + 0.25, z));
  put("plain", new THREE.ConeGeometry(r * 1.3, r * 1.7, 10), "#2f8d8a", mat4(x, h + 0.5 + r * 0.85, z));
  put("plain", new THREE.SphereGeometry(0.18, 8, 6), "#e8b83c", mat4(x, h + 0.55 + r * 1.7, z));
  if (banner) {
    put("plain", new THREE.BoxGeometry(0.9, 1.8, 0.06), "#c2412f", mat4(x, h * 0.55, z + r + 0.02));
    put("plain", new THREE.OctahedronGeometry(0.28, 0), "#e8b83c", mat4(x, h * 0.6, z + r + 0.08, 0, 0, 0, new THREE.Vector3(1, 1, 0.3)));
    put("plain", new THREE.ConeGeometry(0.45, 0.4, 3), "#c2412f", mat4(x, h * 0.55 - 1.05, z + r + 0.02, 0, 0, Math.PI, new THREE.Vector3(1, 1, 0.13)));
  }
}

function annularSector(r0: number, r1: number, a0: number, a1: number, depth: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0);
  s.lineTo(Math.cos(a0) * r1, Math.sin(a0) * r1);
  s.lineTo(Math.cos(a1) * r1, Math.sin(a1) * r1);
  s.lineTo(Math.cos(a1) * r0, Math.sin(a1) * r0);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false });
  g.translate(0, 0, -depth / 2);
  return g;
}

/** A stone block with chamfered front and back edges, so it reads as a chunky hewn stone. 28 triangles. */
function chunkyBlock(w: number, h: number, d: number): THREE.BufferGeometry {
  const b = Math.min(0.08, w * 0.14, h * 0.14, d * 0.14);
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + b, -h / 2 + b);
  s.lineTo(w / 2 - b, -h / 2 + b);
  s.lineTo(w / 2 - b, h / 2 - b);
  s.lineTo(-w / 2 + b, h / 2 - b);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 1 });
  g.translate(0, 0, -(d - 2 * b) / 2);
  return g;
}

/** A flattened moss cushion lying on a top face of length `len` and depth `d`. */
function mossCap(put: Put, rng: Rng, x: number, y: number, len: number, d: number, rz = 0): void {
  put("plain", new THREE.IcosahedronGeometry(0.5, 0), pick(rng, MOSS), mat4(x, y + 0.02, range(rng, -0.04, 0.04), range(rng, -0.2, 0.2), 0, rz, new THREE.Vector3(len * 0.95, 0.16, d * 0.92)));
}

/**
 * The ruined stone arch of the level, as in the gate concept: the +X pillar carries most of the arch, the -X pillar is broken off.
 * Every block stays outside |x| < half below the springing line, so the opening stays the gate width, and inside the wall segments along X.
 * Ivy and moss go to the no-shadow `detail` batch, the cheapest tier.
 */
function stoneArch(hero: Batch, props: Batch, detail: Batch, g: GateData, rng: Rng): void {
  const along: Vec2 = g.axis === "z" ? [0, 1] : [1, 0];
  const f = frame(g.pos, along[0], along[1]);
  const put = framed(hero, f);
  const leaf = framed(detail, f);
  const half = g.width / 2;
  const spring = 2.0;
  const T = 0.74;
  const face = T / 2 + 0.04;
  const block = (x0: number, x1: number, y0: number, h: number, tilt = 0): void => {
    const w = x1 - x0;
    put("rock", chunkyBlock(w - 0.03, h - 0.03, T - range(rng, 0, 0.06)), pick(rng, STONE_TONES), mat4((x0 + x1) / 2, y0 + h / 2, range(rng, -0.03, 0.03), 0, 0, tilt));
  };
  const intactLen = 1.45;
  const brokenLen = 1.25;
  const rows = [0.56, 0.52, 0.48, 0.44];
  let y = 0;
  rows.forEach((h, i) => {
    const x0 = half + 0.02;
    const cut = i % 2 === 0 ? 0.62 : 0.85;
    block(x0, x0 + cut, y, h);
    block(x0 + cut, half + intactLen, y, h);
    if (i < 3) {
      const bcut = i % 2 === 0 ? 0.7 : 0.5;
      block(-half - brokenLen, -half - bcut, y, h);
      block(-half - bcut, -half - 0.02, y, h);
    }
    y += h;
  });
  const brokenTop = rows[0] + rows[1] + rows[2];
  block(-half - brokenLen + 0.05, -half - 0.35, brokenTop, 0.36, 0.1);
  mossCap(leaf, rng, -half - 0.8, brokenTop + 0.36, 0.9, T);
  mossCap(leaf, rng, -half - 0.25, brokenTop, 0.4, T);

  block(half + 0.9, half + intactLen, spring, 0.5);
  block(half + 0.95, half + intactLen - 0.05, spring + 0.5, 0.42, 0.04);
  mossCap(leaf, rng, half + 1.18, spring + 0.92, 0.5, T);

  const r1 = half + 0.85;
  const n = 7;
  const kept = 5;
  for (let i = 0; i < kept; i++) {
    const a0 = (i / n) * Math.PI + 0.014;
    const a1 = ((i + 1) / n) * Math.PI - (i === kept - 1 ? 0.1 : 0.014);
    put("rock", annularSector(half, r1 + range(rng, -0.04, 0.1), a0, a1, T - 0.02), pick(rng, STONE_TONES), mat4(0, spring, range(rng, -0.03, 0.03)));
    const a = (a0 + a1) / 2;
    mossCap(leaf, rng, Math.cos(a) * (r1 + 0.02), spring + Math.sin(a) * (r1 + 0.02), (a1 - a0) * r1 * 1.1, T, a - Math.PI / 2);
  }
  put("plain", annularSector(half + 0.05, r1 - 0.05, 0, (kept / n) * Math.PI - 0.12, T * 0.6), "#5d554b", mat4(0, spring, 0));

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const a = range(rng, 0.1, (kept / n) * Math.PI - 0.2);
      ivyClump(leaf, rng, Math.cos(a) * (r1 - 0.05), spring + Math.sin(a) * (r1 - 0.05), side * face, range(rng, 0.25, 0.36));
    }
    ivyClump(leaf, rng, half + range(rng, 0.75, 1.3), range(rng, 0.6, 1.7), side * face, 0.34);
    ivyClump(leaf, rng, -half - range(rng, 0.7, 1.15), range(rng, 0.4, 1.2), side * face, 0.3);
  }
  hangingIvy(leaf, rng, half + 0.35, spring + 1.25, face, 1.8);
  hangingIvy(leaf, rng, half + 1.1, spring + 0.9, face, 1.5);
  hangingIvy(leaf, rng, half + 0.6, spring + 1.0, -face, 1.6);
  hangingIvy(leaf, rng, -half - 0.6, brokenTop + 0.3, -face, 1.0);
  hangingIvy(leaf, rng, -half - 0.9, brokenTop + 0.3, face, 0.8);
  for (let k = 0; k < 4; k++) {
    leaf("rock", new THREE.DodecahedronGeometry(range(rng, 0.1, 0.16), 0), pick(rng, STONE_TONES), mat4(-half - range(rng, 0.3, 1.4), 0.04, range(rng, 0.6, 1.2), rng() * 6, 0, 0, new THREE.Vector3(1, 0.5, 1)));
  }
  spilledCrate(props, g);
}

/** The hero prop of the level: a tipped vegetable crate just inside the stone arch. */
function spilledCrate(props: Batch, g: GateData): void {
  const rng = makeRng(404);
  const inward = g.axis === "z" ? -1 : 1;
  const cx = g.pos[0] + inward * 1.15;
  const cz = g.pos[1] + 0.95;
  const base = mat4(cx, 0, cz, 0.5);
  const put = (key: Parameters<Batch["add"]>[0], geo: THREE.BufferGeometry, color: string, m: THREE.Matrix4): void =>
    props.add(key, geo, color, base.clone().multiply(m));
  const tip = mat4(0, 0.28, 0, 0, 0, 1.25);
  for (const z of [-0.26, 0.26]) put("wood", new THREE.BoxGeometry(0.7, 0.5, 0.05), "#c7955f", tip.clone().multiply(mat4(0, 0, z)));
  for (const x of [-0.33, 0.33]) put("wood", new THREE.BoxGeometry(0.05, 0.5, 0.5), "#b5844f", tip.clone().multiply(mat4(x, 0, 0)));
  put("wood", new THREE.BoxGeometry(0.7, 0.05, 0.5), "#b5844f", tip.clone().multiply(mat4(0, -0.24, 0)));
  const veg: [string, THREE.BufferGeometry, number][] = [
    ["#6fbf4a", new THREE.IcosahedronGeometry(0.2, 1), 0.18],
    ["#8fd05a", new THREE.IcosahedronGeometry(0.17, 1), 0.15],
    ["#e8742a", new THREE.SphereGeometry(0.24, 8, 6), 0.18],
    ["#d9432f", new THREE.SphereGeometry(0.09, 8, 6), 0.09],
    ["#d9432f", new THREE.SphereGeometry(0.08, 8, 6), 0.08],
    ["#d9432f", new THREE.SphereGeometry(0.09, 8, 6), 0.09],
  ];
  veg.forEach(([c, geo, y], i) => {
    put("plain", geo, c, mat4(0.5 + i * 0.22 + range(rng, -0.1, 0.1), y, range(rng, -0.5, 0.4), 0, 0, 0, i === 2 ? new THREE.Vector3(1, 0.75, 1) : 1));
  });
  for (let i = 0; i < 4; i++) {
    put("plain", new THREE.ConeGeometry(0.05, 0.32, 5), "#f08a2a", mat4(0.35 + i * 0.25, 0.05, range(rng, -0.6, 0.5), rng() * 6, 0, Math.PI / 2));
    put("plain", new THREE.ConeGeometry(0.06, 0.16, 4), "#5fae3a", mat4(0.35 + i * 0.25 - 0.2, 0.06, range(rng, -0.6, 0.5), rng() * 6, 0, -Math.PI / 2));
  }
}

function stoneGap(hero: Batch, g: GateData, rng: Rng): void {
  const along: Vec2 = g.axis === "z" ? [0, 1] : [1, 0];
  const put = framed(hero, frame(g.pos, along[0], along[1]));
  const half = g.width / 2;
  for (const side of [-1, 1]) {
    const cx = side * (half + 0.36);
    let y = 0;
    for (const h of [0.6, 0.55, 0.5]) {
      put("rock", new THREE.BoxGeometry(0.68, h - 0.04, 0.68), pick(rng, STONE_TONES), mat4(cx, y + h / 2, 0, range(rng, -0.06, 0.06)));
      y += h;
    }
    put("rock", new THREE.BoxGeometry(0.72, 0.22, 0.72), "#cfc8ba", mat4(cx, y + 0.11, 0, range(rng, -0.1, 0.1)));
    ivyClump(put, rng, cx, y - 0.3, 0.38, 0.25);
  }
}

export interface YardGate { pivot: THREE.Group; base: THREE.Quaternion; flag: string; openAngle: number; angle: number; target: number }

function yardGate(hero: Batch, root: THREE.Object3D, mats: Materials, g: GateData, rng: Rng): YardGate {
  const along: Vec2 = g.axis === "z" ? [0, 1] : [1, 0];
  const f = frame(g.pos, along[0], along[1]);
  const put = framed(hero, f);
  const half = g.width / 2;
  for (const side of [-1, 1]) {
    put("rock", new THREE.BoxGeometry(0.6, 1.8, 0.62), pick(rng, STONE_TONES), mat4(side * (half + 0.3), 0.9, 0));
    put("rock", new THREE.BoxGeometry(0.7, 0.18, 0.7), "#cfc8ba", mat4(side * (half + 0.3), 1.89, 0));
  }
  const pivot = new THREE.Group();
  pivot.name = "yard_gate_pivot";
  const hinge = new THREE.Vector3(-half, 0, 0).applyMatrix4(f);
  pivot.position.copy(hinge);
  pivot.quaternion.setFromRotationMatrix(f);
  const leaf = new Batch(Infinity);
  const lw = g.width - 0.06;
  const planks = 9;
  for (let i = 0; i < planks; i++) {
    const pw = lw / planks;
    leaf.add("wood", new THREE.BoxGeometry(pw - 0.03, 1.45 + (i % 2) * 0.06, 0.08), ["#b77a45", "#a86e3d", "#c4874f"][i % 3], mat4(0.03 + pw * (i + 0.5), 0.85, 0));
  }
  for (const y of [0.4, 1.3]) leaf.add("wood", new THREE.BoxGeometry(lw - 0.1, 0.16, 0.1), "#8d5a32", mat4(lw / 2, y, 0.08));
  const diag = Math.hypot(lw - 0.3, 0.9);
  leaf.add("wood", new THREE.BoxGeometry(diag, 0.14, 0.1), "#8d5a32", mat4(lw / 2, 0.85, 0.08, 0, 0, Math.atan2(0.9, lw - 0.3)));
  for (const y of [0.4, 1.3]) {
    leaf.add("plain", new THREE.BoxGeometry(0.7, 0.1, 0.03), "#2f2a28", mat4(0.38, y, 0.14));
    leaf.add("plain", new THREE.CylinderGeometry(0.05, 0.05, 0.2, 6), "#2f2a28", mat4(0.02, y, 0));
  }
  leaf.add("plain", new THREE.BoxGeometry(0.3, 0.06, 0.04), "#2f2a28", mat4(lw - 0.15, 0.95, 0.14));
  leaf.add("plain", new THREE.BoxGeometry(0.05, 0.14, 0.06), "#2f2a28", mat4(lw - 0.3, 0.95, 0.17));
  leaf.build(pivot, mats, { castShadow: true, outline: 0.025 });
  root.add(pivot);
  const inward = g.axis === "z" ? -1 : 1;
  return { pivot, base: pivot.quaternion.clone(), flag: g.open_flag ?? "", openAngle: inward * 1.75, angle: 0, target: 0 };
}

function townGate(hero: Batch, g: GateData, rng: Rng): void {
  const along: Vec2 = g.axis === "z" ? [0, 1] : [1, 0];
  const put = framed(hero, frame(g.pos, along[0], along[1]));
  const half = g.width / 2;
  const spring = 2.4;
  const towerR = 1.35;
  for (const side of [-1, 1]) tower(put, side * (half + towerR - 0.3), -0.6, 7.2, towerR, true);
  const r1 = half + 0.6;
  for (let i = 0; i < 9; i++) {
    const a0 = (i / 9) * Math.PI + 0.01;
    const a1 = ((i + 1) / 9) * Math.PI - 0.01;
    put("townStone", annularSector(half, r1, a0, a1, TOWN_WALL_THICKNESS + 0.1), i % 2 ? "#ffffff" : "#f4dcc4", mat4(0, spring, 0));
  }
  put("townStone", new THREE.BoxGeometry(g.width + 1.2, 1.9, TOWN_WALL_THICKNESS), "#ffffff", mat4(0, spring + half + 0.75, -0.02));
  for (let x = -half; x <= half; x += 1.25) {
    put("townStone", new THREE.BoxGeometry(0.7, 0.6, TOWN_WALL_THICKNESS + 0.1), "#f8e6d0", mat4(x, spring + half + 2.0, 0));
  }
  put("plain", new THREE.BoxGeometry(1.2, 0.8, 0.08), "#c2412f", mat4(0, spring + half + 0.75, TOWN_WALL_THICKNESS / 2 + 0.03));
  put("plain", new THREE.OctahedronGeometry(0.3, 0), "#e8b83c", mat4(0, spring + half + 0.75, TOWN_WALL_THICKNESS / 2 + 0.1, 0, 0, 0, new THREE.Vector3(1, 1, 0.3)));
  for (const side of [-1, 1]) {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(side * half, 0);
    s.lineTo(side * half, spring);
    s.absarc(0, spring, half, side > 0 ? 0 : Math.PI, Math.PI / 2, side < 0);
    s.lineTo(0, 0);
    const door = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: false, curveSegments: 6 });
    put("wood", door, "#b77a45", mat4(0, 0, -0.1));
    for (const y of [0.8, 2.4, 3.6]) {
      const w = y < spring ? half - 0.15 : Math.sqrt(Math.max(0, half * half - (y - spring) ** 2)) - 0.15;
      if (w < 0.3) continue;
      put("plain", new THREE.BoxGeometry(w, 0.12, 0.04), "#3a3230", mat4(side * (w / 2 + 0.05), y, 0.09));
      for (let k = 0; k < 3; k++) put("plain", new THREE.SphereGeometry(0.05, 6, 4), "#2a2523", mat4(side * (0.3 + k * (w - 0.4) / 2), y, 0.12));
    }
    put("plain", new THREE.TorusGeometry(0.15, 0.03, 4, 8), "#3a3230", mat4(side * 0.4, 1.3, 0.12));
  }
  for (let i = 0; i < 4; i++) {
    put("rock", new THREE.DodecahedronGeometry(range(rng, 0.2, 0.3), 0), pick(rng, STONE_TONES), mat4((i < 2 ? -1 : 1) * range(rng, half + 1.4, half + 2.4), 0.1, range(rng, 0.9, 1.4), rng() * 6));
  }
}

/** The town lies north of Z = 0; its side walls and roofs live only in the apron, so they never touch collision. */
function townBackdrop(hero: Batch, props: Batch, rng: Rng): void {
  const town = map.walls.filter((w) => w.kind === "town");
  if (town.length === 0) return;
  const xs = town.flatMap((w) => [w.from[0], w.to[0]]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const h = town[0].height;
  const put = framed(hero, new THREE.Matrix4());
  for (const x of [minX, maxX]) {
    tower(put, x, -0.6, h + 2, 1.4, false);
    townWall(hero, { id: "TOWN_SIDE", kind: "town", from: [x, -1.4], to: [x, -40], height: h }, rng);
  }
  const roofs: [number, number, number][] = [[62, -9, 0], [72, -14, 1], [92, -10, 0], [99, -18, 1], [66, -24, 1], [88, -26, 0]];
  for (const [x, z, rot] of roofs) {
    house(hero, props, { x, z, w: 6, d: 5, rot: rot * Math.PI / 2, wallH: 3.2, wallKey: "plaster", chimney: rng() < 0.6, roofColor: "#ffffff", baseH: 0.6 }, rng);
  }
}

export interface HouseOpts {
  x: number;
  z: number;
  w: number;
  d: number;
  rot: number;
  wallH: number;
  wallKey: "plaster" | "wood" | "stone";
  chimney: boolean;
  roofColor: string;
  baseH: number;
  wallColor?: string;
  pitch?: number;
  y?: number;
}

/** A gabled cottage: stone base, textured walls, tiled roof with overhang, door, windows, optional chimney. */
export function house(hero: Batch, props: Batch, o: HouseOpts, rng: Rng): void {
  const base = mat4(o.x, o.y ?? 0, o.z, o.rot);
  const put: Put = (key, geo, color, m) => hero.add(key, geo, color, base.clone().multiply(m));
  const pp: Put = (key, geo, color, m) => props.add(key, geo, color, base.clone().multiply(m));
  const { w, d } = o;
  put("stone", new THREE.BoxGeometry(w + 0.1, o.baseH, d + 0.1), "#ffffff", mat4(0, o.baseH / 2, 0));
  put(o.wallKey, new THREE.BoxGeometry(w - 0.1, o.wallH - o.baseH, d - 0.1), o.wallColor ?? "#ffffff", mat4(0, o.baseH + (o.wallH - o.baseH) / 2, 0));
  const roofH = (d / 2) * (o.pitch ?? 0.85);
  const gable = new THREE.Shape();
  gable.moveTo(-d / 2 + 0.05, 0);
  gable.lineTo(d / 2 - 0.05, 0);
  gable.lineTo(0, roofH - 0.05);
  gable.closePath();
  const gGeo = new THREE.ExtrudeGeometry(gable, { depth: w - 0.1, bevelEnabled: false });
  gGeo.rotateY(Math.PI / 2);
  gGeo.translate(-(w - 0.1) / 2, 0, 0);
  put(o.wallKey, gGeo, o.wallColor ?? "#ffffff", mat4(0, o.wallH, 0));
  const over = 0.45;
  const slope = Math.hypot(d / 2 + over, roofH + over * (roofH / (d / 2)));
  const ang = Math.atan2(roofH, d / 2);
  for (const side of [-1, 1]) {
    const m = mat4(0, o.wallH + roofH / 2 - 0.02, side * (d / 4), 0, side * ang, 0);
    put("roof", new THREE.BoxGeometry(w + over * 2, 0.16, slope), o.roofColor, m.multiply(mat4(0, 0, side * (over / 2) - side * 0.02)));
  }
  put("plain", new THREE.BoxGeometry(w + over * 2 + 0.1, 0.16, 0.24), "#8f2a1c", mat4(0, o.wallH + roofH + 0.05, 0));
  if (o.chimney) {
    const cx = w * 0.28;
    put("stone", new THREE.BoxGeometry(0.7, roofH + 1.3, 0.7), "#ffffff", mat4(cx, o.wallH + (roofH + 1.3) / 2, -d * 0.18));
    put("plain", new THREE.BoxGeometry(0.85, 0.15, 0.85), "#8b8277", mat4(cx, o.wallH + roofH + 1.35, -d * 0.18));
  }
  const front = d / 2 + 0.02;
  put("wood", new THREE.BoxGeometry(1.0, 1.9, 0.1), "#9a6136", mat4(-w * 0.2, 1.0, front));
  pp("stone", new THREE.BoxGeometry(1.4, 0.16, 0.55), "#d8cfbf", mat4(-w * 0.2, 0.08, front + 0.27));
  pp("plain", new THREE.BoxGeometry(0.06, 0.06, 0.35), "#2f2a28", mat4(-w * 0.2 - 0.75, 2.05, front + 0.17));
  pp("plain", new THREE.BoxGeometry(0.2, 0.26, 0.2), "#ffd77a", mat4(-w * 0.2 - 0.75, 1.88, front + 0.32));
  pp("plain", new THREE.ConeGeometry(0.17, 0.12, 4), "#2f2a28", mat4(-w * 0.2 - 0.75, 2.07, front + 0.32, Math.PI / 4));
  put("plain", new THREE.BoxGeometry(1.2, 0.14, 0.14), "#6a4024", mat4(-w * 0.2, 2.0, front + 0.02));
  put("plain", new THREE.SphereGeometry(0.05, 6, 4), "#e8b83c", mat4(-w * 0.2 + 0.32, 1.0, front + 0.07));
  const win = (x: number, z: number, ry: number): void => {
    const m = mat4(x, o.baseH + (o.wallH - o.baseH) * 0.55, z, ry);
    put("plain", new THREE.BoxGeometry(0.8, 0.8, 0.06), "#4f86a8", m.clone());
    put("plain", new THREE.BoxGeometry(0.95, 0.12, 0.1), "#7a4a2a", m.clone().multiply(mat4(0, -0.45, 0.04)));
    put("plain", new THREE.BoxGeometry(0.06, 0.8, 0.08), "#7a4a2a", m.clone().multiply(mat4(0, 0, 0.03)));
    put("plain", new THREE.BoxGeometry(0.8, 0.06, 0.08), "#7a4a2a", m.clone().multiply(mat4(0, 0, 0.03)));
    for (const s of [-1, 1]) put("wood", new THREE.BoxGeometry(0.4, 0.85, 0.05), "#3f7f8a", m.clone().multiply(mat4(s * 0.62, 0, 0.03)));
    pp("plain", new THREE.BoxGeometry(0.9, 0.18, 0.22), "#7a4a2a", m.clone().multiply(mat4(0, -0.55, 0.12)));
    for (let k = 0; k < 4; k++) pp("plain", new THREE.IcosahedronGeometry(0.1, 0), ["#e95f7a", "#f4d03f", "#ffffff", "#e95f7a"][k], m.clone().multiply(mat4(-0.32 + k * 0.21, -0.42, 0.14)));
  };
  win(w * 0.22, front, 0);
  win(0, -front, Math.PI);
  win(w / 2 + 0.02, 0, Math.PI / 2);
  win(-w / 2 - 0.02, 0, -Math.PI / 2);
  for (let i = 0; i < 3; i++) {
    pp("plain", new THREE.IcosahedronGeometry(range(rng, 0.3, 0.45), 0), pick(rng, ["#4f9a3a", "#5fae45"]), mat4(range(rng, -w / 2, w / 2), 0.25, front + 0.35, rng() * 6, 0, 0, new THREE.Vector3(1, 0.8, 1)));
  }
}

export interface WallsHandle { yardGates: YardGate[] }

/**
 * Garden walls draw their blocks, ivy and moss without casting; one plain box per wall casts on the shadow layer.
 * The detailed courses cost about a fifth of the gate view's shadow pass.
 */
function wallShadows(root: THREE.Object3D, mat: THREE.Material, walls: WallData[]): void {
  const parts = walls.map((w) => {
    const dx = w.to[0] - w.from[0];
    const dz = w.to[1] - w.from[1];
    const len = Math.hypot(dx, dz);
    const h = w.height * 0.92;
    return prepare(new THREE.BoxGeometry(len, h, STONE_WALL_THICKNESS), "#000000", frame(w.from, dx / len, dz / len).multiply(mat4(len / 2, h / 2, 0)));
  });
  const geo = mergeGeometries(parts, false);
  if (!geo) throw new Error("wall shadow merge failed");
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "wall_shadow_proxy";
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  mesh.layers.set(SHADOW_PROXY_LAYER);
  root.add(mesh);
}

export function buildWalls(hero: Batch, props: Batch, root: THREE.Object3D, mats: Materials): WallsHandle {
  const rng = makeRng(2024);
  const stone = new Batch();
  const endpointUse = new Map<string, number>();
  const stoneWalls = map.walls.filter((w) => w.kind === "stone");
  for (const w of stoneWalls) {
    stoneWall(stone, w, rng);
    for (const p of [w.from, w.to]) endpointUse.set(p.join(","), (endpointUse.get(p.join(",")) ?? 0) + 1);
  }
  for (const [key, n] of endpointUse) {
    if (n < 2) continue;
    const [x, z] = key.split(",").map(Number);
    stone.add("rock", new THREE.BoxGeometry(0.66, 1.62, 0.66), pick(rng, STONE_TONES), mat4(x, 0.81, z, range(rng, -0.1, 0.1)));
  }
  wallShadows(root, mats.plain, stoneWalls);
  for (const w of map.walls) if (w.kind === "town") townWall(hero, w, rng);
  const yardGates: YardGate[] = [];
  for (const g of map.gates) {
    if (g.kind === "stone_arch") stoneArch(hero, props, stone, g, rng);
    else if (g.kind === "stone_gap") stoneGap(hero, g, rng);
    else if (g.kind === "yard_gate") yardGates.push(yardGate(hero, root, mats, g, rng));
    else if (g.kind === "town_gate") townGate(hero, g, rng);
  }
  townBackdrop(hero, props, rng);
  stone.build(root, mats, { castShadow: false, outline: 0 });
  return { yardGates };
}
