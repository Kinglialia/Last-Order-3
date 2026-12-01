import * as THREE from "three";
import type { Batch } from "./batch";
import { solidOk } from "./keepout";
import { HAY_FIELD } from "./layout";
import { map, type RectData, type Vec2 } from "./mapData";
import { waterDist } from "./water";
import { makeRng, mat4, range, segDist, type Rng } from "./util";

/** Metres from a garden wall's centre line to the fence that runs outside it. */
export const WALL_FENCE_OFFSET = 1.1;
const FIELD_MARGIN = 0.9;
const HAY_MARGIN = 1.4;
/** Sized against the 1.6 m courier: posts 0.14 m thick every 2 m, two 0.1 m rails, about 1.05 m high. */
const SPAN = 2.0;
const POST_HALF = 0.07;
const FENCE_H = 1.05;
const RAILS = [0.45, 0.88];
/** No fence sample comes closer than this to a stone wall, so a fence outside one wall never crosses the next wall at a corner. */
const WALL_GAP = 1.0;

/** Fence spans are decoration with no collision, so each one passes the shared keep-out at both posts and its middle. */
export interface FenceSpan { a: Vec2; b: Vec2 }

const GARDEN: RectData = { minX: 12, maxX: 46, minZ: 28, maxZ: 58 };
const YARD: RectData = { minX: 2, maxX: 14, minZ: 50, maxZ: 69.5 };
const inside = (p: Vec2, r: RectData): boolean => p[0] > r.minX && p[0] < r.maxX && p[1] > r.minZ && p[1] < r.maxZ;

function ring(r: RectData, m: number): Vec2[] {
  return [[r.minX - m, r.minZ - m], [r.maxX + m, r.minZ - m], [r.maxX + m, r.maxZ + m], [r.minX - m, r.maxZ + m], [r.minX - m, r.minZ - m]];
}

/** The line parallel to a garden wall on the side away from the garden and the yard, trimmed so corners do not cross. */
function outsideWall(from: Vec2, to: Vec2): Vec2[] {
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const len = Math.hypot(dx, dz);
  const nx = -dz / len;
  const nz = dx / len;
  const mid: Vec2 = [(from[0] + to[0]) / 2 + nx, (from[1] + to[1]) / 2 + nz];
  const s = inside(mid, GARDEN) || inside(mid, YARD) ? -1 : 1;
  const o = s * WALL_FENCE_OFFSET;
  const trim = 0.4 / len;
  return [
    [from[0] + dx * trim + nx * o, from[1] + dz * trim + nz * o],
    [to[0] - dx * trim + nx * o, to[1] - dz * trim + nz * o],
  ];
}

const camp = map.landmarks.goblin_camp;

const stoneWalls = map.walls.filter((w) => w.kind === "stone");

/** Clear of walk lines, water, buildings, stone walls and the goblin camp, whose own stakes and loot pile fill its circle. */
function spanOk(a: Vec2, b: Vec2): boolean {
  const pts: Vec2[] = [0, 0.25, 0.5, 0.75, 1].map((t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  return pts.every(([x, z]) =>
    solidOk(x, z, POST_HALF) &&
    waterDist(x, z) > 0.4 &&
    Math.hypot(x - camp.center[0], z - camp.center[1]) > camp.radius + 0.5 &&
    stoneWalls.every((w) => segDist(x, z, w.from, w.to) >= WALL_GAP) &&
    !map.buildings.some((bd) => Math.abs(x - bd.center[0]) < bd.size[0] / 2 + 0.6 && Math.abs(z - bd.center[1]) < bd.size[1] / 2 + 0.6));
}

/** Every fence line cut into spans of about 2.4 m; spans near a walk line are dropped, which leaves gaps where paths cross. */
export function fenceSpans(): FenceSpan[] {
  const lines: Vec2[][] = [
    ...map.fields.map((f) => ring(f, FIELD_MARGIN)),
    ring(HAY_FIELD, HAY_MARGIN),
    ...map.walls.filter((w) => w.kind === "stone").map((w) => outsideWall(w.from, w.to)),
  ];
  const out: FenceSpan[] = [];
  for (const line of lines) {
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = Math.max(1, Math.round(len / SPAN));
      for (let k = 0; k < n; k++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n];
        const q: Vec2 = [a[0] + ((b[0] - a[0]) * (k + 1)) / n, a[1] + ((b[1] - a[1]) * (k + 1)) / n];
        if (spanOk(p, q)) out.push({ a: p, b: q });
      }
    }
  }
  return out;
}

