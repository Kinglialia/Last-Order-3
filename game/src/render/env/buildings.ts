import * as THREE from "three";
import { Batch, type Materials } from "./batch";
import { map, type BuildingData, type Vec2 } from "./mapData";
import { flagTexture } from "./textures";
import { toonMaterial } from "../toon";
import { house } from "./walls";
import { makeRng, mat4, polysDist, range, type Rng } from "./util";

const pick = <T,>(rng: Rng, arr: T[]): T => arr[Math.floor(rng() * arr.length)];
const ALL_PATHS = Object.values(map.paths);

/** Turns a building so its front (local +Z) faces the nearest path, in 90 degree steps. */
function faceToPath(c: Vec2): number {
  let best: Vec2 = [c[0], c[1] + 1];
  let bd = Infinity;
  for (const p of ALL_PATHS) {
    for (let i = 0; i < p.length - 1; i++) {
      for (let t = 0; t <= 1; t += 0.05) {
        const x = p[i][0] + (p[i + 1][0] - p[i][0]) * t;
        const z = p[i][1] + (p[i + 1][1] - p[i][1]) * t;
        const d = Math.hypot(x - c[0], z - c[1]);
        if (d < bd) { bd = d; best = [x, z]; }
      }
    }
  }
  const dx = best[0] - c[0];
  const dz = best[1] - c[1];
  if (Math.abs(dx) > Math.abs(dz)) return dx > 0 ? Math.PI / 2 : -Math.PI / 2;
  return dz > 0 ? 0 : Math.PI;
}

function footprint(b: BuildingData, rot: number): { w: number; d: number } {
  const quarter = Math.abs(Math.round(rot / (Math.PI / 2))) % 2 === 1;
  return quarter ? { w: b.size[1], d: b.size[0] } : { w: b.size[0], d: b.size[1] };
}

export interface SmokeSource { x: number; y: number; z: number }

export interface BuildingsHandle {
  sails: THREE.Group;
  smoke: SmokeSource[];
  fire: THREE.Mesh;
  flag: THREE.Mesh;
  resources: Map<string, THREE.Object3D>;
}

function barnDoors(hero: Batch, b: BuildingData, rot: number, d: number): void {
  const base = mat4(b.center[0], 0, b.center[1], rot);
  const put = (geo: THREE.BufferGeometry, c: string, m: THREE.Matrix4, key: "wood" | "plain" = "plain"): void =>
    hero.add(key, geo, c, base.clone().multiply(m));
  const z = d / 2 + 0.06;
  put(new THREE.BoxGeometry(2.6, 2.8, 0.1), "#9b4a33", mat4(0.6, 1.4, z), "wood");
  for (const s of [-1, 1]) {
    put(new THREE.BoxGeometry(0.14, 2.8, 0.06), "#f3ead8", mat4(0.6 + s * 1.3, 1.4, z + 0.06));
    put(new THREE.BoxGeometry(3.6, 0.14, 0.06), "#f3ead8", mat4(0.6, 1.4, z + 0.06, 0, 0, s * 0.82));
  }
  put(new THREE.BoxGeometry(2.74, 0.14, 0.06), "#f3ead8", mat4(0.6, 2.8, z + 0.06));
  put(new THREE.BoxGeometry(1.0, 0.9, 0.1), "#3a2a20", mat4(0.6, 4.2, z));
}

/**
 * Gabled mill as in the concept: stone ground floor, timber-framed upper floor, steep tiled roof, sails on the North gable.
 * The North gable faces the end of PATH_D03. Walls stay inside the 7 x 6 footprint; only the roof eaves overhang it, above head height.
 */
