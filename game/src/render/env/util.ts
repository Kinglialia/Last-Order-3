import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Vec2 } from "./mapData";

export type Rng = () => number;

export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const range = (rng: Rng, a: number, b: number): number => a + (b - a) * rng();

export function segDist(px: number, pz: number, a: Vec2, b: Vec2): number {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len2 = dx * dx + dz * dz;
  const t = len2 > 0 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / len2)) : 0;
  return Math.hypot(px - (a[0] + dx * t), pz - (a[1] + dz * t));
}

export function polyDist(px: number, pz: number, line: Vec2[]): number {
  let d = Infinity;
  for (let i = 0; i < line.length - 1; i++) d = Math.min(d, segDist(px, pz, line[i], line[i + 1]));
  return d;
}

export function polysDist(px: number, pz: number, lines: Vec2[][]): number {
  let d = Infinity;
  for (const l of lines) d = Math.min(d, polyDist(px, pz, l));
  return d;
}

/** Extends both ends of a polyline straight out, so a stream does not stop at the map edge. */
export function extendLine(line: Vec2[], start: number, end: number): Vec2[] {
  const out = line.map((p) => [p[0], p[1]] as Vec2);
  const push = (p: Vec2, q: Vec2, len: number): Vec2 => {
    const dx = p[0] - q[0];
    const dz = p[1] - q[1];
    const l = Math.hypot(dx, dz) || 1;
    return [p[0] + (dx / l) * len, p[1] + (dz / l) * len];
  };
  if (start > 0) out.unshift(push(line[0], line[1], start));
  if (end > 0) out.push(push(line[line.length - 1], line[line.length - 2], end));
  return out;
}

/** Catmull-Rom resample so ribbons and painted roads bend smoothly through the data points. */
export function smoothLine(line: Vec2[], step: number): Vec2[] {
  const pts = line.map((p) => new THREE.Vector3(p[0], 0, p[1]));
  if (pts.length < 3) return line;
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  const n = Math.max(2, Math.ceil(curve.getLength() / step));
  return curve.getSpacedPoints(n).map((v) => [v.x, v.z] as Vec2);
}

const tmpColor = new THREE.Color();

/** Normalises a geometry to non-indexed position/normal/uv/color so all parts can merge. */
export function prepare(
  geo: THREE.BufferGeometry,
  color: THREE.ColorRepresentation,
  matrix?: THREE.Matrix4,
  boxUv = 0,
  atlasTile?: number,
  keepNormals = false,
): THREE.BufferGeometry {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const name of Object.keys(g.attributes)) {
    if (name !== "position" && name !== "normal" && name !== "uv" && name !== "color" && name !== "atlasTile") g.deleteAttribute(name);
  }
  g.morphAttributes = {};
  // Non-indexed vertices get their face normal here, which gives every prop the faceted low-poly look.
  if (!keepNormals || !g.attributes.normal) g.computeVertexNormals();
  const pos = g.attributes.position;
  if (boxUv > 0) {
    const uv = new Float32Array(pos.count * 2);
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 3) {
      a.fromBufferAttribute(pos, i);
      b.fromBufferAttribute(pos, i + 1);
      c.fromBufferAttribute(pos, i + 2);
      const n = b.clone().sub(a).cross(c.clone().sub(a));
      const ax = Math.abs(n.x);
      const ay = Math.abs(n.y);
      const az = Math.abs(n.z);
      for (let k = 0; k < 3; k++) {
        const x = pos.getX(i + k);
        const y = pos.getY(i + k);
        const z = pos.getZ(i + k);
        let u: number;
        let v: number;
        if (ay >= ax && ay >= az) { u = x; v = z; }
        else if (ax >= az) { u = z; v = y; }
        else { u = x; v = y; }
        uv[(i + k) * 2] = u / boxUv;
        uv[(i + k) * 2 + 1] = v / boxUv;
      }
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  } else if (!g.attributes.uv) {
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
  }
  if (!g.attributes.color) {
    tmpColor.set(color);
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) col.set([tmpColor.r, tmpColor.g, tmpColor.b], i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  }
  if (atlasTile !== undefined) g.setAttribute("atlasTile", new THREE.BufferAttribute(new Float32Array(pos.count).fill(atlasTile), 1));
  if (matrix) g.applyMatrix4(matrix);
  return g;
}

/** An icosphere with each vertex pushed in or out; smooth normals make it read as a soft lump instead of a faceted gem. */
export function softBlob(r: number, detail: number, lump: number, rng: Rng): THREE.BufferGeometry {
  const ico = new THREE.IcosahedronGeometry(r, detail);
  ico.deleteAttribute("normal");
  ico.deleteAttribute("uv");
  const g = mergeVertices(ico);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 1 + range(rng, -lump, lump);
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

export function mat4(x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, s: number | THREE.Vector3 = 1): THREE.Matrix4 {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ"));
  const sc = typeof s === "number" ? new THREE.Vector3(s, s, s) : s;
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, sc);
}
