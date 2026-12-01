import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Batch, Materials } from "./batch";
import { CellMerge, type Template } from "./cover";
import { map, type Vec2 } from "./mapData";
import { roadLines, ROAD_WIDTH } from "./ground";
import { solidOk } from "./keepout";
import { pondShape, streamLines, STREAM_CUT_WIDTH, waterDist, WATER_Y } from "./water";
import { WALL_FENCE_OFFSET } from "./fences";
import { HAY_FIELD } from "./layout";
import { toonMaterial } from "../toon";
import { makeRng, mat4, polysDist, prepare, range, segDist, smoothLine, softBlob, type Rng } from "./util";

const CELL = 36;
const COVER_CELL = 40;
/** Tree cells whose centre is farther than this draw the detail-0 canopy. */
const TREE_FAR = 48;
/** Flowers, tufts and pebbles of cells whose centre is farther than this are not drawn; at 47 m and more they are a few pixels. */
const SMALL_COVER_HIDE = 75;

/** Paints each vertex by how much its face looks up, giving lit tops and darker undersides without a texture. */
function shadeByNormal(geo: THREE.BufferGeometry, top: string, side: string, bottom: string, m?: THREE.Matrix4, smooth = false): THREE.BufferGeometry {
  const g = prepare(geo, "#ffffff", m, 0, undefined, smooth);
  if (!smooth) g.computeVertexNormals();
  const n = g.attributes.normal;
  const col = g.attributes.color;
  const ct = new THREE.Color(top);
  const cs = new THREE.Color(side);
  const cb = new THREE.Color(bottom);
  const tmp = new THREE.Color();
  for (let i = 0; i < n.count; i++) {
    const y = n.getY(i);
    if (y > 0) tmp.copy(cs).lerp(ct, THREE.MathUtils.smoothstep(y, 0.2, 0.75));
    else tmp.copy(cs).lerp(cb, Math.min(1, -y * 1.4));
    col.setXYZ(i, tmp.r, tmp.g, tmp.b);
  }
  return g;
}

function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const g = mergeGeometries(parts, false);
  if (!g) throw new Error("scatter merge failed");
  return g;
}

const LEAF_TOP = "#bfe36a";
const LEAF_SIDE = "#7fc04a";
const LEAF_UNDER = "#3f7f34";

/** Lumpy canopy of smooth blobs; the toon ramp on smooth normals gives the soft rounded read of the concept trees. */
/** `far` builds the distance version: every blob at detail 0 and no surface bumps, about a third of the triangles. */
function treeGeometry(seed: number, big: boolean, far = false): THREE.BufferGeometry {
  const rng = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  const trunkH = big ? 2.4 : 1.8;
  parts.push(prepare(new THREE.CylinderGeometry(0.22, 0.4, trunkH, 6, 1, true), "#8a5a34", mat4(0, trunkH / 2, 0)));
  parts.push(prepare(new THREE.CylinderGeometry(0.1, 0.16, 1.4, 5, 1, true), "#7a4e2c", mat4(0.35, trunkH - 0.1, 0, 0, 0, -0.7)));
  parts.push(prepare(new THREE.CylinderGeometry(0.1, 0.15, 1.3, 5, 1, true), "#7a4e2c", mat4(-0.3, trunkH - 0.15, 0.1, 0, 0.2, 0.75)));
  const blobs: [number, number, number, number, number][] = big
    ? [[0, 3.75, 0, 1.6, 1], [1.2, 3.2, 0.35, 1.2, 1], [-1.15, 3.25, -0.3, 1.25, 1], [0.1, 3.05, -1.05, 1.1, 1], [0.55, 4.55, 0.45, 0.85, 0], [-0.45, 2.9, 1.0, 0.9, 0]]
    : [[0, 2.95, 0, 1.3, 1], [0.9, 2.55, 0.3, 0.95, 1], [-0.8, 2.6, -0.3, 1.0, 1], [0.2, 3.6, -0.4, 0.75, 0]];
  for (const [x, y, z, r, detail] of blobs) {
    const s = r * range(rng, 0.92, 1.08);
    const blob = softBlob(s, far ? 0 : detail, detail ? 0.1 : 0.06, rng);
    parts.push(shadeByNormal(blob, LEAF_TOP, LEAF_SIDE, LEAF_UNDER, mat4(x, y, z, rng() * 6, 0, 0, new THREE.Vector3(1, 0.88, 1)), true));
  }
  // Small 20-triangle bumps on the upper surface break the outline into the cauliflower clusters of the concept trees.
  const bumps = far ? 0 : big ? 4 : 2;
  for (let i = 0; i < bumps; i++) {
    const [x, y, z, r] = blobs[i % (big ? 4 : 3)];
    const a = rng() * Math.PI * 2;
    const up = range(rng, 0.15, 0.85);
    const h = Math.sqrt(1 - up * up);
    const d = r * 0.82;
    parts.push(shadeByNormal(softBlob(r * range(rng, 0.36, 0.48), 0, 0.05, rng), LEAF_TOP, LEAF_SIDE, LEAF_UNDER, mat4(x + Math.cos(a) * h * d, y + up * d * 0.88, z + Math.sin(a) * h * d), true));
  }
  return merge(parts);
}

function willowGeometry(): THREE.BufferGeometry {
  const rng = makeRng(31);
  const parts: THREE.BufferGeometry[] = [prepare(new THREE.CylinderGeometry(0.25, 0.4, 2.8, 6, 1, true), "#7a5a3a", mat4(0, 1.4, 0))];
  parts.push(shadeByNormal(softBlob(1.7, 1, 0.08, rng), "#c4e07a", "#8fc055", "#5d8d3a", mat4(0, 3.4, 0, 0, 0, 0, new THREE.Vector3(1.1, 0.7, 1.1)), true));
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2;
    parts.push(shadeByNormal(new THREE.ConeGeometry(0.75, 2.6, 6, 1, true), "#a5cf62", "#7fb34a", "#5d8d3a", mat4(Math.cos(a) * 1.35, 2.3, Math.sin(a) * 1.35, a, Math.PI, 0)));
  }
  return merge(parts);
}