function windmill(hero: Batch, props: Batch, root: THREE.Object3D, mats: Materials, b: BuildingData, rng: Rng): THREE.Group {
  const bodyX = 4.6;
  const bodyZ = 4.0;
  const wallH = 5.2;
  const pitch = 1.2;
  const minX = b.center[0] - b.size[0] / 2;
  const maxX = b.center[0] + b.size[0] / 2;
  const tx = minX + bodyX / 2 + 0.15;
  const tz = b.center[1];
  // rot -PI/2 turns the house's gable ends (local X) to North and South, and its door (local +Z) to the West.
  house(hero, props, { x: tx, z: tz, w: bodyZ, d: bodyX, rot: -Math.PI / 2, wallH, wallKey: "plaster", chimney: false, roofColor: "#ffffff", baseH: 2.6, wallColor: "#fff4e2", pitch }, rng);
  const roofH = (bodyX / 2) * pitch;
  const put = (key: Parameters<Batch["add"]>[0], geo: THREE.BufferGeometry, c: string, m: THREE.Matrix4): void => hero.add(key, geo, c, m);
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) put("stone", new THREE.BoxGeometry(0.5, 2.7, 0.5), "#e6dccb", mat4(tx + sx * (bodyX / 2 - 0.05), 1.35, tz + sz * (bodyZ / 2 - 0.05)));
  }

  const annexX0 = tx + bodyX / 2 + 0.05;
  const annexW = maxX - 0.1 - annexX0;
  const ax = annexX0 + annexW / 2;
  put("wood", new THREE.BoxGeometry(annexW, 2.3, 3.4), "#f0dcc0", mat4(ax, 1.15, tz + 0.4));
  const lean = Math.atan2(0.7, annexW);
  put("roof", new THREE.BoxGeometry(Math.hypot(annexW, 0.7) + 0.4, 0.16, 3.9), "#ffffff", mat4(ax, 2.65, tz + 0.4, 0, 0, -lean));
  for (let i = 0; i < 2; i++) {
    props.add("wood", new THREE.CylinderGeometry(0.3, 0.3, 0.75, 8), pick(rng, ["#a06a3a", "#8f5e34"]), mat4(ax + range(rng, -0.5, 0.5), 0.38, b.center[1] - b.size[1] / 2 + 0.4 + i * 0.62));
  }

  const hub = new THREE.Vector3(tx, wallH + roofH * 0.6, tz - bodyZ / 2 - 0.65);
  put("wood", new THREE.BoxGeometry(0.34, 0.34, 0.8), "#7a4a2a", mat4(hub.x, hub.y, hub.z + 0.42));
  const sails = new THREE.Group();
  sails.name = "windmill_sails";
  sails.position.copy(hub);
  const sb = new Batch(Infinity);
  sb.add("wood", new THREE.CylinderGeometry(0.36, 0.36, 0.5, 8), "#7a4a2a", mat4(0, 0, 0, 0, Math.PI / 2));
  sb.add("plain", new THREE.CylinderGeometry(0.16, 0.22, 0.2, 8), "#5a3a22", mat4(0, 0, -0.32, 0, Math.PI / 2));
  // The farthest swept point is the outer lattice corner, SAIL_REACH out and armLen up; it stays 2.2 m above the ground.
  const SAIL_REACH = 1.9;
  const armLen = Math.sqrt((hub.y - 2.2) ** 2 - SAIL_REACH ** 2) - 0.05;
  const cloth = armLen - 1.1;
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.4;
    const arm = mat4(0, 0, -0.25, 0, 0, a);
    const add = (key: "wood" | "plain", geo: THREE.BufferGeometry, c: string, m: THREE.Matrix4): void =>
      sb.add(key, geo, c, arm.clone().multiply(m));
    add("wood", new THREE.BoxGeometry(0.18, armLen, 0.18), "#a8743f", mat4(0, armLen / 2, 0));
    add("plain", new THREE.BoxGeometry(1.7, cloth, 0.04), "#fbf0d4", mat4(0.95, 1.0 + cloth / 2, -0.07));
    for (const x of [0.1, 1.82]) add("wood", new THREE.BoxGeometry(0.08, cloth + 0.1, 0.09), "#8d5a32", mat4(x, 1.0 + cloth / 2, -0.11));
    for (let i = 0; i <= 4; i++) add("wood", new THREE.BoxGeometry(1.86, 0.07, 0.08), "#8d5a32", mat4(0.95, 1.0 + (i * cloth) / 4, -0.12));
  }
  sb.build(sails, mats, { castShadow: true, outline: 0.02 });
  root.add(sails);
  return sails;
}


