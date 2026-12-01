import * as THREE from "three";
import { Batch, type Materials } from "./batch";
import { map, type GateData, type Vec2, type WallData } from "./mapData";
import { makeRng, mat4, range, type Rng } from "./util";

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

/** Chunky block courses over a dark core, all inside [0, len] x [-t/2, t/2] so the mesh matches collision. */
function stoneCourses(put: Put, rng: Rng, len: number, height: number, thick: number, ivy: boolean, ruinAt: (x: number) => number = () => 0): void {
  put("plain", new THREE.BoxGeometry(len - 0.04, height * 0.9, thick * 0.7), "#5d554b", mat4(len / 2, height * 0.45, 0));
  const courses = Math.max(2, Math.round(height / 0.5));
  const ch = height / courses;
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
      put("rock", new THREE.BoxGeometry(b - a - 0.08, hh - 0.03, tz), color, mat4((a + b) / 2, r * ch + hh / 2 + 0.01, range(rng, -0.02, 0.02), range(rng, -0.03, 0.03), 0, range(rng, -0.02, 0.02)));
    }
  }
  if (!ivy) return;
  for (let x = 0.6; x < len - 0.6; x += range(rng, 1.2, 3.2)) {
    if (rng() < 0.55) continue;
    const side = rng() < 0.5 ? -1 : 1;
    ivyClump(put, rng, x, range(rng, height * 0.4, height), side * (thick / 2 + 0.05), range(rng, 0.25, 0.4));
    if (rng() < 0.6) hangingIvy(put, rng, x, height, side * (thick / 2 + 0.04), range(rng, 0.5, 1.1));
  }
  for (let x = 0.5; x < len - 0.5; x += range(rng, 1.2, 3) * (1 - ruinAt(x) * 0.6)) {
    if (rng() < 0.7) put("plain", new THREE.IcosahedronGeometry(range(rng, 0.2, 0.32), 0), pick(rng, MOSS), mat4(x, height + 0.03, 0, rng() * 6, 0, 0, new THREE.Vector3(1.4, 0.45, 1)));
  }
}

