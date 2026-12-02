import * as THREE from "three";
import mapJson from "../data/map_m1.json";
import { CourierView, GardenerView, GoblinView, yawFromHeading } from "./render/characters";
import { buildEnvironment } from "./render/env";
import { Hud } from "./render/hud";
import { StatusIcon, Vfx } from "./render/vfx";
import type { EnemyState } from "./sim/enemy";
import { Game, GameEvent, InputFrame, TICK } from "./sim/game";
import { angleDifference, dist, headingOf } from "./sim/math";
import { MapData, toV2 } from "./sim/world";
import "./style.css";

const map = mapJson as unknown as MapData;
const params = new URLSearchParams(location.search);
const SHADOW_RANGE = 24;
const MAX_CATCH_UP_TICKS = 5;

interface Snapshot {
  player: { x: number; z: number; heading: number };
  enemies: { x: number; z: number; heading: number }[];
  camera: { px: number; py: number; pz: number; lx: number; ly: number; lz: number };
}

function snapshot(game: Game): Snapshot {
  const c = game.cameraPose;
  return {
    player: { x: game.player.pos.x, z: game.player.pos.z, heading: game.player.facingHeading },
    enemies: game.enemies.map((e) => ({ x: e.pos.x, z: e.pos.z, heading: e.heading })),
    camera: { px: c.position.x, py: c.position.y, pz: c.position.z, lx: c.lookAt.x, ly: c.lookAt.y, lz: c.lookAt.z },
  };
}

const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const mixHeading = (a: number, b: number, t: number): number => a + angleDifference(a, b) * t;

const ICON_BY_STATE: Partial<Record<EnemyState, StatusIcon>> = {
  alert: "alert",
  search: "lost",
  look_around: "lost",
  fear_freeze: "fear",
  fear_flee: "fear",
};