function watchHut(hero: Batch, props: Batch, b: BuildingData, rot: number, rng: Rng): void {
  const { w, d } = footprint(b, rot);
  const base = mat4(b.center[0], 0, b.center[1], rot);
  const put = (key: "wood" | "plain", geo: THREE.BufferGeometry, c: string, m: THREE.Matrix4): void => hero.add(key, geo, c, base.clone().multiply(m));
  const deckY = 2.2;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put("wood", new THREE.CylinderGeometry(0.16, 0.2, deckY, 6), "#8a5a34", mat4(sx * (w / 2 - 0.3), deckY / 2, sz * (d / 2 - 0.3)));
  put("wood", new THREE.BoxGeometry(w, 0.2, d), "#b58250", mat4(0, deckY, 0));
  for (let i = 0; i < 6; i++) put("wood", new THREE.BoxGeometry(0.9, 0.08, 0.1), "#9a6a3c", mat4(0, 0.3 + i * 0.35, d / 2 + 0.35, 0, -0.25, 0));
  house(hero, props, { x: b.center[0], z: b.center[1], w: w - 1.4, d: d - 1.4, rot, wallH: 2.3, wallKey: "wood", chimney: false, roofColor: "#ffffff", baseH: 0.2, y: deckY + 0.1 }, rng);
}

