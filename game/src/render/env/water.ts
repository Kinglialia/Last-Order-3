import * as THREE from "three";
import { toonMaterial } from "../toon";
import type { Batch } from "./batch";
import { map, type BridgeData, type RectData, type Vec2 } from "./mapData";
import { waterTexture } from "./textures";
import { extendLine, makeRng, mat4, polyDist, range, smoothLine } from "./util";

export const WATER_Y = -0.3;
/** The ground canvas removes this width; the bank skirt fills from its edge down below the water. */
export const STREAM_CUT_WIDTH = map.stream.width + 0.7;
const BANK_DROP = -0.5;
const WATER_UV = 7;

let cachedLines: Vec2[][] | null = null;

export function streamLines(): Vec2[][] {
  if (!cachedLines) {
    cachedLines = [
      smoothLine(extendLine(map.stream.centerline, 18, 18), 1.2),
      smoothLine(map.stream.south_branch, 1.2),
    ];
  }
  return cachedLines;
}

export function pondShape(): RectData {
  return map.landmarks.lotus_pond;
}

export function waterDist(x: number, z: number): number {
  let d = Infinity;
  for (const l of streamLines()) d = Math.min(d, polyDist(x, z, l) - STREAM_CUT_WIDTH / 2);
  const p = pondShape();
  const dx = Math.max(p.minX - x, 0, x - p.maxX);
  const dz = Math.max(p.minZ - z, 0, z - p.maxZ);
  const inside = x > p.minX && x < p.maxX && z > p.minZ && z < p.maxZ;
  const dp = inside ? -Math.min(x - p.minX, p.maxX - x, z - p.minZ, p.maxZ - z) : Math.hypot(dx, dz);
  return Math.min(d, dp);
}

