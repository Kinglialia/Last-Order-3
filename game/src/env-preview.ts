import * as THREE from "three";
import { buildEnvironment } from "./render/env";

interface View { name: string; eye: [number, number, number]; target: [number, number, number]; fov: number; shadow: number }

const SSW = new THREE.Vector2(-0.3, 1).normalize();
const GATE_PITCH = THREE.MathUtils.degToRad(18);

const VIEWS: View[] = [
  { name: "1 lookout hill, toward SSW", eye: [80 - SSW.x * 4, 3, 20 - SSW.y * 4], target: [80 + SSW.x * 30, 0.6, 20 + SSW.y * 30], fov: 55, shadow: 45 },
  { name: "2 stone gate, West", eye: [56 + 5.5 * Math.cos(GATE_PITCH), 1.0 + 5.5 * Math.sin(GATE_PITCH), 44], target: [56, 1.0, 44], fov: 55, shadow: 40 },
  { name: "3 garden house", eye: [17, 5, 55], target: [8, 2, 66.5], fov: 55, shadow: 30 },
  { name: "4 windmill", eye: [86, 5, 84], target: [73, 6, 101], fov: 55, shadow: 35 },
  { name: "5 top overview", eye: [80, 150, 175], target: [80, 0, 62], fov: 50, shadow: 110 },
  { name: "6 bee bridge, from the East bank", eye: [63, 2.2, 88], target: [56, 0.4, 83], fov: 55, shadow: 25 },
];

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1200);
const env = buildEnvironment(scene);
const hud = document.getElementById("hud") as HTMLDivElement;

let current = 0;
function setView(i: number): void {
  current = i;
  const v = VIEWS[i];
  camera.fov = v.fov;
  camera.position.set(...v.eye);
  camera.lookAt(new THREE.Vector3(...v.target));
  camera.updateProjectionMatrix();
  const focus = new THREE.Vector3(v.target[0], 0, v.target[2]);
  if (i === 0) focus.set(80 + SSW.x * 18, 0, 20 + SSW.y * 18);
  const sun = env.sun;
  const dir = sun.position.clone().sub(sun.target.position).normalize();
  sun.target.position.copy(focus);
  sun.position.copy(focus).addScaledVector(dir, 150);
  const c = sun.shadow.camera;
  c.left = c.bottom = -v.shadow;
  c.right = c.top = v.shadow;
  c.updateProjectionMatrix();
}

const params = new URLSearchParams(location.search);
setView(Math.max(0, Math.min(VIEWS.length - 1, Number(params.get("view") ?? 1) - 1)));
if (params.get("gate") === "open") env.setFlag("shortcut_D01_open", true);

let gateOpen = params.get("gate") === "open";
let tomatoFull = true;
window.addEventListener("keydown", (e) => {
  const n = Number(e.key);
  if (n >= 1 && n <= VIEWS.length) setView(n - 1);
  if (e.key === "g") env.setFlag("shortcut_D01_open", (gateOpen = !gateOpen));
  if (e.key === "t") env.setResourceFull("RES_M1_TOMATO_01", (tomatoFull = !tomatoFull));
});
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
let frames = 0;
let fpsTime = 0;
let fps = 0;
const stats = { calls: 0, triangles: 0, fps: 0, view: "" };
(window as unknown as { envStats: typeof stats; __scene: THREE.Scene }).envStats = stats;
Object.assign(window, { __scene: scene, __renderer: renderer, __camera: camera });

renderer.setAnimationLoop(() => {
  const dt = Math.min(0.1, clock.getDelta());
  env.update(dt, clock.elapsedTime);
  renderer.render(scene, camera);
  frames++;
  fpsTime += dt;
  if (fpsTime >= 0.5) {
    fps = frames / fpsTime;
    frames = 0;
    fpsTime = 0;
  }
  stats.calls = renderer.info.render.calls;
  stats.triangles = renderer.info.render.triangles;
  stats.fps = Math.round(fps);
  stats.view = VIEWS[current].name;
  hud.textContent = `${stats.view}\nFPS ${stats.fps}\ndraw calls ${stats.calls}\ntriangles ${stats.triangles.toLocaleString()}\nkeys 1-6 view, g gate, t tomato`;
});
