import * as THREE from "three";
import type { Batch, MatKey } from "./batch";
import { PROP_PATH_CLEAR, solidClearance } from "./keepout";
import { map, type Vec2 } from "./mapData";
import { waterDist } from "./water";
import { makeRng, mat4, range, segDist, type Rng } from "./util";

type Put = (key: MatKey, geo: THREE.BufferGeometry, color: string, m: THREE.Matrix4) => void;
type Kind = "crates" | "barrels" | "sacks" | "wheelbarrow" | "scarecrow" | "tools" | "well" | "signpost" | "firewood" | "laundry" | "skeps";

/** A placed story prop: footprint radius `r` is what the keep-out measured. Exported so a check can verify it against the map data. */
export interface Dressing { kind: Kind; x: number; z: number; r: number; ry: number }

interface Wish { kind: Kind; at: Vec2; r: number; ry?: number; inField?: boolean; onWall?: boolean }

const RADIUS: Record<Kind, number> = {
  crates: 0.8, barrels: 0.7, sacks: 0.6, wheelbarrow: 0.9, scarecrow: 0.6, tools: 0.35, well: 1.0, signpost: 0.4, firewood: 1.0, laundry: 2.9, skeps: 0.5,
};

const house = (id: string): { c: Vec2; s: Vec2 } => {
  const b = map.buildings.find((x) => x.id === id);
  if (!b) throw new Error(`no building ${id}`);
  return { c: b.center, s: b.size };
};

/** Story spots, mostly on the D01 route: the gardener's yard, the garden, the spawn road, path junctions and the farms. */
function wishes(): Wish[] {
  const n01 = house("HOUSE_N01");
  const n05 = house("FARMHOUSE_N05");
  const n06 = house("SHED_N06");
  const mill = house("MILL_N03");
  const fieldB = map.fields.find((f) => f.id === "FIELD_GARDEN_B");
  const out: Wish[] = [
    { kind: "firewood", at: [n01.c[0] - n01.s[0] / 2 - 0.85, n01.c[1]], r: RADIUS.firewood, ry: Math.PI / 2 },
    { kind: "laundry", at: [6.2, 52.2], r: RADIUS.laundry, ry: 0 },
    { kind: "well", at: [4.6, 57.2], r: RADIUS.well },
    { kind: "skeps", at: [3.3, 61.4], r: RADIUS.skeps, ry: Math.PI / 2 },
    { kind: "wheelbarrow", at: [5.4, 59.6], r: RADIUS.wheelbarrow, ry: 2.2 },
    { kind: "crates", at: [n01.c[0] + n01.s[0] / 2 + 0.9, n01.c[1] + 1.6], r: RADIUS.crates, ry: 0.3 },
    { kind: "sacks", at: [n01.c[0] + n01.s[0] / 2 + 0.9, n01.c[1] - 0.4], r: RADIUS.sacks, ry: 1.1 },
    { kind: "tools", at: [30, 28.42], r: RADIUS.tools, ry: 0, onWall: true },
    { kind: "tools", at: [12.42, 44], r: RADIUS.tools, ry: Math.PI / 2, onWall: true },
    { kind: "wheelbarrow", at: [21.5, 53.5], r: RADIUS.wheelbarrow, ry: 0.6 },
    { kind: "sacks", at: [22.6, 55.2], r: RADIUS.sacks, ry: 0.2 },
    { kind: "crates", at: [86, 1.5], r: RADIUS.crates, ry: 0.1 },
    { kind: "barrels", at: [73.6, 1.6], r: RADIUS.barrels },
    { kind: "wheelbarrow", at: [84.6, 12.2], r: RADIUS.wheelbarrow, ry: -0.4 },
    { kind: "barrels", at: [75.2, 27.5], r: RADIUS.barrels },
    { kind: "sacks", at: [mill.c[0] - mill.s[0] / 2 - 0.8, mill.c[1] - 1.2], r: RADIUS.sacks, ry: 0.4 },
    { kind: "crates", at: [n06.c[0] + n06.s[0] / 2 + 1.0, n06.c[1] - 1.0], r: RADIUS.crates, ry: 0.7 },
    { kind: "barrels", at: [n06.c[0] - n06.s[0] / 2 - 0.9, n06.c[1] + 0.8], r: RADIUS.barrels },
    { kind: "firewood", at: [n05.c[0] - n05.s[0] / 2 - 0.9, n05.c[1]], r: RADIUS.firewood, ry: Math.PI / 2 },
    { kind: "barrels", at: [126, 82], r: RADIUS.barrels },
    { kind: "crates", at: [70.5, 47.6], r: RADIUS.crates, ry: -0.3 },
    { kind: "sacks", at: [59, 48.6], r: RADIUS.sacks, ry: 0.8 },
    { kind: "firewood", at: [86.5, 29], r: RADIUS.firewood, ry: 0.4 },
    { kind: "barrels", at: [8.6, 8.8], r: RADIUS.barrels },
    { kind: "crates", at: [24, 25.2], r: RADIUS.crates, ry: 0.2 },
    { kind: "crates", at: [134.5, 96.8], r: RADIUS.crates, ry: 0.5 },
  ];
  if (fieldB) out.push({ kind: "scarecrow", at: [(fieldB.minX + fieldB.maxX) / 2, (fieldB.minZ + fieldB.maxZ) / 2], r: RADIUS.scarecrow, ry: -0.5, inField: true });
  for (const j of [[80, 36], [38, 38], [80, 56], [44, 62], [96, 34]] as Vec2[]) out.push({ kind: "signpost", at: j, r: RADIUS.signpost });
  return out;
}

