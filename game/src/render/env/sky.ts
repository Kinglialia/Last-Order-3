import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { toonMaterial } from "../toon";
import { map } from "./mapData";
import { makeRng, mat4, prepare, range } from "./util";

export const SKY_TOP = new THREE.Color("#5fb0e6");
export const SKY_HORIZON = new THREE.Color("#cdebf6");
const DOME_RADIUS = 300;

function skyDome(): THREE.Mesh {
  const geo = new THREE.SphereGeometry(DOME_RADIUS, 24, 12);
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp(pos.getY(i) / DOME_RADIUS, 0, 1);
    c.copy(SKY_HORIZON).lerp(SKY_TOP, Math.pow(t, 0.55));
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "sky";
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  // The dome rides on the camera so it never meets the far plane, whatever the gameplay camera's range.
  mesh.onBeforeRender = (_r, _s, camera) => {
    mesh.position.copy(camera.position);
    mesh.updateMatrixWorld();
  };
  return mesh;
}

function hillsRing(cx: number, cz: number): THREE.Mesh {
  const rng = makeRng(808);
  const parts: THREE.BufferGeometry[] = [];
  const tones = ["#8cc75e", "#7dbb56", "#9ccf66", "#86c25a"];
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + range(rng, -0.04, 0.04);
    const r = range(rng, 200, 250);
    const w = range(rng, 45, 80);
    const h = range(rng, 14, 30);
    parts.push(prepare(new THREE.SphereGeometry(1, 9, 4, 0, Math.PI * 2, 0, Math.PI / 2), tones[i % tones.length], mat4(cx + Math.cos(a) * r, -2, cz + Math.sin(a) * r, -a, 0, 0, new THREE.Vector3(w * 0.5, h, w))));
  }
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2 + 0.05;
    const r = range(rng, 300, 340);
    const w = range(rng, 90, 140);
    parts.push(prepare(new THREE.SphereGeometry(1, 8, 3, 0, Math.PI * 2, 0, Math.PI / 2), "#a7cfa0", mat4(cx + Math.cos(a) * r, -4, cz + Math.sin(a) * r, -a, 0, 0, new THREE.Vector3(w * 0.5, range(rng, 35, 60), w))));
  }
  const geo = mergeGeometries(parts, false);
  if (!geo) throw new Error("hills merge failed");
  const mat = toonMaterial(0xffffff);
  mat.vertexColors = true;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "hills";
  return mesh;
}

function clouds(cx: number, cz: number): THREE.InstancedMesh {
  const rng = makeRng(909);
  const parts: THREE.BufferGeometry[] = [];
  const blobs: [number, number, number, number][] = [[0, 0, 0, 1], [1.1, -0.15, 0.2, 0.8], [-1.1, -0.2, -0.1, 0.75], [0.45, 0.45, 0, 0.7], [-0.5, 0.35, 0.2, 0.65]];
  for (const [x, y, z, r] of blobs) {
    const g = prepare(new THREE.IcosahedronGeometry(r, r > 0.72 ? 1 : 0), "#ffffff", mat4(x, y, z));
    const n = g.attributes.normal;
    const col = g.attributes.color;
    for (let i = 0; i < n.count; i++) {
      const v = n.getY(i) < -0.3 ? 0.86 : 1;
      col.setXYZ(i, v, v, Math.min(1, v + 0.06));
    }
    parts.push(g);
  }
  const geo = mergeGeometries(parts, false);
  if (!geo) throw new Error("cloud merge failed");
  geo.scale(1, 0.62, 0.8);
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  const n = 12;
  const im = new THREE.InstancedMesh(geo, mat, n);
  im.name = "clouds";
  for (let i = 0; i < n; i++) {
    const a = rng() * Math.PI * 2;
    const r = range(rng, 230, 340);
    const s = range(rng, 9, 20);
    im.setMatrixAt(i, mat4(cx + Math.cos(a) * r, range(rng, 55, 95), cz + Math.sin(a) * r, rng() * 6, 0, 0, s));
  }
  im.frustumCulled = false;
  return im;
}

export interface SkyHandle { group: THREE.Group; clouds: THREE.InstancedMesh }

export function buildSky(): SkyHandle {
  const cx = (map.bounds.minX + map.bounds.maxX) / 2;
  const cz = (map.bounds.minZ + map.bounds.maxZ) / 2;
  const group = new THREE.Group();
  group.name = "sky_group";
  group.add(skyDome());
  group.add(hillsRing(cx, cz));
  const c = clouds(cx, cz);
  group.add(c);
  return { group, clouds: c };
}
