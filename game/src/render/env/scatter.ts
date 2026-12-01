import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Materials } from "./batch";
import { map, type Vec2 } from "./mapData";
import { roadLines, ROAD_WIDTH } from "./ground";
import { pondShape, streamLines, STREAM_CUT_WIDTH, waterDist, WATER_Y } from "./water";
import { HAY_FIELD } from "./layout";
import { makeRng, mat4, polysDist, prepare, range, segDist, type Rng } from "./util";

const CELL = 36;

/** Paints each vertex by how much its face looks up, giving lit tops and darker undersides without a texture. */
function shadeByNormal(geo: THREE.BufferGeometry, top: string, side: string, bottom: string, m?: THREE.Matrix4): THREE.BufferGeometry {
  const g = prepare(geo, "#ffffff", m);
  g.computeVertexNormals();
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

function treeGeometry(seed: number, big: boolean): THREE.BufferGeometry {
  const rng = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  const trunkH = big ? 2.4 : 1.8;
  parts.push(prepare(new THREE.CylinderGeometry(0.22, 0.38, trunkH, 6), "#8a5a34", mat4(0, trunkH / 2, 0)));
  parts.push(prepare(new THREE.CylinderGeometry(0.1, 0.16, 1.4, 5), "#7a4e2c", mat4(0.35, trunkH - 0.1, 0, 0, 0, -0.7)));
  parts.push(prepare(new THREE.CylinderGeometry(0.1, 0.15, 1.3, 5), "#7a4e2c", mat4(-0.3, trunkH - 0.15, 0.1, 0, 0.2, 0.75)));
  const blobs: [number, number, number, number][] = big
    ? [[0, 3.7, 0, 1.6], [1.15, 3.15, 0.35, 1.2], [-1.1, 3.2, -0.3, 1.25], [0.1, 3.1, -1.0, 1.1]]
    : [[0, 2.9, 0, 1.3], [0.85, 2.55, 0.3, 0.95], [-0.75, 2.6, -0.3, 1.0]];
  for (const [x, y, z, r] of blobs) {
    const s = r * range(rng, 0.92, 1.08);
    parts.push(shadeByNormal(new THREE.IcosahedronGeometry(s, 1), "#a8dc5c", "#6fb33f", "#3f7f30", mat4(x, y, z, rng() * 6, 0, 0, new THREE.Vector3(1, 0.88, 1))));
  }
  return merge(parts);
}

function willowGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [prepare(new THREE.CylinderGeometry(0.25, 0.4, 2.8, 6), "#7a5a3a", mat4(0, 1.4, 0))];
  parts.push(shadeByNormal(new THREE.IcosahedronGeometry(1.7, 1), "#b5d870", "#86b94e", "#5d8d3a", mat4(0, 3.4, 0, 0, 0, 0, new THREE.Vector3(1.1, 0.7, 1.1))));
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2;
    parts.push(shadeByNormal(new THREE.ConeGeometry(0.75, 2.6, 6), "#a5cf62", "#7fb34a", "#5d8d3a", mat4(Math.cos(a) * 1.35, 2.3, Math.sin(a) * 1.35, a, Math.PI, 0)));
  }
  return merge(parts);
}

function bushGeometry(): THREE.BufferGeometry {
  return merge([
    shadeByNormal(new THREE.IcosahedronGeometry(0.6, 0), "#9dd65a", "#5fa83c", "#3d7a2e", mat4(0, 0.45, 0, 0, 0, 0, new THREE.Vector3(1, 0.85, 1))),
    shadeByNormal(new THREE.IcosahedronGeometry(0.45, 0), "#9dd65a", "#5fa83c", "#3d7a2e", mat4(0.55, 0.32, 0.1)),
    shadeByNormal(new THREE.IcosahedronGeometry(0.42, 0), "#9dd65a", "#5fa83c", "#3d7a2e", mat4(-0.5, 0.3, -0.1)),
  ]);
}

function rockGeometry(): THREE.BufferGeometry {
  const g = new THREE.DodecahedronGeometry(1, 0);
  return shadeByNormal(g, "#a8c04a", "#b8b1a4", "#8f887c", mat4(0, 0.35, 0, 0, 0, 0, new THREE.Vector3(1, 0.7, 0.9)));
}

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

function flowerGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const petals = new THREE.CircleGeometry(0.14, 5);
  petals.rotateX(-Math.PI / 2);
  parts.push(prepare(petals, "#ffffff", mat4(0, 0.2, 0, 0, 0.25, 0)));
  const c = new THREE.CircleGeometry(0.05, 3);
  c.rotateX(-Math.PI / 2);
  parts.push(prepare(c, "#f2c230", mat4(0, 0.215, 0, 0, 0.25, 0)));
  return merge(parts);
}

function spikeFlowerGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (const [x, z, h] of [[0, 0, 0.75], [0.16, 0.08, 0.6], [-0.12, 0.1, 0.55]] as [number, number, number][]) {
    parts.push(prepare(new THREE.ConeGeometry(0.02, h * 0.6, 3, 1, true), "#5a9a3a", mat4(x, h * 0.3, z)));
    parts.push(prepare(new THREE.ConeGeometry(0.07, h * 0.45, 4, 1, true), "#f5cc2a", mat4(x, h * 0.78, z)));
  }
  parts.push(prepare(new THREE.ConeGeometry(0.1, 0.3, 3, 1, true), "#5fae45", mat4(0, 0.12, 0, 0, 0.4, 0)));
  return merge(parts);
}

function tuftGeometry(): THREE.BufferGeometry {
  const pos: number[] = [];
  const col: number[] = [];
  const base = new THREE.Color("#4f9a38");
  const tip = new THREE.Color("#a9dc66");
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
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  return g;
}

function reedGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 5; k++) {
    const a = k * 1.3;
    const h = 0.9 + (k % 3) * 0.25;
    parts.push(prepare(new THREE.ConeGeometry(0.035, h, 3, 1, true), "#6aa046", mat4(Math.cos(a) * 0.15, h / 2, Math.sin(a) * 0.15, 0, Math.cos(a) * 0.12, Math.sin(a) * 0.12)));
    if (k % 2 === 0) parts.push(prepare(new THREE.OctahedronGeometry(0.06, 0), "#7a4a2a", mat4(Math.cos(a) * 0.17, h * 0.85, Math.sin(a) * 0.17, 0, 0, 0, new THREE.Vector3(1, 2.2, 1))));
  }
  return merge(parts);
}

function cabbageGeometry(): THREE.BufferGeometry {
  return merge([
    shadeByNormal(new THREE.IcosahedronGeometry(0.28, 0), "#b5e27a", "#6fbf4a", "#3f8a35", mat4(0, 0.22, 0, 0, 0, 0, new THREE.Vector3(1, 0.8, 1))),
  ]);
}

function carrotGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [prepare(new THREE.ConeGeometry(0.07, 0.12, 4, 1, true), "#f08a2a", mat4(0, 0.04, 0, 0, Math.PI, 0))];
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2;
    parts.push(prepare(new THREE.ConeGeometry(0.06, 0.38, 3, 1, true), "#5fae45", mat4(Math.cos(a) * 0.06, 0.25, Math.sin(a) * 0.06, 0, Math.cos(a) * 0.35, -Math.sin(a) * 0.35)));
  }
  return merge(parts);
}

function lotusGeometry(): THREE.BufferGeometry {
  const pad = new THREE.CircleGeometry(0.55, 7, 0.4, Math.PI * 2 - 0.4);
  pad.rotateX(-Math.PI / 2);
  return merge([prepare(pad, "#5aa846", mat4(0, 0, 0))]);
}

interface Item { m: THREE.Matrix4; c: THREE.Color }

/** Layer seen only by the sun's shadow camera; the gameplay camera keeps the default layer 0. */
export const SHADOW_PROXY_LAYER = 1;

/**
 * Trees cast their shadow through a 32-triangle stand-in drawn only in the shadow pass.
 * The full canopy in the shadow pass cost more triangles than the whole visible gate view.
 */
function addShadowProxies(root: THREE.Object3D, mat: THREE.Material, items: Item[]): void {
  const geo = merge([
    prepare(new THREE.BoxGeometry(0.5, 2.6, 0.5), "#000000", mat4(0, 1.3, 0)),
    prepare(new THREE.IcosahedronGeometry(1.9, 0), "#000000", mat4(0, 3.4, 0, 0, 0, 0, new THREE.Vector3(1.1, 0.85, 1.1))),
  ]);
  const im = new THREE.InstancedMesh(geo, mat, items.length);
  im.name = "tree_shadow_proxy";
  items.forEach((it, i) => im.setMatrixAt(i, it.m));
  im.computeBoundingSphere();
  im.castShadow = true;
  im.receiveShadow = false;
  im.layers.set(SHADOW_PROXY_LAYER);
  root.add(im);
}