const stoneWalls = map.walls.filter((w) => w.kind === "stone");
const wallDist = (x: number, z: number): number => Math.min(...stoneWalls.map((w) => segDist(x, z, w.from, w.to)));

function fits(w: Wish, x: number, z: number): boolean {
  const r = w.r;
  return (
    solidClearance(x, z, r, PROP_PATH_CLEAR) >= 0 &&
    waterDist(x, z) > r + 0.4 &&
    !map.buildings.some((b) => Math.abs(x - b.center[0]) < b.size[0] / 2 + r + 0.1 && Math.abs(z - b.center[1]) < b.size[1] / 2 + r + 0.1) &&
    (w.inField || !map.fields.some((f) => x > f.minX - r - 1.2 && x < f.maxX + r + 1.2 && z > f.minZ - r - 1.2 && z < f.maxZ + r + 1.2)) &&
    (w.onWall ? wallDist(x, z) < 0.6 : wallDist(x, z) > r + 0.45)
  );
}

/** Each wish lands on its spot or the nearest spot within 6 m that passes every rule; a wish with no such spot is dropped. */
export function placeDressing(): Dressing[] {
  const out: Dressing[] = [];
  for (const w of wishes()) {
    const tries: Vec2[] = [w.at];
    for (let d = 0.5; d <= 6; d += 0.5) for (let k = 0; k < 16; k++) tries.push([w.at[0] + Math.cos((k / 16) * Math.PI * 2) * d, w.at[1] + Math.sin((k / 16) * Math.PI * 2) * d]);
    const hit = tries.find(([x, z]) => fits(w, x, z) && out.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + w.r));
    if (hit) out.push({ kind: w.kind, x: hit[0], z: hit[1], r: w.r, ry: w.ry ?? 0 });
  }
  return out;
}

const WOOD = ["#a8743f", "#9a6a3c", "#b9844c"];
const pick = <T,>(rng: Rng, arr: T[]): T => arr[Math.floor(rng() * arr.length)];

function crates(put: Put, rng: Rng): void {
  const stack: [number, number, number, number][] = [[0, 0.35, 0, 0.7], [0.75, 0.3, 0.1, 0.6], [0.3, 0.98, 0.05, 0.56]];
  for (const [x, y, z, s] of stack) {
    const m = mat4(x - 0.3, y, z, range(rng, -0.2, 0.2));
    put("wood", new THREE.BoxGeometry(s, s, s), pick(rng, WOOD), m);
    put("plain", new THREE.BoxGeometry(s + 0.04, 0.06, s + 0.04), "#6f4a2c", m.clone().multiply(mat4(0, s / 2 - 0.03, 0)));
  }
}