const WEATHERED = ["#a89880", "#9a8a72", "#b3a283", "#8e8068"];
const MOSS = ["#9cbf3c", "#8fb53a", "#a9c94a"];
const pick = <T,>(rng: Rng, arr: T[]): T => arr[Math.floor(rng() * arr.length)];

const X_AXIS = new THREE.Vector3(1, 0, 0);

/** A box of section w x h whose length runs from p to q, for rails on any heading or slope. */
function beam(props: Batch, p: THREE.Vector3, q: THREE.Vector3, w: number, h: number, color: string): void {
  const d = q.clone().sub(p);
  const len = d.length();
  const m = new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(X_AXIS, d.normalize()), new THREE.Vector3(1, 1, 1));
  props.add("wood", new THREE.BoxGeometry(len, h, w), color, m);
}

function post(props: Batch, rng: Rng, p: Vec2): void {
  const h = FENCE_H + range(rng, -0.04, 0.06);
  const m = mat4(p[0], h / 2 - 0.05, p[1], rng() * 0.3, range(rng, -0.025, 0.025), range(rng, -0.025, 0.025));
  props.add("wood", new THREE.BoxGeometry(POST_HALF * 2, h + 0.1, POST_HALF * 2), pick(rng, WEATHERED), m);
  if (rng() < 0.55) props.add("plain", new THREE.IcosahedronGeometry(0.1, 0), pick(rng, MOSS), m.clone().multiply(mat4(0, (h + 0.1) / 2, 0, rng() * 6, 0, 0, new THREE.Vector3(1.1, 0.4, 1.1))));
}

/** Weathered two-rail fences with mossy posts, as on the right side of the gate concept. Rails are nailed to the post face, not through it. */
export function buildFences(props: Batch): void {
  const rng = makeRng(606);
  const posts = new Set<string>();
  for (const { a, b } of fenceSpans()) {
    for (const p of [a, b]) {
      const key = `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
      if (posts.has(key)) continue;
      posts.add(key);
      post(props, rng, p);
    }
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const ox = (-dz / len) * (POST_HALF + 0.03);
    const oz = (dx / len) * (POST_HALF + 0.03);
    const ext = POST_HALF / len;
    const broken = rng() < 0.1;
    RAILS.forEach((y, i) => {
      const color = pick(rng, WEATHERED);
      const sag = range(rng, -0.02, 0.02);
      const p0 = new THREE.Vector3(a[0] - dx * ext + ox, y + sag, a[1] - dz * ext + oz);
      const p1 = new THREE.Vector3(b[0] + dx * ext + ox, y - sag, b[1] + dz * ext + oz);
      if (broken && i === 1) {
        p1.set(a[0] + dx * 0.62 + ox * 1.6, 0.06, a[1] + dz * 0.62 + oz * 1.6);
        beam(props, p0, p1, 0.06, 0.1, color);
        return;
      }
      beam(props, p0, p1, 0.06, 0.1, color);
      if (rng() < 0.3) {
        const t = range(rng, 0.2, 0.8);
        props.add("plain", new THREE.BoxGeometry(range(rng, 0.25, 0.5), 0.03, 0.08), pick(rng, MOSS), mat4(p0.x + (p1.x - p0.x) * t, y + 0.06, p0.z + (p1.z - p0.z) * t, Math.atan2(-dz, dx)));
      }
    });
  }
}