function goblinCamp(props: Batch, root: THREE.Object3D, rng: Rng): { fire: THREE.Mesh; flag: THREE.Mesh; smoke: SmokeSource } {
  const camp = map.landmarks.goblin_camp;
  const [cx, cz] = camp.center;
  const fieldHit = (x: number, z: number): boolean =>
    map.fields.some((f) => x > f.minX - 0.8 && x < f.maxX + 0.8 && z > f.minZ - 0.8 && z < f.maxZ + 0.8);
  const ringR = camp.radius * 0.7;
  for (let a = 0; a < Math.PI * 2; a += 0.32) {
    if (Math.sin(a * 1.7) > 0.75) continue;
    const x = cx + Math.cos(a) * ringR + range(rng, -0.2, 0.2);
    const z = cz + Math.sin(a) * ringR + range(rng, -0.2, 0.2);
    if (fieldHit(x, z) || polysDist(x, z, ALL_PATHS) < 6) continue;
    const h = range(rng, 1.1, 1.8);
    const m = mat4(x, h / 2, z, rng() * 6, range(rng, -0.25, 0.25), range(rng, -0.25, 0.25));
    props.add("wood", new THREE.CylinderGeometry(0.09, 0.11, h, 5), pick(rng, ["#8a5a34", "#9b6a3e", "#7a4e2c"]), m);
    props.add("plain", new THREE.ConeGeometry(0.1, 0.3, 5), "#c9a070", m.clone().multiply(mat4(0, h / 2 + 0.15, 0)));
    if (rng() < 0.5) props.add("wood", new THREE.BoxGeometry(0.08, 0.08, 2.0), "#8a5a34", mat4(x, h * 0.6, z, -a, 0.1, 0).multiply(mat4(0, 0, 1.0)));
  }
  const tent = mat4(cx - 3, 0, cz - 2.5, 0.4);
  for (const s of [-1, 1]) {
    props.add("cloth", new THREE.BoxGeometry(3.4, 0.06, 2.6), "#ffffff", tent.clone().multiply(mat4(0, 1.1, s * 0.9, 0, s * 0.95, 0)));
  }
  props.add("wood", new THREE.CylinderGeometry(0.06, 0.06, 3.8, 5), "#7a4e2c", tent.clone().multiply(mat4(0, 2.2, 0, 0, 0, Math.PI / 2)));
  for (const x of [-1.7, 1.7]) props.add("wood", new THREE.CylinderGeometry(0.06, 0.07, 2.4, 5), "#7a4e2c", tent.clone().multiply(mat4(x, 1.15, 0)));
  const fx = cx + 1;
  const fz = cz + 1;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    props.add("rock", new THREE.DodecahedronGeometry(0.22, 0), pick(rng, ["#9d968a", "#b3ab9e", "#8a8378"]), mat4(fx + Math.cos(a) * 0.75, 0.1, fz + Math.sin(a) * 0.75, rng() * 6));
  }
  for (let i = 0; i < 3; i++) props.add("wood", new THREE.CylinderGeometry(0.08, 0.08, 1.0, 5), "#6a4024", mat4(fx, 0.12, fz, (i / 3) * Math.PI, 0, Math.PI / 2 - 0.15));
  for (const [x, z, a] of [[fx + 2.2, fz, 0], [fx - 0.6, fz + 2.3, 1.3]] as [number, number, number][]) {
    props.add("wood", new THREE.CylinderGeometry(0.22, 0.22, 1.3, 7), "#8a5a34", mat4(x, 0.22, z, a, 0, Math.PI / 2));
  }
  const pile = [cx - 1.5, cz + 3.4];
  const vegColors = ["#e8742a", "#e8742a", "#6fbf4a", "#8fd05a", "#d9432f", "#f0a030", "#7a4fa0"];
  for (let i = 0; i < 28; i++) {
    const layer = i < 14 ? 0 : i < 23 ? 1 : 2;
    const rr = 1.3 - layer * 0.45;
    const a = rng() * Math.PI * 2;
    const c = pick(rng, vegColors);
    const s = c === "#d9432f" ? 0.14 : range(rng, 0.22, 0.34);
    props.add("plain", new THREE.IcosahedronGeometry(s, 0), c, mat4(pile[0] + Math.cos(a) * rr * rng(), s * 0.8 + layer * 0.32, pile[1] + Math.sin(a) * rr * rng(), rng() * 6, 0, 0, new THREE.Vector3(1, 0.85, 1)));
  }
  for (let i = 0; i < 6; i++) props.add("plain", new THREE.ConeGeometry(0.06, 0.4, 5), "#f08a2a", mat4(pile[0] + range(rng, -1.6, 1.6), 0.07, pile[1] + range(rng, -1.6, 1.6), rng() * 6, 0, Math.PI / 2));
  const poleX = cx + 4;
  const poleZ = cz - 3.5;
  props.add("wood", new THREE.CylinderGeometry(0.1, 0.13, 5.5, 6), "#7a4e2c", mat4(poleX, 2.75, poleZ, 0, 0.06, 0.04));
  const flagMat = toonMaterial(0xffffff, { map: flagTexture(), side: THREE.DoubleSide });
  flagMat.alphaTest = 0.5;
  const flagGeo = new THREE.PlaneGeometry(1.8, 1.2, 6, 1);
  flagGeo.translate(0.9, 0, 0);
  const flag = new THREE.Mesh(flagGeo, flagMat);
  flag.name = "goblin_flag";
  flag.position.set(poleX + 0.1, 4.8, poleZ);
  flag.castShadow = true;
  root.add(flag);
  const ropeA = Math.atan2(-(cz - 2.5 - poleZ), cx - 3 - poleX);
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const sag = Math.sin(t * Math.PI) * 0.6;
    props.add("cloth", new THREE.ConeGeometry(0.22, 0.45, 3), "#ffffff", mat4(poleX + (cx - 3 - poleX) * t, 3.6 - t * 1.4 - sag - 0.25, poleZ + (cz - 2.5 - poleZ) * t, ropeA, 0, Math.PI, new THREE.Vector3(1, 1, 0.25)));
  }
  const fireGeo = new THREE.ConeGeometry(0.35, 0.9, 6);
  fireGeo.translate(0, 0.45, 0);
  const fire = new THREE.Mesh(fireGeo, new THREE.MeshBasicMaterial({ color: 0xffa030 }));
  const inner = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 5).translate(0, 0.28, 0), new THREE.MeshBasicMaterial({ color: 0xfff080 }));
  fire.add(inner);
  fire.position.set(fx, 0.1, fz);
  fire.name = "camp_fire";
  root.add(fire);
  return { fire, flag, smoke: { x: fx, y: 1.0, z: fz } };
}