function barrels(put: Put, rng: Rng): void {
  for (const [x, z, h] of [[0, 0, 0.9], [0.62, 0.25, 0.8], [0.2, 0.62, 0.85]] as [number, number, number][]) {
    put("wood", new THREE.CylinderGeometry(0.3, 0.27, h, 8), pick(rng, WOOD), mat4(x - 0.25, h / 2, z - 0.25));
    for (const y of [0.18, h - 0.18]) put("plain", new THREE.CylinderGeometry(0.31, 0.31, 0.05, 8, 1, true), "#4b4038", mat4(x - 0.25, y, z - 0.25));
  }
}

function sacks(put: Put, rng: Rng): void {
  for (const [x, z, y] of [[0, 0, 0.28], [0.5, 0.1, 0.25], [0.2, 0.45, 0.26], [0.25, 0.18, 0.62]] as [number, number, number][]) {
    const m = mat4(x - 0.25, y, z - 0.2, rng() * 6, 0, range(rng, -0.2, 0.2), new THREE.Vector3(0.32, 0.36, 0.28));
    put("cloth", new THREE.IcosahedronGeometry(1, 0), "#efe2c0", m);
    put("plain", new THREE.CylinderGeometry(0.05, 0.08, 0.12, 5), "#c8b48a", m.clone().multiply(mat4(0, 1.0, 0)));
  }
}

function wheelbarrow(put: Put): void {
  put("wood", new THREE.BoxGeometry(0.75, 0.32, 1.0), "#a8743f", mat4(0, 0.55, 0, 0, -0.08, 0));
  put("plain", new THREE.BoxGeometry(0.62, 0.05, 0.85), "#5b3d24", mat4(0, 0.73, 0));
  put("wood", new THREE.CylinderGeometry(0.24, 0.24, 0.08, 10), "#6f4a2c", mat4(0, 0.24, 0.62, 0, 0, Math.PI / 2));
  for (const s of [-1, 1]) {
    put("wood", new THREE.BoxGeometry(0.06, 0.06, 1.5), "#8a5e3a", mat4(s * 0.33, 0.5, -0.15, 0, 0.12, 0));
    put("wood", new THREE.BoxGeometry(0.06, 0.4, 0.06), "#8a5e3a", mat4(s * 0.3, 0.2, -0.35));
  }
  put("plain", new THREE.IcosahedronGeometry(0.28, 0), "#6fbf4a", mat4(0.1, 0.8, 0.1, 0, 0, 0, new THREE.Vector3(1, 0.6, 1)));
  put("plain", new THREE.IcosahedronGeometry(0.2, 0), "#e8742a", mat4(-0.15, 0.8, -0.2, 0, 0, 0, new THREE.Vector3(1, 0.6, 1)));
}

function scarecrow(put: Put): void {
  put("wood", new THREE.BoxGeometry(0.1, 1.9, 0.1), "#8a5e3a", mat4(0, 0.95, 0));
  put("wood", new THREE.BoxGeometry(1.3, 0.08, 0.08), "#8a5e3a", mat4(0, 1.35, 0));
  put("cloth", new THREE.CylinderGeometry(0.2, 0.32, 0.75, 6), "#5f87b0", mat4(0, 1.15, 0));
  for (const s of [-1, 1]) put("cloth", new THREE.CylinderGeometry(0.09, 0.11, 0.5, 5), "#5f87b0", mat4(s * 0.38, 1.35, 0, 0, 0, Math.PI / 2));
  for (const s of [-1, 1]) put("plain", new THREE.ConeGeometry(0.08, 0.22, 5), "#e9c46a", mat4(s * 0.7, 1.35, 0, 0, 0, s * Math.PI / 2));
  put("cloth", new THREE.IcosahedronGeometry(0.2, 0), "#efe2c0", mat4(0, 1.72, 0));
  put("plain", new THREE.CylinderGeometry(0.36, 0.36, 0.03, 10), "#d9b45a", mat4(0, 1.86, 0, 0, 0.1, 0));
  put("plain", new THREE.ConeGeometry(0.17, 0.25, 8), "#d9b45a", mat4(0, 1.98, 0));
  put("plain", new THREE.BoxGeometry(0.22, 0.06, 0.03), "#c2412f", mat4(0, 1.55, 0.18));
}