function bushGeometry(): THREE.BufferGeometry {
  const rng = makeRng(61);
  return merge([
    shadeByNormal(softBlob(0.62, 1, 0.1, rng), LEAF_TOP, "#6fb342", LEAF_UNDER, mat4(0, 0.42, 0, 0, 0, 0, new THREE.Vector3(1, 0.82, 1)), true),
    shadeByNormal(softBlob(0.45, 0, 0.05, rng), LEAF_TOP, "#6fb342", LEAF_UNDER, mat4(0.55, 0.3, 0.12), true),
    shadeByNormal(softBlob(0.42, 0, 0.05, rng), LEAF_TOP, "#6fb342", LEAF_UNDER, mat4(-0.5, 0.28, -0.12), true),
  ]);
}

/** Footprint radius of the bush template at scale 1, used by the keep-out test. */
const BUSH_RADIUS = 1.0;

/** Rounded field stone with yellow-green moss patches on its upper side, as on the concept boulders. */
function boulderGeometry(): THREE.BufferGeometry {
  const rng = makeRng(71);
  const g = prepare(softBlob(1, 1, 0.13, rng), "#ffffff", mat4(0, 0.3, 0, 0, 0, 0, new THREE.Vector3(1, 0.7, 0.88)), 0, undefined, true);
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const col = g.attributes.color;
  const stone = new THREE.Color("#c2bcae");
  const shade = new THREE.Color("#8f887c");
  const moss = new THREE.Color("#a9c84a");
  const mossDeep = new THREE.Color("#86ad3a");
  const tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const ny = n.getY(i);
    tmp.copy(stone).lerp(shade, THREE.MathUtils.clamp(-ny * 1.2 + 0.1, 0, 1));
    // Position-based noise keeps the patch edges continuous across the duplicated non-indexed vertices.
    const patch = Math.sin(x * 5.3 + z * 2.1) * Math.cos(z * 4.7 - y * 3.3) * 0.35;
    const m = THREE.MathUtils.smoothstep(ny + patch, 0.42, 0.62);
    tmp.lerp(m > 0.5 ? moss : mossDeep, m);
    col.setXYZ(i, tmp.r, tmp.g, tmp.b);
  }
  return g;
}

/** Footprint radius of the boulder template at scale 1 including its lumps. */
const BOULDER_RADIUS = 1.13;

function hayBaleGeometry(): THREE.BufferGeometry {
  const parts = [
    prepare(new THREE.CylinderGeometry(0.75, 0.75, 1.2, 10), "#e9c46a", mat4(0, 0.75, 0, 0, 0, Math.PI / 2)),
    prepare(new THREE.CylinderGeometry(0.5, 0.5, 1.22, 10), "#f3d98a", mat4(0, 0.75, 0, 0, 0, Math.PI / 2)),
    prepare(new THREE.TorusGeometry(0.76, 0.03, 3, 12), "#b78a3a", mat4(0.25, 0.75, 0, Math.PI / 2)),
    prepare(new THREE.TorusGeometry(0.76, 0.03, 3, 12), "#b78a3a", mat4(-0.25, 0.75, 0, Math.PI / 2)),
  ];
  return merge(parts);
}

function haystackGeometry(): THREE.BufferGeometry {
  return merge([
    shadeByNormal(new THREE.CylinderGeometry(1.0, 1.3, 1.2, 10), "#f2d47a", "#e2b85a", "#b98c3a", mat4(0, 0.6, 0)),
    shadeByNormal(new THREE.ConeGeometry(1.1, 1.6, 10), "#f2d47a", "#e2b85a", "#b98c3a", mat4(0, 1.95, 0)),
  ]);
}

const UP = new THREE.Vector3(0, 1, 0);

/** Sets every normal to straight up, so thin cover lights like the lawn under it instead of going dark side-on. */
function upNormals(g: THREE.BufferGeometry, lean = 0): THREE.BufferGeometry {
  const n = g.attributes.normal;
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < n.count; i++) {
    v.set(p.getX(i), 0, p.getZ(i)).multiplyScalar(lean).add(UP).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

/** One thin triangle from the ground to height h: a stem for one triangle instead of an open cone's three. */
function stem(x: number, z: number, h: number, w: number, color: string): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([x - w, 0, z, x + w, 0, z, x, h, z], 3));
  return prepare(g, color);
}

function flatDisc(r: number, sides: number, color: string, m: THREE.Matrix4): THREE.BufferGeometry {
  const c = new THREE.CircleGeometry(r, sides);
  c.rotateX(-Math.PI / 2);
  return prepare(c, color, m);
}

/** Three daisies on stems with a leaf, like the white flower clusters by the concept road. Thirty triangles. */
function daisyTemplate(): Template {
  const parts: THREE.BufferGeometry[] = [];
  const heads: [number, number, number][] = [[0, 0, 0.24], [0.16, 0.07, 0.17], [-0.1, 0.13, 0.2]];
  for (const [x, z, h] of heads) {
    parts.push(stem(x, z, h, 0.012, "#5a9a3a"));
    parts.push(flatDisc(0.085, 5, "#ffffff", mat4(x, h, z, x * 9, 0.2, 0)));
    parts.push(flatDisc(0.032, 3, "#f2c230", mat4(x, h + 0.008, z, 0, 0.2, 0)));
  }
  parts.push(flatDisc(0.1, 3, "#5fae45", mat4(0.08, 0.03, 0.05, 0.6, 0.3, 0, new THREE.Vector3(1.8, 1, 0.7))));
  return upNormals(merge(parts));
}

