import * as THREE from "three";
import type { Balance, Projectile } from "../sim/game";
import type { V2 } from "../sim/math";
import { toonMaterial } from "./toon";

const TOMATO = 0xe2362a;
const TOMATO_DARK = 0xb3261d;
const LEAF = 0x4f9a3a;

function iconTexture(text: string, fill: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const g = canvas.getContext("2d")!;
  g.font = "900 104px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  g.lineWidth = 16;
  g.strokeStyle = "#2a1d14";
  g.strokeText(text, 64, 70);
  g.fillStyle = fill;
  g.fillText(text, 64, 70);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function blobTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#fff";
  g.beginPath();
  const lobes = 9;
  for (let i = 0; i <= 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const r = 44 + 12 * Math.sin(a * lobes) + 6 * Math.sin(a * 4 + 1);
    g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
  }
  g.fill();
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    g.beginPath();
    g.arc(64 + Math.cos(a) * 56, 64 + Math.sin(a) * 56, 4 + (i % 3) * 2, 0, Math.PI * 2);
    g.fill();
  }
  return new THREE.CanvasTexture(canvas);
}

interface Timed {
  object: THREE.Object3D;
  age: number;
  life: number;
  tick(self: Timed, dt: number): void;
}

export type StatusIcon = "alert" | "lost" | "fear" | null;

export class Vfx {
  readonly root = new THREE.Group();
  private readonly fruits = new Map<number, { group: THREE.Group; shadow: THREE.Mesh; spin: number }>();
  private readonly timed: Timed[] = [];
  private readonly ring: THREE.Mesh;
  private readonly ringDashed: THREE.Mesh;
  private readonly marker: THREE.Group;
  private readonly fruitGeometry = new THREE.SphereGeometry(1, 12, 9);
  private readonly fruitMaterial = toonMaterial(TOMATO);
  private readonly leafMaterial = toonMaterial(LEAF);
  private readonly blob = blobTexture();
  private readonly discGeometry = new THREE.PlaneGeometry(1, 1);
  private readonly shadowMaterial = new THREE.MeshBasicMaterial({ color: 0x1a120c, transparent: true, opacity: 0.35, depthWrite: false });
  private readonly circleGeometry = new THREE.CircleGeometry(1, 20);
  private readonly icons: Record<Exclude<StatusIcon, null>, THREE.SpriteMaterial>;
  private readonly capGeometry = new THREE.ConeGeometry(0.45, 0.25, 5);
  private readonly ghostMaterials: THREE.MeshBasicMaterial[] = [];
  private readonly dustMaterials: THREE.MeshBasicMaterial[] = [];
  private readonly splats = new Map<string, { mesh: THREE.Mesh; age: number; effectEnd: number }>();