function addInstanced(root: THREE.Object3D, name: string, geo: THREE.BufferGeometry, mat: THREE.Material, items: Item[], opts: { chunk: boolean; castShadow: boolean; receiveShadow?: boolean }): number {
  const groups = new Map<string, Item[]>();
  const p = new THREE.Vector3();
  for (const it of items) {
    p.setFromMatrixPosition(it.m);
    const key = opts.chunk ? `${Math.floor(p.x / CELL)},${Math.floor(p.z / CELL)}` : "all";
    const list = groups.get(key) ?? [];
    list.push(it);
    groups.set(key, list);
  }
  for (const [key, list] of groups) {
    const im = new THREE.InstancedMesh(geo, mat, list.length);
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
    root.add(im);
  }
  return items.length;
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

  /** Trees and big rocks: the strict rule from the brief. */
  solidOk(x: number, z: number, clearance: number): boolean {
    const hill = map.landmarks.lookout_hill;
    return (
      this.road(x, z) > 6 + clearance &&
      this.wall(x, z) > 3 + clearance &&
      this.point(x, z) > 3 + clearance &&
      this.enemy(x, z) > 14 &&
      waterDist(x, z) > 1.2 + clearance &&
      !this.building(x, z, 2 + clearance) &&
      !this.field(x, z, 1 + clearance) &&
      !this.town(x, z) &&
      !this.camp(x, z, 1) &&
      Math.hypot(x - hill.center[0], z - hill.center[1]) > hill.radius + clearance &&
      !inRect(x, z, HAY_FIELD, 1)
    );
  }

  /** Flowers and tufts: anywhere off the road and out of water. */
  softOk(x: number, z: number): boolean {
    return this.road(x, z) > ROAD_WIDTH / 2 + 0.3 && waterDist(x, z) > 0.4 && !this.building(x, z, 0.3) && !this.field(x, z, 0.2) && !this.town(x, z);
  }
}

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

const tint = (rng: Rng, spread: number): THREE.Color => {
  const v = 1 + range(rng, -spread, spread);
  return new THREE.Color(v, v, v * range(rng, 0.96, 1.02));
};