/** Three stems of yellow bells, like the snapdragon spikes in the concept foreground. Thirty-three triangles. */
function yellowSpikeTemplate(): Template {
  const parts: THREE.BufferGeometry[] = [];
  for (const [x, z, h] of [[0, 0, 0.8], [0.15, 0.1, 0.62], [-0.12, 0.08, 0.5]] as [number, number, number][]) {
    parts.push(stem(x, z, h, 0.018, "#5a9a3a"));
    for (let k = 0; k < 3; k++) {
      const y = h * (0.6 + k * 0.16);
      const a = k * 2.1;
      parts.push(prepare(new THREE.ConeGeometry(0.06 - k * 0.012, 0.14, 3, 1, true), k % 2 ? "#ffd23a" : "#f5c021", mat4(x + Math.cos(a) * 0.035, y, z + Math.sin(a) * 0.035, a, Math.PI, 0)));
    }
  }
  parts.push(flatDisc(0.14, 3, "#5fae45", mat4(0, 0.04, 0, 0.4, 0.35, 0, new THREE.Vector3(1.6, 1, 0.6))));
  return upNormals(merge(parts), 0.4);
}

/** A bent strip: wide base, narrower middle, single tip. Three triangles. */
function blade(pos: number[], col: number[], a: number, h: number, w: number, lean: number, base: THREE.Color, tip: THREE.Color): void {
  const cx = Math.cos(a);
  const cz = Math.sin(a);
  const px = -cz * w * 0.5;
  const pz = cx * w * 0.5;
  const r0 = 0.04;
  const b0 = [cx * r0 - px, 0, cz * r0 - pz];
  const b1 = [cx * r0 + px, 0, cz * r0 + pz];
  const ml = lean * 0.35;
  const m0 = [cx * (r0 + ml) - px * 0.7, h * 0.55, cz * (r0 + ml) - pz * 0.7];
  const m1 = [cx * (r0 + ml) + px * 0.7, h * 0.55, cz * (r0 + ml) + pz * 0.7];
  const t = [cx * (r0 + lean), h, cz * (r0 + lean)];
  const mid = base.clone().lerp(tip, 0.55);
  for (const [v, c] of [[b0, base], [b1, base], [m0, mid], [b1, base], [m1, mid], [m0, mid], [m0, mid], [m1, mid], [t, tip]] as [number[], THREE.Color][]) {
    pos.push(v[0], v[1], v[2]);
    col.push(c.r, c.g, c.b);
  }
}

function bladeGeometry(pos: number[], col: number[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
  return upNormals(g, 0.5);
}

/** Broad leafy clump like the green plants at the concept boulders: six bent blades. */
function bladeClumpTemplate(): Template {
  const pos: number[] = [];
  const col: number[] = [];
  const base = new THREE.Color("#3f8a30");
  const tip = new THREE.Color("#b2e06a");
  for (let k = 0; k < 6; k++) blade(pos, col, (k / 6) * Math.PI * 2 + (k % 2) * 0.4, 0.38 + (k % 3) * 0.12, 0.13, 0.22 + (k % 2) * 0.08, base, tip);
  return bladeGeometry(pos, col);
}

function tuftTemplate(): Template {
  const pos: number[] = [];
  const col: number[] = [];
  const base = new THREE.Color("#4f9a38");
  const tip = new THREE.Color("#a9dc66");
  const g = new THREE.BufferGeometry();
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.4;
    const lean = 0.18;
    const h = 0.32 + (k % 3) * 0.08;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    const w = 0.05;
    pos.push(cx * 0.05 - cz * w, 0, cz * 0.05 + cx * w, cx * 0.05 + cz * w, 0, cz * 0.05 - cx * w, cx * lean, h, cz * lean);
    col.push(base.r, base.g, base.b, base.r, base.g, base.b, tip.r, tip.g, tip.b);
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
  return upNormals(g);
}

function reedTemplate(): Template {
  const parts: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 5; k++) {
    const a = k * 1.3;
    const h = 0.9 + (k % 3) * 0.25;
    parts.push(prepare(new THREE.ConeGeometry(0.035, h, 3, 1, true), "#6aa046", mat4(Math.cos(a) * 0.15, h / 2, Math.sin(a) * 0.15, 0, Math.cos(a) * 0.12, Math.sin(a) * 0.12)));
    if (k % 2 === 0) parts.push(prepare(new THREE.OctahedronGeometry(0.06, 0), "#7a4a2a", mat4(Math.cos(a) * 0.17, h * 0.85, Math.sin(a) * 0.17, 0, 0, 0, new THREE.Vector3(1, 2.2, 1))));
  }
  return upNormals(merge(parts), 0.5);
}

function cabbageTemplate(): Template {
  return shadeByNormal(softBlob(0.28, 0, 0.08, makeRng(5)), "#c2ea86", "#6fbf4a", "#3f8a35", mat4(0, 0.22, 0, 0, 0, 0, new THREE.Vector3(1, 0.8, 1)), true);
}

function carrotTemplate(): Template {
  const parts: THREE.BufferGeometry[] = [prepare(new THREE.ConeGeometry(0.07, 0.12, 4, 1, true), "#f08a2a", mat4(0, 0.04, 0, 0, Math.PI, 0))];
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2;
    parts.push(prepare(new THREE.ConeGeometry(0.06, 0.38, 3, 1, true), "#5fae45", mat4(Math.cos(a) * 0.06, 0.25, Math.sin(a) * 0.06, 0, Math.cos(a) * 0.35, -Math.sin(a) * 0.35)));
  }
  return upNormals(merge(parts), 0.5);
}

/** Bush with clusters of red berries on its upper side. */
function berryBushGeometry(): THREE.BufferGeometry {
  const rng = makeRng(62);
  const parts = [bushGeometry()];
  for (let i = 0; i < 7; i++) {
    const a = rng() * Math.PI * 2;
    const up = range(rng, 0.2, 0.7);
    parts.push(prepare(new THREE.OctahedronGeometry(0.06, 0), i % 3 ? "#d8342c" : "#b02840", mat4(Math.cos(a) * 0.55 * (1 - up * 0.5), 0.42 + up * 0.5, Math.sin(a) * 0.55 * (1 - up * 0.5))));
  }
  return merge(parts);
}

/** Three small mushrooms: tan caps and one red, on one-triangle stems. */
function mushroomTemplate(): Template {
  const parts: THREE.BufferGeometry[] = [];
  for (const [x, z, h, c] of [[0, 0, 0.12, "#c9905a"], [0.1, 0.06, 0.08, "#d9a46a"], [-0.07, 0.09, 0.1, "#c8402f"]] as [number, number, number, string][]) {
    parts.push(stem(x, z, h, 0.02, "#f1e6d0"));
    parts.push(prepare(new THREE.ConeGeometry(0.06 + h * 0.3, 0.05, 6, 1, true), c, mat4(x, h + 0.015, z)));
  }
  return upNormals(merge(parts), 0.6);
}