  constructor(private readonly b: Balance) {
    const ringGeometry = new THREE.RingGeometry(0.9, 1, 40);
    ringGeometry.rotateX(-Math.PI / 2);
    this.ring = new THREE.Mesh(ringGeometry, new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0.95, depthWrite: false }));
    const dashTexture = (() => {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 4;
      const g = c.getContext("2d")!;
      g.fillStyle = "#fff";
      for (let i = 0; i < 8; i++) g.fillRect(i * 8, 0, 5, 4);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      return t;
    })();
    this.ringDashed = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.035, 4, 48).rotateX(Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xffffff, alphaMap: dashTexture, transparent: true, depthWrite: false }),
    );
    (this.ringDashed.material as THREE.MeshBasicMaterial).alphaMap!.repeat.set(3, 1);
    this.ring.visible = this.ringDashed.visible = false;
    this.ring.position.y = this.ringDashed.position.y = 0.04;
    this.ring.renderOrder = this.ringDashed.renderOrder = 2;

    this.marker = new THREE.Group();
    const chevron = new THREE.Shape();
    chevron.moveTo(0, 0.5);
    chevron.lineTo(0.45, -0.1);
    chevron.lineTo(0.45, -0.4);
    chevron.lineTo(0, 0.2);
    chevron.lineTo(-0.45, -0.4);
    chevron.lineTo(-0.45, -0.1);
    const chevronGeometry = new THREE.ShapeGeometry(chevron).rotateX(Math.PI / 2);
    const chevronMaterial = new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
    for (let i = 0; i < 3; i++) {
      const c = new THREE.Mesh(chevronGeometry, chevronMaterial);
      c.position.set(0, 0.05, 0.7 * i);
      c.renderOrder = 2;
      this.marker.add(c);
    }
    this.icons = {
      alert: new THREE.SpriteMaterial({ map: iconTexture("!", "#ffd23a"), depthTest: false }),
      lost: new THREE.SpriteMaterial({ map: iconTexture("?", "#ffffff"), depthTest: false }),
      fear: new THREE.SpriteMaterial({ map: iconTexture("!!", "#e2362a"), depthTest: false }),
    };
    this.root.add(this.ring, this.ringDashed, this.marker);
  }

  makeIcon(): THREE.Sprite {
    const sprite = new THREE.Sprite(this.icons.alert);
    sprite.scale.setScalar(0.7);
    sprite.position.y = 1.9;
    sprite.visible = false;
    sprite.renderOrder = 5;
    return sprite;
  }

  setIcon(sprite: THREE.Sprite, icon: StatusIcon, age: number): void {
    sprite.visible = icon !== null;
    if (!icon) return;
    sprite.material = this.icons[icon];
    const pop = 1 + 0.6 * Math.max(0, 1 - age * 6);
    sprite.scale.setScalar(0.7 * pop);
  }

  /** Target mark under the chosen monster: solid in range, dashed when the courier must step in first. */
  setTargetMark(pos: V2 | null, inRange: boolean, swing: number | null): void {
    this.ring.visible = this.ringDashed.visible = false;
    if (!pos) return;
    const f = this.b.THROW_FEEL_01;
    const mark = inRange || swing !== null ? this.ring : this.ringDashed;
    mark.visible = true;
    mark.position.set(pos.x, 0.04, pos.z);
    let radius = 0.8;
    if (swing !== null) {
      const k = Math.min(swing / this.b.FRUIT_COMMON.throw_animation_duration, 1);
      radius = f.aim_ring_end_radius + (f.aim_ring_start_radius - f.aim_ring_end_radius) * (1 - k) * (1 - k);
    }
    mark.scale.setScalar(radius);
    if (mark === this.ringDashed) mark.rotation.y += 0.02;
  }

  setGuide(from: V2, to: V2 | null, time: number): void {
    this.marker.visible = to !== null;
    if (!to) return;
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const d = Math.hypot(dx, dz);
    if (d < 4) {
      this.marker.visible = false;
      return;
    }
    this.marker.position.set(from.x + (dx / d) * 2.6, 0, from.z + (dz / d) * 2.6);
    this.marker.rotation.y = Math.atan2(dx, dz);
    this.marker.children.forEach((c, i) => {
      ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.9;
      c.position.y = 0.05 + 0.05 * Math.max(0, Math.sin(time * 5 - i * 0.9));
    });
  }

  private addTimed(object: THREE.Object3D, life: number, tick: Timed["tick"], parent: THREE.Object3D = this.root): void {
    parent.add(object);
    this.timed.push({ object, age: 0, life, tick });
  }

  releaseFlash(pos: THREE.Vector3): void {
    const flash = new THREE.Mesh(this.fruitGeometry, new THREE.MeshBasicMaterial({ color: 0xfff6b0, transparent: true }));
    flash.position.copy(pos);
    this.addTimed(flash, this.b.THROW_FEEL_01.release_flash_duration, (t) => {
      const k = t.age / t.life;
      flash.scale.setScalar(0.15 + 0.5 * k);
      (flash.material as THREE.MeshBasicMaterial).opacity = 1 - k;
    });
  }

  syncProjectiles(projectiles: Projectile[], dt: number): void {
    const f = this.b.THROW_FEEL_01;
    const seen = new Set<number>();
    for (const p of projectiles) {
      seen.add(p.id);
      let view = this.fruits.get(p.id);
      if (!view) {
        const group = new THREE.Group();
        const fruit = new THREE.Mesh(this.fruitGeometry, this.fruitMaterial);
        fruit.scale.set(1, 0.88, 1);
        const cap = new THREE.Mesh(this.capGeometry, this.leafMaterial);
        cap.position.y = 0.85;
        group.add(fruit, cap);
        const shadow = new THREE.Mesh(this.circleGeometry, this.shadowMaterial);
        shadow.rotation.x = -Math.PI / 2;
        view = { group, shadow, spin: 0 };
        this.fruits.set(p.id, view);
        this.root.add(group, shadow);
      }
      const u = Math.min(p.time / p.flightTime, 1);
      const grow = 1 - Math.pow(1 - u, f.flight_scale_ease_exponent);
      let size = f.fruit_visual_radius * (f.flight_scale_start + (f.flight_scale_end - f.flight_scale_start) * grow);
      const pulseSpan = f.end_pulse_count * f.end_pulse_duration;
      const left = p.flightTime - p.time;
      if (left < pulseSpan) {
        const phase = ((pulseSpan - left) / f.end_pulse_duration) % 1;
        size *= 1 + f.end_pulse_amplitude * Math.sin(phase * Math.PI);
      }
      view.spin += f.fruit_spin_speed * dt;
      view.group.position.set(p.pos.x, p.height, p.pos.z);
      view.group.scale.setScalar(size);
      view.group.rotation.set(view.spin, 0, view.spin * 0.6);
      if (f.fruit_shadow) {
        view.shadow.position.set(p.pos.x, 0.03, p.pos.z);
        view.shadow.scale.setScalar(size * (1 + p.height * 0.15));
      }
      if (dt > 0) {
        const ghostMaterial =
          this.ghostMaterials.pop() ?? new THREE.MeshBasicMaterial({ color: TOMATO, transparent: true, opacity: 0.5, depthWrite: false });
        ghostMaterial.userData.ghost = true;
        const ghost = new THREE.Mesh(this.fruitGeometry, ghostMaterial);
        ghost.position.copy(view.group.position);
        const ghostSize = size * 0.8;
        this.addTimed(ghost, f.trail_fade_duration, (t) => {
          const k = 1 - t.age / t.life;
          ghost.scale.setScalar(ghostSize * k);
          ghostMaterial.opacity = 0.5 * k;
        });
      }
    }
    for (const [id, view] of this.fruits) {
      if (seen.has(id)) continue;
      this.root.remove(view.group, view.shadow);
      this.fruits.delete(id);
    }
  }

  /** Splat on the monster's side that faces the thrower, plus droplets and a ground stain. */
  hit(target: THREE.Object3D, chestHeight: number, pos: V2, dir: V2, bodyRadius: number): void {
    const f = this.b.THROW_FEEL_01;
    const old = this.splats.get(target.uuid);
    if (old) {
      target.remove(old.mesh);
      (old.mesh.material as THREE.Material).dispose();
    }
    const material = new THREE.MeshBasicMaterial({ color: TOMATO, map: this.blob, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    material.alphaMap = this.blob;
    const splat = new THREE.Mesh(this.discGeometry, material);
    const local = target.worldToLocal(new THREE.Vector3(pos.x - dir.x * bodyRadius, chestHeight, pos.z - dir.z * bodyRadius));
    splat.position.copy(local);
    splat.renderOrder = 3;
    target.add(splat);
    target.updateWorldMatrix(true, true);
    splat.lookAt(pos.x - dir.x * (bodyRadius + 3), chestHeight, pos.z - dir.z * (bodyRadius + 3));
    this.splats.set(target.uuid, { mesh: splat, age: 0, effectEnd: this.b.FX_FEAR.duration });
    splat.userData.size = bodyRadius * 2 * Math.sqrt(f.splat_cover_ratio) * 1.5;

    const count = f.droplet_count_min + Math.floor(Math.random() * (f.droplet_count_max - f.droplet_count_min + 1));
    const base = Math.atan2(dir.x, dir.z);
    for (let i = 0; i < count; i++) {
      const a = base + (Math.random() - 0.5) * (Math.PI / 2);
      const reach = f.droplet_distance_min + Math.random() * (f.droplet_distance_max - f.droplet_distance_min);
      const drop = new THREE.Mesh(this.fruitGeometry, this.fruitMaterial);
      const size = 0.04 + Math.random() * 0.05;
      const up = 2 + Math.random() * 2;
      this.addTimed(drop, 0.45, (t) => {
        const k = t.age / t.life;
        drop.position.set(pos.x + Math.sin(a) * reach * k, chestHeight + up * k - (up + chestHeight) * k * k, pos.z + Math.cos(a) * reach * k);
        drop.scale.setScalar(size);
      });
    }
    this.stain(pos, f.ground_stain_diameter, f.ground_stain_lifetime);

    const burst = new THREE.Mesh(this.discGeometry, new THREE.MeshBasicMaterial({ color: 0xfff1d0, map: this.blob, alphaMap: this.blob, transparent: true, depthWrite: false }));
    burst.position.set(pos.x - dir.x * bodyRadius, chestHeight, pos.z - dir.z * bodyRadius);
    this.addTimed(burst, 0.14, (t) => {
      const k = t.age / t.life;
      burst.scale.setScalar(0.6 + 1.6 * k);
      burst.rotation.z = k;
      (burst.material as THREE.MeshBasicMaterial).opacity = 1 - k;
      burst.quaternion.copy(this.billboard);
    });
  }

  readonly billboard = new THREE.Quaternion();

  stain(pos: V2, diameter: number, life: number, height = 0.02): void {
    const material = new THREE.MeshBasicMaterial({ color: TOMATO_DARK, map: this.blob, alphaMap: this.blob, transparent: true, depthWrite: false });
    const stain = new THREE.Mesh(this.discGeometry, material);
    stain.rotation.x = -Math.PI / 2;
    stain.rotation.z = Math.random() * 6;
    stain.position.set(pos.x, height, pos.z);
    stain.renderOrder = 1;
    const spread = this.b.THROW_FEEL_01.splat_spread_duration;
    this.addTimed(stain, life, (t) => {
      stain.scale.setScalar(diameter * Math.min(1, 0.3 + (0.7 * t.age) / spread));
      material.opacity = 0.85 * Math.min(1, (t.life - t.age) / 1.5);
    });
  }

  /** A fruit that breaks on a wall leaves its stain on the ground at the foot of the wall. */
  wallSplat(pos: V2): void {
    this.stain(pos, this.b.THROW_FEEL_01.wall_splat_diameter, this.b.THROW_FEEL_01.ground_stain_lifetime);
  }

  /** A small puff where a running foot lands. */
  dust(pos: V2): void {
    const material = this.dustMaterials.pop() ?? new THREE.MeshBasicMaterial({ color: 0xd9b98a, transparent: true, depthWrite: false });
    const puff = new THREE.Mesh(this.fruitGeometry, material);
    puff.position.set(pos.x, 0.08, pos.z);
    this.addTimed(puff, 0.32, (t) => {
      const k = t.age / t.life;
      puff.scale.setScalar(0.08 + 0.2 * k);
      puff.position.y = 0.08 + 0.18 * k;
      material.opacity = 0.55 * (1 - k);
      if (k > 0.9 && !this.dustMaterials.includes(material)) this.dustMaterials.push(material);
    });
  }

  reward(pos: THREE.Vector3): void {
    for (let i = 0; i < 16; i++) {
      const coin = new THREE.Mesh(this.circleGeometry, new THREE.MeshBasicMaterial({ color: i % 3 ? 0xffd23a : 0xfff6b0, side: THREE.DoubleSide }));
      const a = (i / 16) * Math.PI * 2;
      const reach = 0.6 + Math.random() * 0.8;
      this.addTimed(coin, 0.9 + Math.random() * 0.3, (t) => {
        const k = t.age / t.life;
        coin.position.set(pos.x + Math.sin(a) * reach * k, pos.y + 2.4 * k - 2.2 * k * k, pos.z + Math.cos(a) * reach * k);
        coin.scale.setScalar(0.09 * (1 - k * 0.5));
        coin.rotation.y = t.age * 12;
      });
    }
  }

  update(dt: number, camera: THREE.Camera): void {
    this.billboard.copy(camera.quaternion);
    for (let i = this.timed.length - 1; i >= 0; i--) {
      const t = this.timed[i];
      t.age += dt;
      if (t.age >= t.life) {
        t.object.removeFromParent();
        const material = (t.object as THREE.Mesh).material as THREE.Material | undefined;
        if (material && this.ghostMaterials.length < 64 && material.userData.ghost) this.ghostMaterials.push(material as THREE.MeshBasicMaterial);
        else if (material && material !== this.fruitMaterial && material !== this.shadowMaterial && !this.dustMaterials.includes(material as THREE.MeshBasicMaterial)) material.dispose();
        this.timed.splice(i, 1);
      } else {
        t.tick(t, dt);
      }
    }
    const f = this.b.THROW_FEEL_01;
    for (const [key, s] of this.splats) {
      s.age += dt;
      const size = s.mesh.userData.size as number;
      s.mesh.scale.setScalar(size * Math.min(1, 0.3 + (0.7 * s.age) / f.splat_spread_duration));
      const after = s.age - s.effectEnd;
      const material = s.mesh.material as THREE.MeshBasicMaterial;
      if (after <= 0) material.opacity = 1;
      else if (after < 0.3) material.opacity = 1 - (1 - f.splat_end_opacity) * (after / 0.3);
      else material.opacity = f.splat_end_opacity * Math.max(0, 1 - (after - 0.3) / f.splat_fade_out_duration);
      if (after > 0.3 + f.splat_fade_out_duration) {
        s.mesh.removeFromParent();
        material.dispose();
        this.splats.delete(key);
      }
    }
  }
}