/** A rake and a spade leaning on the wall face at local -Z. */
function tools(put: Put): void {
  put("wood", new THREE.BoxGeometry(0.05, 1.5, 0.05), "#b9844c", mat4(-0.2, 0.72, 0.18, 0, -0.2, 0.05));
  put("plain", new THREE.BoxGeometry(0.45, 0.05, 0.05), "#55504a", mat4(-0.25, 1.45, 0.04, 0, -0.2, 0.05));
  put("wood", new THREE.BoxGeometry(0.05, 1.3, 0.05), "#a8743f", mat4(0.25, 0.75, 0.16, 0, -0.18, -0.06));
  put("plain", new THREE.BoxGeometry(0.22, 0.3, 0.03), "#6a655e", mat4(0.29, 0.15, 0.27, 0, -0.18, -0.06));
}

function well(put: Put): void {
  put("stone", new THREE.CylinderGeometry(0.75, 0.8, 0.8, 12), "#ffffff", mat4(0, 0.4, 0));
  put("plain", new THREE.CylinderGeometry(0.6, 0.6, 0.02, 12), "#2b4a52", mat4(0, 0.79, 0));
  put("stone", new THREE.CylinderGeometry(0.82, 0.82, 0.12, 12, 1, true), "#e8ddc8", mat4(0, 0.82, 0));
  for (const s of [-1, 1]) put("wood", new THREE.BoxGeometry(0.12, 1.5, 0.12), "#8a5e3a", mat4(s * 0.68, 1.45, 0));
  put("wood", new THREE.CylinderGeometry(0.06, 0.06, 1.5, 6), "#7a4e2c", mat4(0, 1.7, 0, 0, 0, Math.PI / 2));
  for (const s of [-1, 1]) put("roof", new THREE.BoxGeometry(1.7, 0.08, 0.75), "#ffffff", mat4(0, 2.28, s * 0.3, 0, s * 0.62, 0));
  put("wood", new THREE.CylinderGeometry(0.13, 0.11, 0.2, 8), "#9a6a3c", mat4(0.2, 1.25, 0));
}

/** Post with one board per path leaving the junction, pointing along that path. */
function signpost(put: Put, rng: Rng, dirs: number[]): void {
  put("wood", new THREE.BoxGeometry(0.12, 1.8, 0.12), "#8a5e3a", mat4(0, 0.9, 0));
  put("plain", new THREE.ConeGeometry(0.11, 0.14, 4), "#6f4a2c", mat4(0, 1.87, 0, Math.PI / 4));
  dirs.slice(0, 3).forEach((a, i) => {
    const m = mat4(0, 1.55 - i * 0.22, 0, a).multiply(mat4(0.38, 0, 0.07));
    put("wood", new THREE.BoxGeometry(0.62, 0.16, 0.04), pick(rng, ["#d4a878", "#c89a66"]), m);
    put("plain", new THREE.ConeGeometry(0.08, 0.12, 3), "#c89a66", m.clone().multiply(mat4(0.37, 0, 0, 0, 0, -Math.PI / 2, new THREE.Vector3(1, 1, 0.4))));
  });
}

function firewood(put: Put, rng: Rng): void {
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k < 5 - row; k++) {
      put("wood", new THREE.CylinderGeometry(0.11, 0.11, 0.7, 6), pick(rng, ["#8a5a34", "#7a4e2c", "#9b6a3e"]), mat4(-0.9 + row * 0.11 + k * 0.23 * 1.0 + range(rng, -0.02, 0.02), 0.11 + row * 0.19, 0, 0, Math.PI / 2, 0));
    }
  }
  put("wood", new THREE.BoxGeometry(0.6, 0.35, 0.5), "#c7955f", mat4(0.75, 0.18, 0.05, 0.3));
  put("plain", new THREE.BoxGeometry(0.06, 0.5, 0.06), "#6a4024", mat4(0.75, 0.55, 0.05, 0, 0, 0.5));
}