function tomatoPlant(props: Batch, root: THREE.Object3D, mats: Materials, id: string, p: Vec2): THREE.Object3D {
  const rng = makeRng(77);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const r = i === 0 ? 0 : 0.35;
    props.add("plain", new THREE.IcosahedronGeometry(range(rng, 0.32, 0.45), 1), pick(rng, ["#3f8f35", "#4fa03e", "#5aae44"]), mat4(p[0] + Math.cos(a) * r, 0.45 + (i === 0 ? 0.35 : range(rng, 0, 0.2)), p[1] + Math.sin(a) * r, rng() * 6));
  }
  for (const [ox, oz] of [[-0.3, 0.2], [0.3, -0.2]]) props.add("wood", new THREE.CylinderGeometry(0.03, 0.03, 1.3, 4), "#9b6a3e", mat4(p[0] + ox, 0.65, p[1] + oz));
  const fruit = new Batch(Infinity);
  for (let i = 0; i < 11; i++) {
    const a = rng() * Math.PI * 2;
    const r = range(rng, 0.45, 0.62);
    const y = range(rng, 0.3, 1.05);
    fruit.add("plain", new THREE.SphereGeometry(range(rng, 0.09, 0.12), 8, 6), i % 4 === 0 ? "#f06a3a" : "#e0342a", mat4(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  const g = new THREE.Group();
  g.name = id;
  g.position.set(p[0], 0, p[1]);
  fruit.build(g, mats, { castShadow: false, outline: 0 });
  root.add(g);
  return g;
}

export function buildBuildings(hero: Batch, props: Batch, root: THREE.Object3D, mats: Materials): BuildingsHandle {
  const rng = makeRng(777);
  const smoke: SmokeSource[] = [];
  let sails: THREE.Group | null = null;
  for (const b of map.buildings) {
    const rot = faceToPath(b.center);
    const { w, d } = footprint(b, rot);
    const at = { x: b.center[0], z: b.center[1], w, d, rot };
    switch (b.kind) {
      case "windmill":
        sails = windmill(hero, props, root, mats, b, rng);
        break;
      case "watch_hut":
        watchHut(hero, props, b, rot, rng);
        break;
      case "barn":
        house(hero, props, { ...at, wallH: 4.6, wallKey: "wood", wallColor: "#d9775a", chimney: false, roofColor: "#ffffff", baseH: 0.4, pitch: 1.0 }, rng);
        barnDoors(hero, b, rot, d);
        break;
      case "garden_house":
      case "farmhouse": {
        house(hero, props, { ...at, wallH: 3.4, wallKey: "plaster", chimney: true, roofColor: "#ffffff", baseH: 0.9 }, rng);
        const cl = new THREE.Vector3(w * 0.28, 3.4 + (d / 2) * 0.85 + 1.5, -d * 0.18).applyMatrix4(mat4(b.center[0], 0, b.center[1], rot));
        smoke.push({ x: cl.x, y: cl.y, z: cl.z });
        break;
      }
      case "field_shed":
        house(hero, props, { ...at, wallH: 2.8, wallKey: "wood", wallColor: "#f0d9b8", chimney: false, roofColor: "#ffffff", baseH: 0.3 }, rng);
        break;
      default:
        house(hero, props, { ...at, wallH: 3.0, wallKey: "wood", wallColor: "#f2dcc0", chimney: false, roofColor: "#ffffff", baseH: 0.5 }, rng);
    }
  }
  if (!sails) sails = new THREE.Group();
  const camp = goblinCamp(props, root, rng);
  smoke.push(camp.smoke);
  const resources = new Map<string, THREE.Object3D>();
  for (const r of map.resources) resources.set(r.id, tomatoPlant(props, root, mats, r.id, r.pos));
  return { sails, smoke, fire: camp.fire, flag: camp.flag, resources };
}
