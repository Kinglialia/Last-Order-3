import * as THREE from "three";
import { Batch, createMaterials } from "./batch";
import { buildBuildings } from "./buildings";
import { buildDressing } from "./dressing";
import { buildFences } from "./fences";
import { buildGround } from "./ground";
import { map } from "./mapData";
import { buildScatter, SHADOW_PROXY_LAYER } from "./scatter";
import { buildSky, SKY_HORIZON } from "./sky";
import { buildWalls } from "./walls";
import { buildWater } from "./water";
import { prepare } from "./util";

export interface EnvHandle {
  root: THREE.Group;
  sun: THREE.DirectionalLight;
  update(dt: number, time: number): void;
  setFlag(flag: string, on: boolean): void;
  setResourceFull(id: string, full: boolean): void;
}

/** Morning sun: low from the East, a little to the South, about 29 degrees up for long soft shadows. */
export const SUN_DIRECTION = new THREE.Vector3(1, 0.58, 0.35).normalize();
const SMOKE_PUFFS = 7;
const HERO_OUTLINE = 0.02;

export function buildEnvironment(scene: THREE.Scene): EnvHandle {
  const root = new THREE.Group();
  root.name = "environment";
  scene.add(root);
  scene.background = SKY_HORIZON.clone();
  scene.fog = new THREE.Fog(SKY_HORIZON.clone(), 120, 430);

  const hemi = new THREE.HemisphereLight(0xdcefff, 0xa4bf62, 1.2);
  root.add(hemi);
  const sun = new THREE.DirectionalLight(0xffdcaa, 2.7);
  sun.name = "sun";
  const cx = (map.bounds.minX + map.bounds.maxX) / 2;
  const cz = (map.bounds.minZ + map.bounds.maxZ) / 2;
  sun.target.position.set(cx, 0, cz);
  sun.position.copy(sun.target.position).addScaledVector(SUN_DIRECTION, 120);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const sc = sun.shadow.camera;
  sc.left = -40;
  sc.right = 40;
  sc.top = 40;
  sc.bottom = -40;
  sc.near = 1;
  sc.far = 300;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.04;
  // three r187 maps PCFSoftShadowMap to PCF; the radius is what blurs the edge now.
  sun.shadow.radius = 3;
  sun.shadow.intensity = 0.8;
  sc.layers.enable(SHADOW_PROXY_LAYER);
  root.add(sun, sun.target);

  const mats = createMaterials();
  const hero = new Batch();
  const props = new Batch();

  root.add(buildGround());
  const water = buildWater(root, props);
  const walls = buildWalls(hero, props, root, mats);
  const buildings = buildBuildings(hero, props, root, mats);
  buildScatter(root, mats, props);
  buildFences(props);
  buildDressing(props);
  hero.build(root, mats, { castShadow: true, outline: HERO_OUTLINE });
  props.build(root, mats, { castShadow: true, outline: 0 });
  const sky = buildSky();
  root.add(sky.group);

  const smokeGeo = prepare(new THREE.IcosahedronGeometry(1, 0), "#ffffff");
  const smokeMat = mats.plain;
  const smoke = new THREE.InstancedMesh(smokeGeo, smokeMat, buildings.smoke.length * SMOKE_PUFFS);
  smoke.name = "smoke";
  smoke.frustumCulled = false;
  root.add(smoke);

  const m = new THREE.Matrix4();
  const p = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const yAxis = new THREE.Vector3(0, 1, 0);
  const swing = new THREE.Quaternion();
  const cloudBase = sky.clouds.position.x;

  const update = (dt: number, time: number): void => {
    buildings.sails.rotation.z -= dt * 0.55;
    water.time.value = time;
    sky.clouds.position.x = cloudBase + Math.sin(time * 0.008) * 90;
    let i = 0;
    for (let src = 0; src < buildings.smoke.length; src++) {
      const o = buildings.smoke[src];
      for (let k = 0; k < SMOKE_PUFFS; k++) {
        const ph = (time * 0.16 + k / SMOKE_PUFFS + src * 0.37) % 1;
        const fade = ph > 0.7 ? (1 - ph) / 0.3 : 1;
        const sz = (0.22 + ph * 0.7) * fade;
        p.set(o.x - ph * 1.6 + Math.sin(time + k) * 0.15, o.y + ph * 5.5, o.z + ph * 0.6);
        q.setFromAxisAngle(yAxis, k + ph * 2);
        s.set(sz, sz * 0.85, sz);
        smoke.setMatrixAt(i++, m.compose(p, q, s));
      }
    }
    smoke.instanceMatrix.needsUpdate = true;
    const flick = 1 + Math.sin(time * 13.1) * 0.12 + Math.sin(time * 7.3) * 0.08;
    buildings.fire.scale.set(1, flick, 1);
    buildings.flag.rotation.y = Math.sin(time * 1.6) * 0.3;
    for (const g of walls.yardGates) {
      if (Math.abs(g.target - g.angle) < 1e-4) continue;
      g.angle += (g.target - g.angle) * Math.min(1, dt * 3.5);
      swing.setFromAxisAngle(yAxis, g.angle);
      g.pivot.quaternion.copy(g.base).multiply(swing);
    }
  };
  update(0, 0);

  return {
    root,
    sun,
    update,
    setFlag(flag, on) {
      for (const g of walls.yardGates) if (g.flag === flag) g.target = on ? g.openAngle : 0;
    },
    setResourceFull(id, full) {
      const r = buildings.resources.get(id);
      if (r) r.visible = full;
    },
  };
}
