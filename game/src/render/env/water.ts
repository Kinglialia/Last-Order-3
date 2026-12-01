import * as THREE from "three";
import type { Batch } from "./batch";
import { map, type BridgeData, type RectData, type Vec2 } from "./mapData";
import { extendLine, makeRng, mat4, polyDist, range, smoothLine } from "./util";

export const WATER_Y = -0.3;
/** The ground canvas removes this width; the bank skirt fills from its edge down below the water. */
export const STREAM_CUT_WIDTH = map.stream.width + 0.7;
const BANK_DROP = -0.5;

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

const BANK_TOP = new THREE.Color("#7aa64a");
const BANK_LOW = new THREE.Color("#8c8170");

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

/** Walk surface of every bridge: gameplay is flat, so the deck top sits a hair above the ground at both ends with no step. */
const DECK_TOP = 0.03;
const DECK_DEPTH = 0.25;
const PLANK = 0.36;

/** Metres past a bridge end, along its axis, until the ground is grass again, so the deck always lands on the bank. */
function landing(p: Vec2, dirX: number, dirZ: number): number {
  for (let d = 0; d < 3; d += 0.1) if (waterDist(p[0] + dirX * d, p[1] + dirZ * d) > 0.35) return d + 0.35;
  return 3;
}

/** Box of section w x h from p to q, given in the bridge's local frame. */
function span(put: Put, p: THREE.Vector3, q: THREE.Vector3, w: number, h: number, color: string): void {
  const d = q.clone().sub(p);
  const len = d.length();
  const m = new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(Z_AXIS, d.normalize()), new THREE.Vector3(1, 1, 1));
  put(new THREE.BoxGeometry(w, h, len), color, m);
}

const Z_AXIS = new THREE.Vector3(0, 0, 1);
type Put = (geo: THREE.BufferGeometry, color: string, m: THREE.Matrix4) => void;

/**
 * A 3 m plank bridge with a 0.25 m deep deck whose top stays at Y = DECK_TOP from bank to bank.
 * The arch lives only in the rails and in a timber rib under each deck edge; piles and stone footings carry it into the banks.
 */