function laundry(put: Put, rng: Rng): void {
  const half = 2.6;
  for (const s of [-1, 1]) put("wood", new THREE.BoxGeometry(0.1, 1.9, 0.1), "#8a5e3a", mat4(s * half, 0.95, 0));
  put("plain", new THREE.BoxGeometry(half * 2, 0.02, 0.02), "#e8e0d0", mat4(0, 1.8, 0));
  const cloth = ["#f4f1ea", "#c2412f", "#5f87b0", "#e9c46a", "#f4f1ea"];
  for (let i = 0; i < 5; i++) {
    const w = range(rng, 0.45, 0.7);
    const h = range(rng, 0.5, 0.8);
    put("cloth", new THREE.BoxGeometry(w, h, 0.02), cloth[i], mat4(-1.9 + i * 0.95, 1.8 - h / 2, 0, 0, range(rng, -0.08, 0.08), range(rng, -0.04, 0.04)));
  }
}

function skeps(put: Put): void {
  put("wood", new THREE.BoxGeometry(1.3, 0.08, 0.5), "#8a5e3a", mat4(0, 0.5, 0));
  for (const s of [-1, 1]) put("wood", new THREE.BoxGeometry(0.08, 0.5, 0.4), "#7a4e2c", mat4(s * 0.55, 0.25, 0));
  for (const s of [-1, 1]) {
    put("plain", new THREE.SphereGeometry(0.28, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), "#d9a94e", mat4(s * 0.33, 0.54, 0, 0, 0, 0, new THREE.Vector3(1, 1.25, 1)));
    for (const y of [0.64, 0.76]) put("plain", new THREE.CylinderGeometry(0.27 - (y - 0.64), 0.29 - (y - 0.64), 0.03, 8, 1, true), "#b9853a", mat4(s * 0.33, y, 0));
    put("plain", new THREE.BoxGeometry(0.1, 0.06, 0.04), "#3a2a20", mat4(s * 0.33, 0.6, 0.25));
  }
}

/** Headings, as Y rotations, of the paths that leave a junction point. */
function junctionDirs(j: Vec2): number[] {
  const dirs: number[] = [];
  for (const p of Object.values(map.paths)) {
    p.forEach((q, i) => {
      if (Math.hypot(q[0] - j[0], q[1] - j[1]) > 0.01) return;
      for (const n of [p[i - 1], p[i + 1]]) {
        if (!n) continue;
        const a = Math.atan2(-(n[1] - j[1]), n[0] - j[0]);
        if (dirs.every((d) => Math.abs(Math.atan2(Math.sin(d - a), Math.cos(d - a))) > 0.3)) dirs.push(a);
      }
    });
  }
  return dirs;
}

/** Story props along the route: they make the meadow read as worked land. No collision, so all pass the keep-out. */
export function buildDressing(props: Batch): Dressing[] {
  const rng = makeRng(919);
  const placed = placeDressing();
  const wishList = wishes();
  for (const d of placed) {
    const base = mat4(d.x, 0, d.z, d.ry);
    const put: Put = (key, geo, color, m) => props.add(key, geo, color, base.clone().multiply(m));
    switch (d.kind) {
      case "crates": crates(put, rng); break;
      case "barrels": barrels(put, rng); break;
      case "sacks": sacks(put, rng); break;
      case "wheelbarrow": wheelbarrow(put); break;
      case "scarecrow": scarecrow(put); break;
      case "tools": tools(put); break;
      case "well": well(put); break;
      case "firewood": firewood(put, rng); break;
      case "laundry": laundry(put, rng); break;
      case "skeps": skeps(put); break;
      case "signpost": {
        const w = wishList.find((x) => x.kind === "signpost" && Math.hypot(x.at[0] - d.x, x.at[1] - d.z) < 7);
        signpost(put, rng, w ? junctionDirs(w.at).map((a) => a - d.ry) : [0]);
        break;
      }
    }
  }
  return placed;
}