async function start(): Promise<void> {
  const app = document.getElementById("app")!;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  let pixelRatio = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  app.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.3, 500);
  const env = buildEnvironment(scene);
  if (!env.root.parent) scene.add(env.root);
  if (!env.sun.parent) scene.add(env.sun);
  scene.add(env.sun.target);
  const shadowCamera = env.sun.shadow.camera;
  shadowCamera.left = shadowCamera.bottom = -SHADOW_RANGE;
  shadowCamera.right = shadowCamera.top = SHADOW_RANGE;
  shadowCamera.near = 1;
  shadowCamera.far = 160;
  shadowCamera.updateProjectionMatrix();
  const sunOffset = env.sun.position.clone().sub(env.sun.target.position).normalize().multiplyScalar(70);

  const game = new Game(map);
  const balance = game.balance;
  const hud = new Hud(document.body, balance.UI_01.ui_joystick_radius, {
    degPerPixel: balance.CAMERA_MANUAL.camera_manual_yaw_deg_per_px,
    keyDegPerSecond: balance.CAMERA_MANUAL.camera_manual_key_yaw_speed,
  });
  hud.onRestart = () => location.reload();
  const vfx = new Vfx(balance);
  scene.add(vfx.root);

  // A host that cannot serve .glb files hands the model over as a promise of a blob address.
  const hosted = (window as unknown as { __lo3Assets?: { courier?: Promise<string> } }).__lo3Assets?.courier;
  const courier = await CourierView.load((await hosted) ?? "./models/courier_v5_7000_kaykit.glb", balance.PLAYER_01.courier_height);
  scene.add(courier.root);

  const goblins = game.enemies.map((e) => {
    const view = new GoblinView(e.idleKind);
    const icon = vfx.makeIcon();
    view.root.add(icon);
    scene.add(view.root);
    return { view, icon };
  });

  const gardener = new GardenerView();
  const npc = map.npcs[0];
  const npcPos = toV2(npc.pos);
  gardener.root.position.set(npcPos.x, 0, npcPos.z);
  gardener.root.rotation.y = yawFromHeading(headingOf(toV2(npc.facing)));
  scene.add(gardener.root);

  const resize = (): void => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };
  window.addEventListener("resize", resize);
  resize();

  let previous = snapshot(game);
  let current = previous;
  let scripted: InputFrame | null = null;
  const debug = { game, courier: null as CourierView | null, events: [] as GameEvent[], setInput: (frame: InputFrame | null) => (scripted = frame), fps: 0, info: renderer.info };
  (window as unknown as { __lo3: typeof debug }).__lo3 = debug;

  debug.courier = courier;

  const handle = (event: GameEvent): void => {
    if (params.has("debug")) debug.events.push(event);
    switch (event.type) {
      case "throw_started":
        courier.throwNow(balance.FRUIT_COMMON.throw_animation_duration);
        break;
      case "throw_released":
        vfx.releaseFlash(new THREE.Vector3(game.player.pos.x, 1.3, game.player.pos.z));
        break;
      case "throw_denied":
        hud.deny(event.reason);
        break;
      case "fruit_hit": {
        const index = game.enemies.findIndex((e) => e.id === event.targetId);
        const target = goblins[index];
        target.view.root.position.set(event.pos.x, 0, event.pos.z);
        vfx.hit(target.view.root, target.view.chestHeight, event.pos, event.dir, game.enemies[index].radius);
        break;
      }
      case "fruit_blocked":
        vfx.wallSplat(event.pos);
        break;
      case "player_hit":
        courier.hurt();
        break;
      case "player_died":
        hud.say("Bạn kiệt sức! Quay về cổng thành, kiện hàng vẫn còn.", 3);
        break;
      case "resource_picked":
        env.setResourceFull(event.id, false);
        courier.reach();
        hud.say(`+${event.amount} cà chua`);
        break;
      case "action_started":
        courier.reach();
        break;
      case "delivered":
        gardener.celebrate();
        vfx.reward(new THREE.Vector3(npcPos.x, 1.2, npcPos.z));
        env.setFlag("shortcut_D01_open", true);
        hud.showResult(event.gold, event.xp);
        break;
    }
  };

  const clock = new THREE.Clock();
  let accumulator = 0;
  let visualTime = 0;
  let fpsSmooth = 60;
  let slowFor = 0;
  let qualityStep = 0;
  const look = new THREE.Vector3();

  const frame = (): void => {
    requestAnimationFrame(frame);
    const real = Math.min(clock.getDelta(), 0.1);
    accumulator += real;
    let ticks = 0;
    while (accumulator >= TICK && ticks < MAX_CATCH_UP_TICKS) {
      const input = scripted ?? hud.read(true, TICK);
      previous = current;
      for (const event of game.step(TICK, input)) handle(event);
      current = snapshot(game);
      if (game.cameraPose.cut) previous = current;
      accumulator -= TICK;
      ticks++;
    }
    if (ticks === MAX_CATCH_UP_TICKS) accumulator = 0;
    const alpha = accumulator / TICK;
    const dt = game.hitstop > 0 ? 0 : real;
    visualTime += dt;

    const px = mix(previous.player.x, current.player.x, alpha);
    const pz = mix(previous.player.z, current.player.z, alpha);
    courier.root.position.set(px, 0, pz);
    courier.root.rotation.y = yawFromHeading(mixHeading(previous.player.heading, current.player.heading, alpha));
    if (courier.update(dt, game.player.speed, balance.PLAYER_01.run_speed)) vfx.dust({ x: px, z: pz });

    game.enemies.forEach((enemy, i) => {
      const a = previous.enemies[i];
      const b = current.enemies[i];
      const g = goblins[i];
      g.view.root.position.set(mix(a.x, b.x, alpha), 0, mix(a.z, b.z, alpha));
      g.view.root.rotation.y = yawFromHeading(mixHeading(a.heading, b.heading, alpha));
      g.view.update(dt, enemy.state, enemy.stateTime, enemy.speed);
      vfx.setIcon(g.icon, ICON_BY_STATE[enemy.state] ?? null, enemy.stateTime);
    });

    const context = game.actionContext();
    gardener.update(dt, game.carrying !== null && dist(npcPos, game.player.pos) < 10);

    const aimed = game.swing ? game.enemy(game.swing.targetId) ?? null : game.throwTarget();
    const targetIndex = aimed ? game.enemies.indexOf(aimed) : -1;
    const targetPos = targetIndex >= 0 ? goblins[targetIndex].view.root.position : null;
    vfx.setTargetMark(
      targetPos && game.tomatoes + (game.swing ? 1 : 0) > 0 ? { x: targetPos.x, z: targetPos.z } : null,
      aimed ? dist(aimed.pos, game.player.pos) <= balance.FRUIT_TOMATO_01.throw_range : false,
      game.swing ? game.swing.time : null,
    );
    vfx.setGuide({ x: px, z: pz }, game.guidePoint(), visualTime);
    vfx.syncProjectiles(game.projectiles, dt);

    const ca = previous.camera;
    const cb = current.camera;
    camera.position.set(mix(ca.px, cb.px, alpha), mix(ca.py, cb.py, alpha), mix(ca.pz, cb.pz, alpha));
    look.set(mix(ca.lx, cb.lx, alpha), mix(ca.ly, cb.ly, alpha), mix(ca.lz, cb.lz, alpha));
    camera.lookAt(look);
    if (camera.fov !== game.cameraPose.fov) {
      camera.fov = game.cameraPose.fov;
      camera.updateProjectionMatrix();
    }
    vfx.update(dt, camera);

    env.sun.target.position.set(px, 0, pz);
    env.sun.position.copy(env.sun.target.position).add(sunOffset);
    env.update(dt, visualTime);

    hud.setHearts(game.player.hearts, game.player.maxHearts);
    hud.setFruit(game.tomatoes, aimed !== null);
    hud.setAction(context?.kind ?? null, game.action ? game.action.time / game.action.duration : 0);
    hud.setOrder(
      game.carrying
        ? `Đơn ${game.carrying} · ${map.orders[game.carrying].title}: mang kiện hàng tới Người làm vườn`
        : "Đã giao xong đơn D01",
    );
    hud.update(real);

    renderer.render(scene, camera);

    if (real > 0) fpsSmooth += (1 / real - fpsSmooth) * 0.05;
    debug.fps = fpsSmooth;
    if (params.has("stats") || location.hash === "#stats") {
      hud.setStats(`${fpsSmooth.toFixed(0)} fps\n${renderer.info.render.calls} calls\n${(renderer.info.render.triangles / 1000).toFixed(0)}k tris\nq${qualityStep}`);
    }
    // A phone that cannot hold the frame rate gives up sharpness first, then shadows.
    slowFor = fpsSmooth < 48 ? slowFor + real : 0;
    if (slowFor > 3 && qualityStep < 3 && !params.has("lockquality")) {
      qualityStep++;
      slowFor = 0;
      if (qualityStep < 3) {
        pixelRatio = Math.max(1, pixelRatio - 0.5);
        renderer.setPixelRatio(pixelRatio);
      } else {
        renderer.shadowMap.enabled = false;
        env.sun.castShadow = false;
      }
    }
  };

  document.getElementById("loading")?.classList.add("done");
  hud.say("Nửa trái: chạy. Vuốt nửa phải: xoay góc nhìn.", 5);
  frame();
}

start().catch((error) => {
  const loading = document.getElementById("loading");
  if (loading) loading.textContent = `Lỗi khi tải game: ${String(error)}`;
  throw error;
});