function stoneWall(batch: Batch, w: WallData, rng: Rng): void {
  const dx = w.to[0] - w.from[0];
  const dz = w.to[1] - w.from[1];
  const len = Math.hypot(dx, dz);
  // Walls crumble near gates so the stone arch reads as a ruin, as in the concept.
  const ruinAt = (x: number): number => {
    const px = w.from[0] + (dx / len) * x;
    const pz = w.from[1] + (dz / len) * x;
    const d = Math.min(...map.gates.filter((g) => g.kind !== "town_gate").map((g) => Math.hypot(px - g.pos[0], pz - g.pos[1])));
    return 1 - THREE.MathUtils.smoothstep(d, 2, 6);
  };
  stoneCourses(framed(batch, frame(w.from, dx / len, dz / len)), rng, len, w.height, STONE_WALL_THICKNESS, true, ruinAt);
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

function stoneArch(hero: Batch, props: Batch, g: GateData, rng: Rng): void {
  const along: Vec2 = g.axis === "z" ? [0, 1] : [1, 0];
  const f = frame(g.pos, along[0], along[1]);
  const put = framed(hero, f);
  const pp = framed(props, f);
  const half = g.width / 2;
  const spring = 1.95;
  const pillarLen = 1.1;
  const pillarT = 0.74;
  const moss = (x: number, y: number, len: number): void =>
    put("plain", new THREE.BoxGeometry(len, 0.07, pillarT - 0.1), pick(rng, MOSS), mat4(x, y + 0.03, range(rng, -0.03, 0.03), range(rng, -0.1, 0.1)));
  // Ruined on purpose: the +X pillar keeps half the arch, the -X pillar is broken off. Both stay outside the opening.
  for (const side of [-1, 1]) {
    const intact = side > 0;
    const plen = intact ? pillarLen + 0.25 : pillarLen;
    const cx = side * (half + plen / 2);
    let y = 0;
    const rows = intact ? [0.55, 0.5, 0.48, 0.42] : [0.55, 0.5, 0.48, 0.42, 0.3];
    rows.forEach((h, i) => {
      const split = i % 2 === 1;
      const parts = split ? [[-plen / 4, plen / 2], [plen / 4, plen / 2]] : [[0, plen]];
      const last = i === rows.length - 1;
      for (const [ox, l] of parts) {
        const tilt = !intact && last ? 0.12 : 0;
        put("rock", new THREE.BoxGeometry(l - 0.05, h - 0.04, pillarT - range(rng, 0, 0.05)), pick(rng, STONE_TONES), mat4(cx + ox, y + h / 2, range(rng, -0.02, 0.02), range(rng, -0.04, 0.04), 0, tilt));
      }
      y += h;
    });
    if (intact) {
      put("rock", new THREE.BoxGeometry(plen + 0.12, 0.18, pillarT + 0.1), "#c9c1b2", mat4(cx, spring - 0.04, 0));
      put("rock", new THREE.BoxGeometry(0.55, 0.45, pillarT - 0.04), pick(rng, STONE_TONES), mat4(cx + 0.25, spring + 0.3, 0));
      put("rock", new THREE.BoxGeometry(0.5, 0.42, pillarT - 0.04), pick(rng, STONE_TONES), mat4(cx + 0.3, spring + 0.74, 0, 0, 0, 0.05));
      moss(cx + 0.3, spring + 0.95, 0.45);
    } else {
      put("rock", new THREE.BoxGeometry(0.5, 0.32, pillarT - 0.08), pick(rng, STONE_TONES), mat4(cx - 0.2, y + 0.14, 0.02, 0.2, 0, -0.18));
      moss(cx + 0.15, y, 0.6);
      for (let k = 0; k < 3; k++) {
        pp("rock", new THREE.BoxGeometry(range(rng, 0.4, 0.6), range(rng, 0.3, 0.42), range(rng, 0.35, 0.5)), pick(rng, STONE_TONES), mat4(cx - 0.6 - k * 0.45, 0.17, range(rng, 0.7, 1.3), rng() * 6, 0, range(rng, -0.2, 0.2)));
      }
    }
  }
  const r0 = half;
  const r1 = half + 0.62;
  const n = 7;
  const kept = 4;
  for (let i = 0; i < kept; i++) {
    const a0 = (i / n) * Math.PI + 0.012;
    const a1 = ((i + 1) / n) * Math.PI - (i === kept - 1 ? 0.08 : 0.012);
    const bump = range(rng, -0.04, 0.08);
    put("rock", annularSector(r0, r1 + bump, a0, a1, pillarT - 0.02), pick(rng, STONE_TONES), mat4(0, spring, range(rng, -0.03, 0.03)));
  }
  put("plain", annularSector(r0 + 0.05, r1 - 0.05, 0, (kept / n) * Math.PI - 0.1, pillarT * 0.6), "#5d554b", mat4(0, spring, 0));
  for (let i = 0; i < 3; i++) {
    const a = ((i + 0.5) / n) * Math.PI;
    put("plain", new THREE.BoxGeometry(0.5, 0.08, pillarT - 0.12), pick(rng, MOSS), mat4(Math.cos(a) * (r1 + 0.02), spring + Math.sin(a) * (r1 + 0.02), 0, 0, 0, a - Math.PI / 2));
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 6) * Math.PI;
    ivyClump(pp, rng, Math.cos(a) * (r1 - 0.1), spring + Math.sin(a) * (r1 - 0.1), (rng() < 0.5 ? 1 : -1) * (pillarT / 2 + 0.05), 0.28);
  }
  hangingIvy(pp, rng, half + 0.3, spring + 1.2, pillarT / 2 + 0.05, 1.6);
  hangingIvy(pp, rng, half + 0.8, spring + 0.9, -pillarT / 2 - 0.05, 1.3);
  hangingIvy(pp, rng, -(half + 0.5), 1.45, -pillarT / 2 - 0.05, 0.9);
  for (const side of [-1, 1]) ivyClump(pp, rng, side * (half + 0.9), 0.7, -(pillarT / 2 + 0.05), 0.35);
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
  const leaf = new Batch(1e6);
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

export function buildWalls(hero: Batch, props: Batch, root: THREE.Object3D, mats: Materials): WallsHandle {
  const rng = makeRng(2024);
  const endpointUse = new Map<string, number>();
  for (const w of map.walls) {
    if (w.kind !== "stone") continue;
    stoneWall(props, w, rng);
    for (const p of [w.from, w.to]) endpointUse.set(p.join(","), (endpointUse.get(p.join(",")) ?? 0) + 1);
  }
  for (const [key, n] of endpointUse) {
    if (n < 2) continue;
    const [x, z] = key.split(",").map(Number);
    props.add("rock", new THREE.BoxGeometry(0.66, 1.62, 0.66), pick(rng, STONE_TONES), mat4(x, 0.81, z, range(rng, -0.1, 0.1)));
  }
  for (const w of map.walls) if (w.kind === "town") townWall(hero, w, rng);
  const yardGates: YardGate[] = [];
  for (const g of map.gates) {
    if (g.kind === "stone_arch") stoneArch(hero, props, g, rng);
    else if (g.kind === "stone_gap") stoneGap(hero, g, rng);
    else if (g.kind === "yard_gate") yardGates.push(yardGate(hero, root, mats, g, rng));
    else if (g.kind === "town_gate") townGate(hero, g, rng);
  }
  townBackdrop(hero, props, rng);
  return { yardGates };
}