function sideNormals(line: Vec2[]): Vec2[] {
  return line.map((_, i) => {
    const a = line[Math.max(0, i - 1)];
    const b = line[Math.min(line.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const l = Math.hypot(dx, dz) || 1;
    return [-dz / l, dx / l] as Vec2;
  });
}

function ribbon(line: Vec2[], half: number, y: number): { pos: number[]; idx: number[] } {
  const n = sideNormals(line);
  const pos: number[] = [];
  const idx: number[] = [];
  line.forEach((p, i) => {
    pos.push(p[0] + n[i][0] * half, y, p[1] + n[i][1] * half, p[0] - n[i][0] * half, y, p[1] - n[i][1] * half);
    if (i > 0) {
      const a = (i - 1) * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  });
  return { pos, idx };
}

const BANK_TOP = new THREE.Color("#6e4f30");
const BANK_LOW = new THREE.Color("#4f3a26");

/** Sloped skirts on both banks; quads that fall inside another channel are dropped so junctions stay open. */
function bankGeometry(lines: Vec2[][], pondRingLine: Vec2[]): THREE.BufferGeometry {
  const pos: number[] = [];
  const col: number[] = [];
  const topHalf = STREAM_CUT_WIDTH / 2 + 0.08;
  const lowHalf = STREAM_CUT_WIDTH / 2 - 0.45;
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, inward: THREE.Vector3): void => {
    const nrm = b.clone().sub(a).cross(c.clone().sub(a));
    const verts = nrm.dot(inward) >= 0 ? [a, b, c] : [a, c, b];
    for (const v of verts) {
      pos.push(v.x, v.y, v.z);
      const cc = v.y > -0.1 ? BANK_TOP : BANK_LOW;
      col.push(cc.r, cc.g, cc.b);
    }
  };
  const skirt = (line: Vec2[], others: Vec2[][], closed: boolean, outward: number): void => {
    const n = sideNormals(line);
    for (const side of closed ? [outward] : [1, -1]) {
      for (let i = 0; i < line.length - 1; i++) {
        const mx = (line[i][0] + line[i + 1][0]) / 2 + n[i][0] * side * topHalf;
        const mz = (line[i][1] + line[i + 1][1]) / 2 + n[i][1] * side * topHalf;
        if (others.some((o) => polyDist(mx, mz, o) < STREAM_CUT_WIDTH / 2 + 0.1)) continue;
        const t0 = new THREE.Vector3(line[i][0] + n[i][0] * side * topHalf, 0.02, line[i][1] + n[i][1] * side * topHalf);
        const t1 = new THREE.Vector3(line[i + 1][0] + n[i + 1][0] * side * topHalf, 0.02, line[i + 1][1] + n[i + 1][1] * side * topHalf);
        const l0 = new THREE.Vector3(line[i][0] + n[i][0] * side * lowHalf, BANK_DROP, line[i][1] + n[i][1] * side * lowHalf);
        const l1 = new THREE.Vector3(line[i + 1][0] + n[i + 1][0] * side * lowHalf, BANK_DROP, line[i + 1][1] + n[i + 1][1] * side * lowHalf);
        const inward = new THREE.Vector3(-n[i][0] * side, 1.2, -n[i][1] * side);
        tri(t0, t1, l0, inward);
        tri(l0, t1, l1, inward);
      }
    }
  };
  lines.forEach((l, i) => skirt(l, lines.filter((_, k) => k !== i), false, 1));
  skirt(pondRingLine, [], true, -1);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function pondRing(grow: number): Vec2[] {
  const p = pondShape();
  const r = 4 + grow;
  const pts: Vec2[] = [];
  const corners: [number, number, number][] = [
    [p.maxX - 4, p.minZ + 4, -Math.PI / 2],
    [p.maxX - 4, p.maxZ - 4, 0],
    [p.minX + 4, p.maxZ - 4, Math.PI / 2],
    [p.minX + 4, p.minZ + 4, Math.PI],
  ];
  for (const [cx, cz, a0] of corners) {
    for (let k = 0; k <= 6; k++) {
      const a = a0 + (k / 6) * (Math.PI / 2);
      pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
    }
  }
  pts.push(pts[0]);
  return pts;
}

function addBridge(batch: Batch, b: BridgeData): void {
  const rng = makeRng(b.id.length * 7919);
  const dx = b.to[0] - b.from[0];
  const dz = b.to[1] - b.from[1];
  const len = Math.hypot(dx, dz);
  const ry = Math.atan2(dx, dz);
  const base = new THREE.Matrix4().compose(
    new THREE.Vector3(b.from[0], 0, b.from[1]),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry),
    new THREE.Vector3(1, 1, 1),
  );
  const put = (geo: THREE.BufferGeometry, color: string, m: THREE.Matrix4): void => {
    batch.add("wood", geo, color, base.clone().multiply(m));
  };
  const gap = b.broken ? 4.5 : 0;
  const solid = (len - gap) / 2;
  const plankW = 0.36;
  const deckY = 0.16;
  const plankCount = Math.floor(len / plankW);
  for (let i = 0; i < plankCount; i++) {
    const z = (i + 0.5) * plankW;
    const inGap = b.broken && z > solid && z < len - solid;
    if (inGap) continue;
    const nearBreak = b.broken && (Math.abs(z - solid) < plankW * 3 || Math.abs(z - (len - solid)) < plankW * 3);
    const w = nearBreak ? b.width * range(rng, 0.45, 0.95) : b.width + range(rng, -0.05, 0.1);
    const shift = nearBreak ? range(rng, -0.6, 0.6) : range(rng, -0.05, 0.05);
    const tilt = nearBreak ? range(rng, -0.15, 0.15) : range(rng, -0.02, 0.02);
    const tone = ["#c89a66", "#b8885a", "#d4a878"][i % 3];
    put(new THREE.BoxGeometry(w, 0.1, plankW - 0.04), tone, mat4(shift, deckY, z, 0, tilt, range(rng, -0.03, 0.03)));
  }
  for (const side of [-1, 1]) {
    const x = side * (b.width / 2 - 0.25);
    if (b.broken) {
      put(new THREE.BoxGeometry(0.22, 0.24, solid + 0.3), "#8a5e3a", mat4(x, deckY - 0.16, (solid + 0.3) / 2));
      put(new THREE.BoxGeometry(0.22, 0.24, solid + 0.1), "#8a5e3a", mat4(x, deckY - 0.16, len - (solid + 0.1) / 2));
      put(new THREE.BoxGeometry(0.22, 0.22, 1.6), "#7a5232", mat4(x, -0.15, solid + 0.9, 0, 0.45 * side, 0));
    } else {
      put(new THREE.BoxGeometry(0.22, 0.24, len), "#8a5e3a", mat4(x, deckY - 0.16, len / 2));
    }
    for (const z of [0.15, len - 0.15]) {
      put(new THREE.CylinderGeometry(0.13, 0.15, 1.6, 6), "#7a5232", mat4(side * (b.width / 2 - 0.1), 0.2, z));
    }
  }
  if (b.broken) {
    put(new THREE.BoxGeometry(1.4, 0.1, plankW - 0.04), "#b8885a", mat4(0.4, -0.2, len / 2 - 0.6, 0.5, 0.35, 0.3));
    put(new THREE.BoxGeometry(1.1, 0.1, plankW - 0.04), "#c89a66", mat4(-0.7, -0.25, len / 2 + 0.9, -0.3, -0.25, 0.2));
    for (const z of [solid, len - solid]) {
      for (let k = 0; k < 5; k++) {
        put(new THREE.ConeGeometry(0.05, range(rng, 0.25, 0.5), 3), "#e0c090", mat4(range(rng, -1.2, 1.2), deckY, z, 0, Math.PI / 2 * (z < len / 2 ? 1 : -1), range(rng, -0.4, 0.4)));
      }
    }
  } else if (len > 5) {
    for (const side of [-1, 1]) {
      const x = side * (b.width / 2 - 0.1);
      for (let z = 0.15; z < len; z += len / 3) put(new THREE.CylinderGeometry(0.08, 0.09, 1.0, 6), "#7a5232", mat4(x, 0.65, z));
      put(new THREE.BoxGeometry(0.12, 0.12, len), "#9a6a42", mat4(x, 1.05, len / 2));
    }
  }
}

export interface WaterHandle { water: THREE.Mesh; texture: THREE.Texture }

export function buildWater(root: THREE.Object3D, props: Batch): WaterHandle {
  const lines = streamLines();
  const pos: number[] = [];
  const idx: number[] = [];
  for (const l of lines) {
    const r = ribbon(l, STREAM_CUT_WIDTH / 2 + 0.3, WATER_Y);
    const off = pos.length / 3;
    pos.push(...r.pos);
    idx.push(...r.idx.map((i) => i + off));
  }
  const ring = pondRing(0.3);
  const c = ring.reduce((a, p) => [a[0] + p[0] / ring.length, a[1] + p[1] / ring.length], [0, 0]);
  const off = pos.length / 3;
  pos.push(c[0], WATER_Y, c[1]);
  ring.forEach((p) => pos.push(p[0], WATER_Y, p[1]));
  for (let i = 0; i < ring.length - 1; i++) idx.push(off, off + 1 + i + 1, off + 1 + i);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const uv: number[] = [];
  for (let i = 0; i < pos.length; i += 3) uv.push(pos[i] / WATER_UV, pos[i + 2] / WATER_UV);
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const texture = waterTexture();
  const mat = toonMaterial(0xffffff, { map: texture, side: THREE.DoubleSide });
  const water = new THREE.Mesh(geo, mat);
  water.name = "water";
  water.receiveShadow = true;
  root.add(water);

  // A ring inset by half the cut width puts the skirt's top lip on the pond edge, as for the stream.
  props.add("plain", bankGeometry(lines, pondRing(-STREAM_CUT_WIDTH / 2)), "#ffffff");
  for (const b of map.bridges) addBridge(props, b);
  return { water, texture };
}