function addBridge(batch: Batch, b: BridgeData): void {
  const rng = makeRng(b.id.length * 7919);
  const dx = b.to[0] - b.from[0];
  const dz = b.to[1] - b.from[1];
  const len = Math.hypot(dx, dz);
  const ux = dx / len;
  const uz = dz / len;
  const base = new THREE.Matrix4().compose(
    new THREE.Vector3(b.from[0], 0, b.from[1]),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(dx, dz)),
    new THREE.Vector3(1, 1, 1),
  );
  const put: Put = (geo, color, m) => batch.add("wood", geo, color, base.clone().multiply(m));
  const z0 = -landing(b.from, -ux, -uz);
  const z1 = len + landing(b.to, ux, uz);
  const total = z1 - z0;
  const half = b.width / 2;
  const gap = b.broken ? 4.5 : 0;
  const breakA = z0 + (total - gap) / 2;
  const breakB = breakA + gap;
  const plankY = DECK_TOP - 0.04;
  const count = Math.round(total / PLANK);
  for (let i = 0; i < count; i++) {
    const z = z0 + (i + 0.5) * (total / count);
    if (b.broken && z > breakA && z < breakB) continue;
    const nearBreak = b.broken && (Math.abs(z - breakA) < PLANK * 3 || Math.abs(z - breakB) < PLANK * 3);
    const w = nearBreak ? b.width * range(rng, 0.45, 0.95) : b.width - range(rng, 0, 0.06);
    const shift = nearBreak ? range(rng, -0.6, 0.6) : 0;
    const tilt = nearBreak ? range(rng, -0.12, 0.12) : 0;
    put(new THREE.BoxGeometry(w, 0.08, total / count - 0.03), ["#c89a66", "#b8885a", "#d4a878"][i % 3], mat4(shift, plankY, z, 0, tilt, 0));
  }
  const fasciaY = DECK_TOP - 0.08 - (DECK_DEPTH - 0.08) / 2;
  const fascia = (za: number, zb: number): void => {
    for (const side of [-1, 1]) put(new THREE.BoxGeometry(0.16, DECK_DEPTH - 0.08, zb - za), "#8a5e3a", mat4(side * (half - 0.08), fasciaY, (za + zb) / 2));
  };
  if (b.broken) {
    fascia(z0, breakA + 0.2);
    fascia(breakB - 0.2, z1);
  } else {
    fascia(z0, z1);
  }
  let shoreA = z1;
  let shoreB = z0;
  for (let z = z0; z <= z1; z += 0.1) {
    if (waterDist(b.from[0] + ux * z, b.from[1] + uz * z) > 0.1) continue;
    shoreA = Math.min(shoreA, z);
    shoreB = Math.max(shoreB, z);
  }
  for (const z of [shoreA, shoreB]) {
    put(new THREE.BoxGeometry(b.width + 0.3, 0.5, 0.7), "#a39b8d", mat4(0, -0.47, z));
    for (const side of [-1, 1]) put(new THREE.CylinderGeometry(0.13, 0.15, 1.1, 6), "#6f4a2c", mat4(side * (half - 0.1), -0.5, z));
  }
  if (!b.broken && shoreB - shoreA > 4.5) {
    const zm = (shoreA + shoreB) / 2;
    for (const side of [-1, 1]) put(new THREE.CylinderGeometry(0.12, 0.14, 0.9, 6), "#6f4a2c", mat4(side * (half - 0.25), WATER_Y - 0.15, zm));
  }
  if (b.broken) {
    put(new THREE.BoxGeometry(1.4, 0.08, PLANK - 0.04), "#b8885a", mat4(0.4, WATER_Y + 0.05, (breakA + breakB) / 2 - 0.6, 0.5, 0.25, 0.2));
    put(new THREE.BoxGeometry(1.1, 0.08, PLANK - 0.04), "#c89a66", mat4(-0.7, WATER_Y + 0.02, (breakA + breakB) / 2 + 0.9, -0.3, -0.2, 0.15));
    for (const z of [breakA, breakB]) {
      for (let k = 0; k < 5; k++) {
        put(new THREE.ConeGeometry(0.05, range(rng, 0.25, 0.5), 3), "#e0c090", mat4(range(rng, -1.2, 1.2), DECK_TOP - 0.05, z, 0, (Math.PI / 2) * (z < breakB ? 1 : -1), range(rng, -0.4, 0.4)));
      }
    }
    return;
  }
  const rise = (z: number): number => Math.max(0, 1 - ((z - (shoreA + shoreB) / 2) / ((shoreB - shoreA) / 2 + 0.6)) ** 2);
  const ribSegs = 6;
  for (const side of [-1, 1]) {
    const x = side * (half - 0.1);
    const ribY = (z: number): number => -0.62 + (DECK_TOP - DECK_DEPTH - 0.02 + 0.62) * Math.min(1, rise(z) * 1.15);
    for (let i = 0; i < ribSegs; i++) {
      const za = shoreA + ((shoreB - shoreA) * i) / ribSegs;
      const zb = shoreA + ((shoreB - shoreA) * (i + 1)) / ribSegs;
      span(put, new THREE.Vector3(x, ribY(za), za), new THREE.Vector3(x, ribY(zb), zb), 0.16, 0.18, "#7a5232");
    }
    const railZ0 = z0 + 0.25;
    const railZ1 = z1 - 0.25;
    const posts = Math.max(3, Math.round((railZ1 - railZ0) / 1.5) + 1);
    const top = (z: number): number => 1.0 + 0.15 * rise(z);
    let prev: THREE.Vector3 | null = null;
    for (let i = 0; i < posts; i++) {
      const z = railZ0 + ((railZ1 - railZ0) * i) / (posts - 1);
      const h = top(z);
      const end = i === 0 || i === posts - 1;
      const pw = end ? 0.18 : 0.13;
      put(new THREE.BoxGeometry(pw, h + 0.06, pw), end ? "#7a5232" : "#8a5e3a", mat4(x, DECK_TOP + (h + 0.06) / 2 - 0.06, z));
      if (end) put(new THREE.ConeGeometry(0.14, 0.16, 4), "#6f4a2c", mat4(x, DECK_TOP + h + 0.08, z, Math.PI / 4));
      const cur = new THREE.Vector3(x, DECK_TOP + h - 0.05, z);
      if (prev) {
        span(put, prev, cur, 0.1, 0.1, "#9a6a42");
        span(put, new THREE.Vector3(x, DECK_TOP + (prev.y - DECK_TOP) * 0.5, prev.z), new THREE.Vector3(x, DECK_TOP + (cur.y - DECK_TOP) * 0.5, z), 0.07, 0.07, "#8a5e3a");
      }
      prev = cur;
    }
  }
}