export function buildScatter(root: THREE.Object3D, mats: Materials): void {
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
  addInstanced(root, "tree_big", treeGeometry(5, true), mat, big, { chunk: true, castShadow: false, receiveShadow: false });
  addInstanced(root, "tree_small", treeGeometry(9, false), mat, small, { chunk: true, castShadow: false, receiveShadow: false });

  const island = map.landmarks.willow_island;
  const willows = sample(7, 3000, () => [range(rng, island.minX, island.maxX), range(rng, island.minZ, island.maxZ)], (x, z) => waterDist(x, z) > 1.3 && site.road(x, z) > 6 && site.point(x, z) > 3);
  const willowItems = willows.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6, 0, 0, range(rng, 0.85, 1.1)), c: tint(rng, 0.05) }));
  addInstanced(root, "willow", willowGeometry(), mat, willowItems, { chunk: false, castShadow: false, receiveShadow: false });
  addShadowProxies(root, mat, [...big, ...small, ...willowItems]);

  const bushes = sample(110, 8000, inMap, (x, z) => site.road(x, z) > 4 && site.enemy(x, z) > 14 && site.wall(x, z) > 1.2 && site.point(x, z) > 3 && waterDist(x, z) > 1 && !site.building(x, z, 1) && !site.field(x, z, 0.8) && !site.town(x, z));
  addInstanced(root, "bush", bushGeometry(), mat, bushes.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6, 0, 0, range(rng, 0.7, 1.3)), c: tint(rng, 0.1) })), { chunk: false, castShadow: false });

  const rocks: Item[] = [];
  for (const [x, z] of sample(70, 8000, inMap, (x, z) => site.solidOk(x, z, 0.5))) {
    const s = range(rng, 0.5, 1.4);
    rocks.push({ m: mat4(x, -0.05, z, rng() * 6, range(rng, -0.2, 0.2), 0, new THREE.Vector3(s * range(rng, 0.9, 1.4), s, s)), c: tint(rng, 0.08) });
  }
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
  const rockGeo = rockGeometry();
  addInstanced(root, "rock", rockGeo, mat, rocks, { chunk: false, castShadow: true });
  addInstanced(root, "bank_rock", rockGeo, mat, bankRocks, { chunk: false, castShadow: false });
  addInstanced(root, "reed", reedGeometry(), mat, reeds, { chunk: false, castShadow: false });

  const hay = sample(22, 5000, () => [range(rng, 104, maxX - 2), range(rng, minZ + 2, maxZ - 2)], (x, z) => site.solidOk(x, z, 0.5));
  addInstanced(root, "haybale", hayBaleGeometry(), mat, hay.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6), c: tint(rng, 0.06) })), { chunk: false, castShadow: true });
  const stacks: Item[] = [];
  for (let x = HAY_FIELD.minX + 4; x < HAY_FIELD.maxX - 2; x += 7) {
    for (let z = HAY_FIELD.minZ + 4; z < HAY_FIELD.maxZ - 2; z += 7) {
      const px = x + range(rng, -1.5, 1.5);
      const pz = z + range(rng, -1.5, 1.5);
      if (site.road(px, pz) > 6 && rng() < 0.7) stacks.push({ m: mat4(px, 0, pz, rng() * 6, 0, 0, range(rng, 0.85, 1.15)), c: tint(rng, 0.05) });
    }
  }
  addInstanced(root, "haystack", haystackGeometry(), mat, stacks, { chunk: false, castShadow: true });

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
  const roadside: Vec2[] = [];
  const allRoads = roadLines();
  for (let t = 0; t < 9000 && roadside.length < 900; t++) {
    const r = allRoads[Math.floor(rng() * allRoads.length)];
    const i = Math.floor(rng() * r.length);
    const a = r[Math.max(0, i - 1)];
    const b = r[Math.min(r.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const side = rng() < 0.5 ? -1 : 1;
    const off = ROAD_WIDTH / 2 + range(rng, 0.8, 2.6);
    const cx = r[i][0] - ((b[1] - a[1]) / l) * side * off;
    const cz = r[i][1] + ((b[0] - a[0]) / l) * side * off;
    for (let k = 0; k < 5; k++) {
      const x = cx + range(rng, -0.9, 0.9);
      const z = cz + range(rng, -0.9, 0.9);
      if (site.softOk(x, z)) roadside.push([x, z]);
    }
  }
  const flowers = [...roadside, ...clustered(1900 - roadside.length, 1.4, 8)];
  const petal = ["#ffffff", "#ffffff", "#ffffff", "#fff3a0", "#ffd0dc"];
  addInstanced(root, "flower", flowerGeometry(), mat, flowers.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6, 0, 0, range(rng, 0.8, 1.3)), c: new THREE.Color(petal[Math.floor(rng() * petal.length)]) })), { chunk: false, castShadow: false });
  const spikes = sample(260, 6000, inMap, (x, z) => site.softOk(x, z) && site.road(x, z) > 3.6);
  addInstanced(root, "spike_flower", spikeFlowerGeometry(), mat, spikes.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6, 0, 0, range(rng, 0.8, 1.3)), c: tint(rng, 0.05) })), { chunk: false, castShadow: false });
  const edgeTufts: Vec2[] = [];
  for (const r of roadLines()) {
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
  const tufts = [...edgeTufts.slice(0, 900), ...clustered(2000 - Math.min(900, edgeTufts.length), 2.5, 5)];
  addInstanced(root, "tuft", tuftGeometry(), mat, tufts.map(([x, z]) => ({ m: mat4(x, 0, z, rng() * 6, 0, 0, range(rng, 0.8, 1.6)), c: tint(rng, 0.12) })), { chunk: false, castShadow: false });

  const pebbles: Item[] = [];
  for (const r of roadLines()) {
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
  addInstanced(root, "pebble", prepare(new THREE.OctahedronGeometry(1, 0), "#a9a194"), mat, pebbles, { chunk: false, castShadow: false });

  const crops: Item[] = [];
  const carrots: Item[] = [];
  for (const f of map.fields) {
    for (let z = f.minZ + 0.6; z < f.maxZ - 0.3; z += 1.2) {
      for (let x = f.minX + 0.7; x < f.maxX - 0.5; x += 0.95) {
        if (rng() < 0.12) continue;
        const it = { m: mat4(x + range(rng, -0.1, 0.1), 0, z + range(rng, -0.08, 0.08), rng() * 6, 0, 0, range(rng, 0.8, 1.15)), c: tint(rng, 0.08) };
        (f.crop === "carrot" ? carrots : crops).push(it);
      }
    }
  }
  addInstanced(root, "cabbage", cabbageGeometry(), mat, crops, { chunk: false, castShadow: false });
  addInstanced(root, "carrot", carrotGeometry(), mat, carrots, { chunk: false, castShadow: false });

  const pond = pondShape();
  const pads = sample(34, 2000, () => [range(rng, pond.minX + 1.5, pond.maxX - 1.5), range(rng, pond.minZ + 1.5, pond.maxZ - 1.5)], () => true);
  addInstanced(root, "lotus", lotusGeometry(), mat, pads.map(([x, z]) => ({ m: mat4(x, WATER_Y + 0.03, z, rng() * 6, 0, 0, range(rng, 0.7, 1.3)), c: tint(rng, 0.1) })), { chunk: false, castShadow: false });
  const blooms = pads.filter(() => rng() < 0.35);
  addInstanced(root, "lotus_bloom", prepare(new THREE.OctahedronGeometry(0.2, 0), "#ffffff", mat4(0, 0.1, 0)), mat, blooms.map(([x, z]) => ({ m: mat4(x + 0.1, WATER_Y + 0.05, z, rng() * 6, 0, 0, new THREE.Vector3(1, 0.6, 1)), c: new THREE.Color("#f4a6c0") })), { chunk: false, castShadow: false });
}