/** A scatter of six fallen leaves lying flat, one triangle each. */
function leavesTemplate(): Template {
  const rng = makeRng(63);
  const parts: THREE.BufferGeometry[] = [];
  const tones = ["#d98a2b", "#c4622a", "#e0b040", "#a86a2a"];
  for (let i = 0; i < 6; i++) parts.push(flatDisc(0.07, 3, tones[i % 4], mat4(range(rng, -0.5, 0.5), 0.012, range(rng, -0.5, 0.5), rng() * 6, 0, 0, new THREE.Vector3(1.6, 1, 0.8))));
  return upNormals(merge(parts));
}

function lotusTemplate(): Template {
  const pad = new THREE.CircleGeometry(0.55, 7, 0.4, Math.PI * 2 - 0.4);
  pad.rotateX(-Math.PI / 2);
  return prepare(pad, "#5aa846");
}

interface Item { m: THREE.Matrix4; c: THREE.Color }

/** Layer seen only by the sun's shadow camera; the gameplay camera keeps the default layer 0. */
export const SHADOW_PROXY_LAYER = 1;

/**
 * Trees cast their shadow through a 14-triangle stand-in drawn only in the shadow pass; the soft shadow radius rounds its outline.
 * The full canopy in the shadow pass cost more triangles than the whole visible gate view.
 */
function addShadowProxies(root: THREE.Object3D, mat: THREE.Material, items: Item[]): void {
  const geo = merge([
    prepare(new THREE.CylinderGeometry(0.25, 0.3, 2.6, 3, 1, true), "#000000", mat4(0, 1.3, 0)),
    prepare(new THREE.OctahedronGeometry(2.0, 0), "#000000", mat4(0, 3.4, 0, 0.4, 0, 0, new THREE.Vector3(1.1, 0.8, 1.1))),
  ]);
  // One map-wide mesh: 72 m proxy cells cost 8 more draw calls in the gate view to save 0.7k triangles.
  const im = new THREE.InstancedMesh(geo, mat, items.length);
  im.name = "tree_shadow_proxy";
  items.forEach((it, i) => im.setMatrixAt(i, it.m));
  im.computeBoundingSphere();
  im.castShadow = true;
  im.receiveShadow = false;
  im.layers.set(SHADOW_PROXY_LAYER);
  root.add(im);
}

/**
 * One InstancedMesh per map cell, so both the view and the shadow camera cull by cell.
 * With `far`, each cell is a LOD that swaps to the lighter geometry beyond `far.beyond` metres from the cell centre; one level draws at a time.
 */