export interface WaterHandle { water: THREE.Mesh; time: { value: number } }

const WATER_VERT = /* glsl */ `
attribute vec3 aFlow;
attribute float aDepth;
varying vec3 vFlow;
varying float vDepth;
#include <fog_pars_vertex>
void main() {
  vFlow = aFlow;
  vDepth = aDepth;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const WATER_FRAG = /* glsl */ `
uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uSky;
uniform vec3 uFoam;
varying vec3 vFlow;
varying float vDepth;
#include <fog_pars_fragment>
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  float t = uTime * vFlow.z;
  float n1 = noise(vec2(vFlow.x * 0.8 - t * 0.9, vFlow.y * 2.5));
  float n2 = noise(vec2(vFlow.x * 2.2 - t * 1.6, vFlow.y * 5.0 + 7.0));
  float ripple = n1 * 0.6 + n2 * 0.4;
  float d = smoothstep(0.0, 1.0, vDepth);
  vec3 col = mix(uShallow, uDeep, d);
  col = mix(col, uSky, 0.1 + 0.12 * ripple);
  col += smoothstep(0.66, 0.86, ripple) * (0.3 + 0.5 * d) * 0.35;
  float foam = 1.0 - smoothstep(0.02, 0.16 + 0.08 * n2, vDepth);
  col = mix(col, uFoam, foam * 0.9);
  float alpha = max(mix(0.5, 0.94, d), foam * 0.92);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

/** Sample offsets across the channel; the outer pair tucks under the bank skirt. */
const ACROSS = [-(STREAM_CUT_WIDTH / 2 + 0.3), -(STREAM_CUT_WIDTH / 2 - 0.25), -STREAM_CUT_WIDTH / 4, 0, STREAM_CUT_WIDTH / 4, STREAM_CUT_WIDTH / 2 - 0.25, STREAM_CUT_WIDTH / 2 + 0.3];

/**
 * How deep the water reads at a point: 0 on the line where the bank skirt meets the water, about 0.25 m inside the cut edge,
 * rising to 1 mid-channel. It uses the distance to every channel, so where the branch joins, one ribbon's shore is not drawn
 * as foam across the other's water.
 */
function depthAt(x: number, z: number): number {
  return THREE.MathUtils.clamp((-waterDist(x, z) - 0.25) / 1.4, 0, 1);
}

/**
 * One mesh for the stream, branch and pond, with a small shader: shallow and see-through at the banks, deep blue-green mid-channel,
 * a foam line where it meets the bank, and ripples and highlights that drift downstream. `time` is the only per-frame input.
 */