function addInstanced(root: THREE.Object3D, name: string, geo: THREE.BufferGeometry, mat: THREE.Material, items: Item[], opts: { castShadow: boolean; receiveShadow?: boolean; far?: { geo: THREE.BufferGeometry; beyond: number } }): THREE.InstancedMesh[] {
  const groups = new Map<string, Item[]>();
  const p = new THREE.Vector3();
  for (const it of items) {
    p.setFromMatrixPosition(it.m);
    const key = `${Math.floor(p.x / CELL)},${Math.floor(p.z / CELL)}`;
    const list = groups.get(key) ?? [];
    list.push(it);
    groups.set(key, list);
  }
  const out: THREE.InstancedMesh[] = [];
  const make = (g: THREE.BufferGeometry, key: string, list: Item[]): THREE.InstancedMesh => {
    const im = new THREE.InstancedMesh(g, mat, list.length);
    im.name = `${name}|${key}`;
    list.forEach((it, i) => {
      im.setMatrixAt(i, it.m);
      im.setColorAt(i, it.c);
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.computeBoundingSphere();
    im.castShadow = opts.castShadow;
    im.receiveShadow = opts.receiveShadow ?? !opts.castShadow;
    return im;
  };
  for (const [key, list] of groups) {
    const im = make(geo, key, list);
    out.push(im);
    if (!opts.far) {
      root.add(im);
      continue;
    }
    const [i, j] = key.split(",").map(Number);
    const lod = new THREE.LOD();
    lod.name = im.name;
    lod.position.set((i + 0.5) * CELL, 0, (j + 0.5) * CELL);
    const lo = make(opts.far.geo, key, list);
    for (const m of [im, lo]) m.position.set(-lod.position.x, 0, -lod.position.z);
    lod.addLevel(im, 0);
    lod.addLevel(lo, opts.far.beyond);
    root.add(lod);
  }
  return out;
}

/** Double-sided toon material for blades and petals that keeps the up-facing normal on back faces, so no blade turns dark. */
function coverMaterial(): THREE.MeshToonMaterial {
  const m = toonMaterial(0xffffff, { side: THREE.DoubleSide, soft: true });
  m.vertexColors = true;
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal *= faceDirection;");
  };
  m.customProgramCacheKey = () => "env-cover";
  return m;
}

/** Distances that decide where scatter may go; collision is not involved, only readability of roads and gates. */
class Site {
  private readonly roads = roadLines();
  private readonly walls = map.walls.map((w) => [w.from, w.to] as [Vec2, Vec2]);
  private readonly points: Vec2[] = [
    ...map.gates.map((g) => g.pos),
    ...map.npcs.map((n) => n.pos),
    ...map.enemies.map((e) => e.anchor),
    ...map.resources.map((r) => r.pos),
  ];

  road(x: number, z: number): number { return polysDist(x, z, this.roads); }

  wall(x: number, z: number): number {
    let d = Infinity;
    for (const [a, b] of this.walls) d = Math.min(d, segDist(x, z, a, b));
    return d;
  }

  point(x: number, z: number): number {
    let d = Infinity;
    for (const p of this.points) d = Math.min(d, Math.hypot(x - p[0], z - p[1]));
    return d;
  }

  enemy(x: number, z: number): number {
    let d = Infinity;
    for (const e of map.enemies) d = Math.min(d, Math.hypot(x - e.anchor[0], z - e.anchor[1]));
    return d;
  }

  building(x: number, z: number, margin: number): boolean {
    return map.buildings.some((b) => Math.abs(x - b.center[0]) < b.size[0] / 2 + margin && Math.abs(z - b.center[1]) < b.size[1] / 2 + margin);
  }

  field(x: number, z: number, margin: number): boolean {
    return map.fields.some((f) => x > f.minX - margin && x < f.maxX + margin && z > f.minZ - margin && z < f.maxZ + margin);
  }

  town(x: number, z: number): boolean { return z < 2 && x > 46 && x < 114; }

  camp(x: number, z: number, margin: number): boolean {
    const c = map.landmarks.goblin_camp;
    return Math.hypot(x - c.center[0], z - c.center[1]) < c.radius + margin;
  }

  /** Trees: the strict rule from the brief, plus the shared keep-out for the trunk. */
  solidOk(x: number, z: number, clearance: number): boolean {
    const hill = map.landmarks.lookout_hill;
    return (
      this.road(x, z) > 6 + clearance &&
      this.wall(x, z) > 3 + clearance &&
      this.point(x, z) > 3 + clearance &&
      this.enemy(x, z) > 14 &&
      waterDist(x, z) > 1.2 + clearance &&
      !this.building(x, z, 2 + clearance) &&
      !this.field(x, z, 2 + clearance) &&
      !this.town(x, z) &&
      !this.camp(x, z, 1) &&
      Math.hypot(x - hill.center[0], z - hill.center[1]) > hill.radius + clearance &&
      !inRect(x, z, HAY_FIELD, 2.2) &&
      solidOk(x, z, 0.5)
    );
  }

  /** Boulders and bushes of footprint radius r: the shared keep-out, and clear of walls, water, buildings and fields. */
  lowSolidOk(x: number, z: number, r: number): boolean {
    return (
      solidOk(x, z, r) &&
      this.wall(x, z) > STONE_WALL_HALF + WALL_FENCE_OFFSET + r + 0.1 &&
      this.point(x, z) > 2 + r &&
      waterDist(x, z) > r + 0.3 &&
      !this.building(x, z, r + 0.8) &&
      !this.field(x, z, r + 1.3) &&
      !this.town(x, z) &&
      !this.camp(x, z, r) &&
      !inRect(x, z, HAY_FIELD, r + 1.8)
    );
  }

  /** Flowers and tufts: anywhere off the road and out of water. */
  softOk(x: number, z: number): boolean {
    return this.road(x, z) > ROAD_WIDTH / 2 + 0.3 && waterDist(x, z) > 0.4 && !this.building(x, z, 0.3) && !this.field(x, z, 0.2) && !this.town(x, z);
  }
}

const STONE_WALL_HALF = 0.4;

function inRect(x: number, z: number, r: { minX: number; maxX: number; minZ: number; maxZ: number }, m: number): boolean {
  return x > r.minX - m && x < r.maxX + m && z > r.minZ - m && z < r.maxZ + m;
}

function sample(n: number, tries: number, area: () => Vec2, ok: (x: number, z: number) => boolean): Vec2[] {
  const out: Vec2[] = [];
  for (let t = 0; t < tries && out.length < n; t++) {
    const [x, z] = area();
    if (ok(x, z)) out.push([x, z]);
  }
  return out;
}

/** Picks a point beside a polyline: uniform along its length, then `minOff..maxOff` metres out to a random side. */
function besideLines(rng: Rng, lines: Vec2[][], minOff: number, maxOff: number): () => Vec2 {
  const segs: { a: Vec2; b: Vec2; len: number }[] = [];
  let total = 0;
  for (const l of lines) {
    for (let i = 0; i < l.length - 1; i++) {
      const len = Math.hypot(l[i + 1][0] - l[i][0], l[i + 1][1] - l[i][1]);
      if (len > 0) segs.push({ a: l[i], b: l[i + 1], len });
      total += len;
    }
  }
  return () => {
    let t = rng() * total;
    let s = segs[0];
    for (s of segs) {
      if (t <= s.len) break;
      t -= s.len;
    }
    const u = t / s.len;
    const nx = -(s.b[1] - s.a[1]) / s.len;
    const nz = (s.b[0] - s.a[0]) / s.len;
    const off = (rng() < 0.5 ? -1 : 1) * range(rng, minOff, maxOff);
    return [s.a[0] + (s.b[0] - s.a[0]) * u + nx * off, s.a[1] + (s.b[1] - s.a[1]) * u + nz * off];
  };
}

const tint = (rng: Rng, spread: number): THREE.Color => {
  const v = 1 + range(rng, -spread, spread);
  return new THREE.Color(v, v, v * range(rng, 0.96, 1.02));
};

/** The D01 delivery route and its return leg: where the courier spends the first minutes, so dressing is densest here. */
const ROUTE = [map.paths.PATH_D01, map.paths.RETURN_D01].map((p) => smoothLine(p, 1));

export interface Solid { kind: "boulder" | "bush"; x: number; z: number; r: number; m: THREE.Matrix4 }

/** Boulders and bushes, each through the shared keep-out with its footprint radius `r`; exported so a check can measure them against the map data. */
export function placeSolids(): Solid[] {
  const rng = makeRng(4242);
  const site = new Site();
  const { minX, maxX, minZ, maxZ } = map.bounds;
  const inMap = (): Vec2 => [range(rng, minX + 1, maxX - 1), range(rng, minZ + 1, maxZ - 1)];
  const nearRoute = besideLines(rng, ROUTE, 4, 12);
  const out: Solid[] = [];
  const add = (kind: Solid["kind"], x: number, z: number, r: number, m: THREE.Matrix4): boolean => {
    if (!site.lowSolidOk(x, z, r)) return false;
    out.push({ kind, x, z, r, m });
    return true;
  };
  const bush = (x: number, z: number, s: number): boolean =>
    add("bush", x, z, BUSH_RADIUS * s, mat4(x, 0, z, rng() * 6, 0, 0, new THREE.Vector3(s, s * range(rng, 0.85, 1.1), s)));
  const boulder = (x: number, z: number, s: number, stretch: number): boolean =>
    add("boulder", x, z, BOULDER_RADIUS * s * stretch, mat4(x, -0.08 * s, z, rng() * 6, range(rng, -0.12, 0.12), range(rng, -0.08, 0.08), new THREE.Vector3(s * stretch, s * range(rng, 0.8, 1.05), s)));
  const cluster = (cx: number, cz: number, s: number): number => {
    if (!boulder(cx, cz, s, range(rng, 1, 1.3))) return 0;
    let n = 1;
    const extra = Math.floor(range(rng, 0, 3));
    for (let k = 0; k < extra; k++) {
      const a = rng() * Math.PI * 2;
      const d = s * range(rng, 1.1, 1.6);
      if (boulder(cx + Math.cos(a) * d, cz + Math.sin(a) * d, s * range(rng, 0.35, 0.55), 1)) n++;
    }
    return n;
  };
  let bushes = 0;
  for (let t = 0; t < 4000 && bushes < 34; t++) if (bush(...nearRoute(), range(rng, 0.8, 1.3))) bushes++;
  for (let t = 0; t < 8000 && bushes < 100; t++) if (bush(...inMap(), range(rng, 0.7, 1.3))) bushes++;
  let boulders = 0;
  for (let t = 0; t < 4000 && boulders < 44; t++) boulders += cluster(...nearRoute(), range(rng, 0.75, 1.35));
  for (let t = 0; t < 6000 && boulders < 90; t++) boulders += cluster(...inMap(), range(rng, 0.5, 1.2));
  return out;
}

export function buildScatter(root: THREE.Object3D, mats: Materials, props: Batch): void {
  const rng = makeRng(1337);
  const site = new Site();
  const { minX, maxX, minZ, maxZ } = map.bounds;
  const inMap = (): Vec2 => [range(rng, minX + 1, maxX - 1), range(rng, minZ + 1, maxZ - 1)];
  const apron = (): Vec2 => {
    const side = Math.floor(rng() * 4);
    const t = rng();
    const d = range(rng, 3, 34);
    if (side === 0) return [minX - d, minZ - 34 + t * (maxZ - minZ + 68)];
    if (side === 1) return [maxX + d, minZ - 34 + t * (maxZ - minZ + 68)];
    if (side === 2) return [minX + t * (maxX - minX), maxZ + d];
    return [minX + t * (maxX - minX), minZ - d];
  };
  const mat = mats.plain;
  const foliage = toonMaterial(0xffffff, { soft: true });
  foliage.vertexColors = true;
  const cover = new CellMerge(COVER_CELL);
  const fine = new CellMerge(COVER_CELL);
  const put = (tpl: Template, items: Item[]): void => {
    for (const it of items) cover.add(tpl, it.m, it.c);
  };
  const putSmall = (tpl: Template, items: Item[]): void => {
    for (const it of items) fine.add(tpl, it.m, it.c);
  };

  const treeSpots = [
    ...sample(110, 9000, inMap, (x, z) => site.solidOk(x, z, 0)),
    ...sample(60, 4000, apron, (x, z) => !site.town(x, z) && !(z < 0 && x > 40 && x < 120) && waterDist(x, z) > 2),
  ];
  const big: Item[] = [];
  const small: Item[] = [];
  for (const [x, z] of treeSpots) {
    const s = range(rng, 0.8, 1.25);
    const item = { m: mat4(x, 0, z, rng() * Math.PI * 2, 0, 0, new THREE.Vector3(s, s * range(rng, 0.9, 1.1), s)), c: tint(rng, 0.08) };
    (rng() < 0.55 ? big : small).push(item);
  }
  addInstanced(root, "tree_big", treeGeometry(5, true), foliage, big, { castShadow: false, receiveShadow: false, far: { geo: treeGeometry(5, true, true), beyond: TREE_FAR } });
  addInstanced(root, "tree_small", treeGeometry(9, false), foliage, small, { castShadow: false, receiveShadow: false, far: { geo: treeGeometry(9, false, true), beyond: TREE_FAR } });

  const island = map.landmarks.willow_island;
  const willows = sample(7, 3000, () => [range(rng, island.minX, island.maxX), range(rng, island.minZ, island.maxZ)], (x, z) => waterDist(x, z) > 1.3 && site.road(x, z) > 6 && site.point(x, z) > 3 && solidOk(x, z, 0.5));
  const willowItems = willows.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6, 0, 0, range(rng, 0.85, 1.1)), c: tint(rng, 0.05) }));
  addInstanced(root, "willow", willowGeometry(), foliage, willowItems, { castShadow: false, receiveShadow: false });
  addShadowProxies(root, mat, [...big, ...small, ...willowItems]);

  const solids = placeSolids();
  const bushTpl = bushGeometry();
  const boulderTpl = boulderGeometry();
  const berryTpl = berryBushGeometry();
  for (const s of solids) {
    if (s.kind === "bush") cover.add(rng() < 0.35 ? berryTpl : bushTpl, s.m, tint(rng, 0.08));
    else props.add("plain", boulderTpl, "#ffffff", s.m, true);
  }
  const boulderSpots = solids.filter((s) => s.kind === "boulder").map((s) => [s.x, s.z] as Vec2);
  const bushSpots = solids.filter((s) => s.kind === "bush").map((s) => [s.x, s.z] as Vec2);

  const reeds: Item[] = [];
  const bankRocks: Item[] = [];
  for (const line of streamLines()) {
    for (let i = 0; i < line.length; i += 2) {
      const a = line[Math.max(0, i - 1)];
      const b = line[Math.min(line.length - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / l;
      const nz = (b[0] - a[0]) / l;
      const side = rng() < 0.5 ? -1 : 1;
      const off = STREAM_CUT_WIDTH / 2 + range(rng, -0.1, 0.5);
      const x = line[i][0] + nx * side * off;
      const z = line[i][1] + nz * side * off;
      if (x < minX - 20 || x > maxX + 20 || z < minZ - 20 || z > maxZ + 20) continue;
      if (waterDist(x, z) < -0.3) continue;
      if (rng() < 0.35 && site.road(x, z) > 6) {
        const s = range(rng, 0.3, 0.6);
        bankRocks.push({ m: mat4(x, -0.1, z, rng() * 6, 0, 0, new THREE.Vector3(s * 1.2, s, s)), c: tint(rng, 0.06) });
      } else if (rng() < 0.6 && site.road(x, z) > 3.5) {
        reeds.push({ m: mat4(x, -0.05, z, rng() * 6, 0, 0, range(rng, 0.8, 1.2)), c: tint(rng, 0.08) });
      }
    }
  }
  put(boulderTpl, bankRocks);
  put(reedTemplate(), reeds);

  const hay = sample(22, 5000, () => [range(rng, 104, maxX - 2), range(rng, minZ + 2, maxZ - 2)], (x, z) => site.solidOk(x, z, 0.5));
  const baleTpl = hayBaleGeometry();
  for (const [x, z] of hay) props.add("plain", baleTpl, "#ffffff", mat4(x, 0, z, rng() * 6));
  const stacks: Item[] = [];
  for (let x = HAY_FIELD.minX + 4; x < HAY_FIELD.maxX - 2; x += 7) {
    for (let z = HAY_FIELD.minZ + 4; z < HAY_FIELD.maxZ - 2; z += 7) {
      const px = x + range(rng, -1.5, 1.5);
      const pz = z + range(rng, -1.5, 1.5);
      if (site.road(px, pz) > 6 && rng() < 0.7) stacks.push({ m: mat4(px, 0, pz, rng() * 6, 0, 0, range(rng, 0.85, 1.15)), c: tint(rng, 0.05) });
    }
  }
  const stackTpl = haystackGeometry();
  for (const s of stacks) props.add("plain", stackTpl, "#ffffff", s.m);

  const clustered = (n: number, spread: number, perCluster: number): Vec2[] => {
    const out: Vec2[] = [];
    for (let t = 0; t < n * 20 && out.length < n; t++) {
      const [cx, cz] = inMap();
      if (!site.softOk(cx, cz)) continue;
      for (let k = 0; k < perCluster && out.length < n; k++) {
        const x = cx + range(rng, -spread, spread);
        const z = cz + range(rng, -spread, spread);
        if (site.softOk(x, z)) out.push([x, z]);
      }
    }
    return out;
  };
  const allRoads = roadLines();
  const roadside = (n: number, minOff: number, maxOff: number, perCluster: number, spread: number): Vec2[] => {
    const at = besideLines(rng, allRoads, ROAD_WIDTH / 2 + minOff, ROAD_WIDTH / 2 + maxOff);
    const out: Vec2[] = [];
    for (let t = 0; t < n * 10 && out.length < n; t++) {
      const [cx, cz] = at();
      for (let k = 0; k < perCluster; k++) {
        const x = cx + range(rng, -spread, spread);
        const z = cz + range(rng, -spread, spread);
        if (site.softOk(x, z)) out.push([x, z]);
      }
    }
    return out;
  };
  const routeSide = (n: number, minOff: number, maxOff: number, perCluster: number, spread: number): Vec2[] => {
    const at = besideLines(rng, ROUTE, ROAD_WIDTH / 2 + minOff, ROAD_WIDTH / 2 + maxOff);
    const out: Vec2[] = [];
    for (let t = 0; t < n * 10 && out.length < n; t++) {
      const [cx, cz] = at();
      for (let k = 0; k < perCluster; k++) {
        const x = cx + range(rng, -spread, spread);
        const z = cz + range(rng, -spread, spread);
        if (site.softOk(x, z)) out.push([x, z]);
      }
    }
    return out;
  };
  const around = (spots: Vec2[], per: number, r0: number, r1: number): Vec2[] => {
    const out: Vec2[] = [];
    for (const [cx, cz] of spots) {
      for (let k = 0; k < per; k++) {
        const a = rng() * Math.PI * 2;
        const d = range(rng, r0, r1);
        const x = cx + Math.cos(a) * d;
        const z = cz + Math.sin(a) * d;
        if (site.softOk(x, z)) out.push([x, z]);
      }
    }
    return out;
  };
  const scaled = (spots: Vec2[], s0: number, s1: number, spread: number): Item[] =>
    spots.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6, 0, 0, range(rng, s0, s1)), c: tint(rng, spread) }));

  const daisies = [...roadside(180, 0.6, 2.4, 2, 0.8), ...routeSide(160, 2.5, 9, 2, 1.2), ...clustered(220, 1.6, 5)];
  putSmall(daisyTemplate(), scaled(daisies, 0.85, 1.35, 0.04));
  const spikes = [...routeSide(80, 1.5, 8, 2, 0.6), ...around(boulderSpots, 1, 1.2, 2.2), ...clustered(100, 1.2, 3)];
  putSmall(yellowSpikeTemplate(), scaled(spikes, 0.8, 1.3, 0.05));
  const clumps = [...routeSide(260, 0.4, 7, 2, 0.7), ...around(boulderSpots, 2, 0.9, 1.9), ...around(bushSpots, 1, 0.8, 1.4), ...clustered(200, 2, 4)];
  putSmall(bladeClumpTemplate(), scaled(clumps, 0.8, 1.6, 0.1));

  const edgeTufts: Vec2[] = [];
  for (const r of allRoads) {
    for (let i = 0; i < r.length; i++) {
      for (const side of [-1, 1]) {
        if (rng() < 0.5) continue;
        const a = r[Math.max(0, i - 1)];
        const b = r[Math.min(r.length - 1, i + 1)];
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const off = ROAD_WIDTH / 2 + range(rng, 0.35, 1.6);
        const x = r[i][0] - ((b[1] - a[1]) / l) * side * off;
        const z = r[i][1] + ((b[0] - a[0]) / l) * side * off;
        if (site.softOk(x, z)) edgeTufts.push([x, z]);
      }
    }
  }
  const tufts = [...edgeTufts.slice(0, 900), ...clustered(1800 - Math.min(900, edgeTufts.length), 2.5, 5)];
  putSmall(tuftTemplate(), scaled(tufts, 0.8, 1.6, 0.12));

  const pebbles: Item[] = [];
  for (const r of allRoads) {
    for (let i = 0; i < r.length; i += 1) {
      if (rng() < 0.6) continue;
      const a = r[Math.max(0, i - 1)];
      const b = r[Math.min(r.length - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const side = rng() < 0.5 ? -1 : 1;
      const off = ROAD_WIDTH / 2 + range(rng, -0.6, 0.3);
      const x = r[i][0] - ((b[1] - a[1]) / l) * side * off;
      const z = r[i][1] + ((b[0] - a[0]) / l) * side * off;
      if (waterDist(x, z) < 0.5) continue;
      const s = range(rng, 0.06, 0.15);
      pebbles.push({ m: mat4(x, s * 0.2, z, rng() * 6, 0, 0, new THREE.Vector3(s * 1.3, s * 0.7, s)), c: tint(rng, 0.12) });
    }
  }
  const pebbleTpl = prepare(new THREE.OctahedronGeometry(1, 0), "#a9a194");
  putSmall(pebbleTpl, pebbles);

  const shrooms: Item[] = [];
  const leaves: Item[] = [];
  for (const [x, z] of treeSpots) {
    for (let k = 0; k < 2; k++) {
      const a = rng() * Math.PI * 2;
      const d = range(rng, 0.9, 2.2);
      const px = x + Math.cos(a) * d;
      const pz = z + Math.sin(a) * d;
      if (!site.softOk(px, pz)) continue;
      (k === 0 && rng() < 0.4 ? shrooms : leaves).push({ m: mat4(px, 0, pz, rng() * 6, 0, 0, range(rng, 0.8, 1.3)), c: tint(rng, 0.06) });
    }
  }
  putSmall(mushroomTemplate(), shrooms);
  putSmall(leavesTemplate(), leaves);

  const lilies: Item[] = [];
  const bankStones: Item[] = [];
  const topHalf = STREAM_CUT_WIDTH / 2 + 0.08;
  const slope = 0.52 / 0.53;
  for (const line of streamLines()) {
    for (let i = 1; i < line.length - 1; i++) {
      const a = line[i - 1];
      const b = line[i + 1];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / l;
      const nz = (b[0] - a[0]) / l;
      for (const side of [-1, 1]) {
        if (rng() < 0.35) {
          const o = range(rng, STREAM_CUT_WIDTH / 2 - 0.35, topHalf);
          const x = line[i][0] + nx * side * o;
          const z = line[i][1] + nz * side * o;
          if (waterDist(x, z) > -0.05 || waterDist(x, z) < -0.5 || site.road(x, z) < ROAD_WIDTH / 2) continue;
          const sz = range(rng, 0.07, 0.16);
          bankStones.push({ m: mat4(x, Math.max(WATER_Y, 0.02 - (topHalf - o) * slope) + sz * 0.2, z, rng() * 6, 0, 0, new THREE.Vector3(sz * 1.3, sz * 0.7, sz)), c: tint(rng, 0.12) });
        }
        if (rng() < 0.08) {
          const o = range(rng, STREAM_CUT_WIDTH / 2 - 1.0, STREAM_CUT_WIDTH / 2 - 0.55);
          const x = line[i][0] + nx * side * o;
          const z = line[i][1] + nz * side * o;
          if (site.road(x, z) < ROAD_WIDTH / 2 + 1 || map.bridges.some((br) => segDist(x, z, br.from, br.to) < 3)) continue;
          lilies.push({ m: mat4(x, WATER_Y + 0.02, z, rng() * 6, 0, 0, range(rng, 0.5, 0.8)), c: tint(rng, 0.08) });
        }
      }
    }
  }
  putSmall(pebbleTpl, bankStones);
  put(lotusTemplate(), lilies);
  put(prepare(new THREE.OctahedronGeometry(0.16, 0), "#ffffff", mat4(0.08, 0.08, 0, 0, 0, 0, new THREE.Vector3(1, 0.6, 1))), lilies.filter(() => rng() < 0.4));

  const crops: Item[] = [];
  const carrots: Item[] = [];
  for (const f of map.fields) {
    for (let z = f.minZ + 0.6; z < f.maxZ - 0.3; z += 1.2) {
      for (let x = f.minX + 0.7; x < f.maxX - 0.5; x += 0.95) {
        if (rng() < 0.12) continue;
        // PATH_D02 runs through FIELD_NORTH_A in the map data; no crop is planted on the painted road.
        if (site.road(x, z) < ROAD_WIDTH / 2 + 0.4) continue;
        const it = { m: mat4(x + range(rng, -0.1, 0.1), 0, z + range(rng, -0.08, 0.08), rng() * 6, 0, 0, range(rng, 0.8, 1.15)), c: tint(rng, 0.08) };
        (f.crop === "carrot" ? carrots : crops).push(it);
      }
    }
  }
  put(cabbageTemplate(), crops);
  put(carrotTemplate(), carrots);

  const pond = pondShape();
  const pads = sample(34, 2000, () => [range(rng, pond.minX + 1.5, pond.maxX - 1.5), range(rng, pond.minZ + 1.5, pond.maxZ - 1.5)], () => true);
  put(lotusTemplate(), pads.map(([x, z]) => ({ m: mat4(x, WATER_Y + 0.03, z, rng() * 6, 0, 0, range(rng, 0.7, 1.3)), c: tint(rng, 0.1) })));
  const blooms = pads.filter(() => rng() < 0.35);
  put(prepare(new THREE.OctahedronGeometry(0.2, 0), "#f4a6c0", mat4(0, 0.1, 0)), blooms.map(([x, z]) => ({ m: mat4(x + 0.1, WATER_Y + 0.05, z, rng() * 6, 0, 0, new THREE.Vector3(1, 0.6, 1)), c: new THREE.Color(1, 1, 1) })));

  const coverMat = coverMaterial();
  cover.build(root, coverMat, "cover");
  fine.build(root, coverMat, "fine_cover", SMALL_COVER_HIDE);
}