export function buildWater(root: THREE.Object3D, props: Batch): WaterHandle {
  const lines = streamLines();
  const pos: number[] = [];
  const flow: number[] = [];
  const depth: number[] = [];
  const idx: number[] = [];
  const cols = ACROSS.length;
  for (const l of lines) {
    const n = sideNormals(l);
    const off = pos.length / 3;
    let along = 0;
    l.forEach((p, i) => {
      if (i > 0) along += Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]);
      for (const o of ACROSS) {
        const x = p[0] + n[i][0] * o;
        const z = p[1] + n[i][1] * o;
        pos.push(x, WATER_Y, z);
        flow.push(along, o, 1);
        depth.push(depthAt(x, z));
      }
      if (i > 0) {
        for (let k = 0; k < cols - 1; k++) {
          const a = off + (i - 1) * cols + k;
          const c = off + i * cols + k;
          idx.push(a, c, a + 1, a + 1, c, c + 1);
        }
      }
    });
  }
  const ring = pondRing(0.3);
  const inner = pondRing(-0.25);
  const c = ring.reduce((a, p) => [a[0] + p[0] / ring.length, a[1] + p[1] / ring.length], [0, 0]);
  const off = pos.length / 3;
  pos.push(c[0], WATER_Y, c[1]);
  flow.push(c[0] * 0.5, c[1] * 0.5, 0.12);
  depth.push(1);
  for (let i = 0; i < ring.length; i++) {
    for (const p of [inner[i], ring[i]]) {
      pos.push(p[0], WATER_Y, p[1]);
      flow.push(p[0] * 0.5, p[1] * 0.5, 0.12);
      depth.push(depthAt(p[0], p[1]));
    }
  }
  for (let i = 0; i < ring.length - 1; i++) {
    const a = off + 1 + i * 2;
    const b2 = off + 1 + (i + 1) * 2;
    idx.push(off, b2, a, a, b2, a + 1, a + 1, b2, b2 + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aFlow", new THREE.Float32BufferAttribute(flow, 3));
  geo.setAttribute("aDepth", new THREE.Float32BufferAttribute(depth, 1));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  const time = { value: 0 };
  const mat = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uShallow: { value: new THREE.Color("#7fd0c8") },
        uDeep: { value: new THREE.Color("#1f6f7e") },
        uSky: { value: new THREE.Color("#cfe9f7") },
        uFoam: { value: new THREE.Color("#f4fbf8") },
      },
    ]),
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    transparent: true,
    depthWrite: false,
    fog: true,
    side: THREE.DoubleSide,
  });
  mat.uniforms.uTime = time;
  const water = new THREE.Mesh(geo, mat);
  water.name = "water";
  water.renderOrder = 1;
  root.add(water);

  // A ring inset by half the cut width puts the skirt's top lip on the pond edge, as for the stream.
  props.add("plain", bankGeometry(lines, pondRing(-STREAM_CUT_WIDTH / 2)), "#ffffff");
  props.add("plain", bedGeometry(lines), "#ffffff");
  for (const b of map.bridges) addBridge(props, b);
  return { water, time };
}

/** Dark stream bed under the see-through shallows, closing the channel between the two bank skirts. */
function bedGeometry(lines: Vec2[][]): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  const half = STREAM_CUT_WIDTH / 2 - 0.4;
  for (const l of lines) {
    const r = ribbon(l, half, BANK_DROP + 0.02);
    const off = pos.length / 3;
    pos.push(...r.pos);
    idx.push(...r.idx.map((i) => i + off));
  }
  const p = pondShape();
  const y = BANK_DROP + 0.02;
  const off = pos.length / 3;
  pos.push(p.minX, y, p.minZ, p.maxX, y, p.minZ, p.maxX, y, p.maxZ, p.minX, y, p.maxZ);
  idx.push(off, off + 2, off + 1, off, off + 3, off + 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const col = new Float32Array(pos.length);
  const bed = new THREE.Color("#4f6a4a");
  for (let i = 0; i < col.length; i += 3) col.set([bed.r, bed.g, bed.b], i);
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}
