import { V2, add, clamp, closestOnSegment, dist, dot, len, norm, scale, segmentHit, sub, v2 } from "./math";

export interface MapData {
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  spawn: { id: string; pos: number[]; facing: number[] };
  paths: Record<string, number[][]>;
  stream: { width: number; centerline: number[][]; south_branch: number[][] };
  bridges: { id: string; from: number[]; to: number[]; width: number; broken: boolean }[];
  walls: { id: string; kind: string; from: number[]; to: number[]; height: number }[];
  gates: { id: string; kind: string; pos: number[]; axis: string; width: number; open_flag?: string; closed?: boolean }[];
  buildings: { id: string; kind: string; center: number[]; size: number[] }[];
  npcs: { id: string; role: string; pos: number[]; facing: number[]; order: string }[];
  enemies: { id: string; balance: string; anchor: number[]; rest_facing: number[]; idle: string }[];
  resources: { id: string; kind: string; pos: number[]; yield: number }[];
  orders: Record<string, { title: string; customer: string; guide_path: string; on_deliver_flags: string[] }>;
}

export const toV2 = (p: number[]): V2 => v2(p[0], p[1]);

export interface Barrier {
  id: string;
  a: V2;
  b: V2;
  halfThickness: number;
  height: number;
  /** Water stops feet only: sight, fruit and the camera pass over it. */
  water: boolean;
  /** Barrier exists only while this flag is false. */
  openFlag?: string;
}

export interface Circle {
  pos: V2;
  radius: number;
}

const WALL_HALF_THICKNESS = 0.3;
const BUILDING_HEIGHT = 4;
const SIGHT_BLOCK_HEIGHT = 1.4;
const CAMERA_BLOCK_HEIGHT = 2.5;
const BOUNDS_MARGIN = 0.5;

export class World {
  readonly barriers: Barrier[] = [];
  private readonly bridges: { a: V2; b: V2; halfWidth: number }[] = [];
  private readonly flags: Set<string>;

  constructor(readonly map: MapData, flags: Set<string>) {
    this.flags = flags;
    for (const w of map.walls) {
      // The capsule cap must end at the drawn wall end, or a 2.0 m gate would be narrower than the spec.
      const inset = scale(norm(sub(toV2(w.to), toV2(w.from))), WALL_HALF_THICKNESS);
      this.barriers.push({ id: w.id, a: add(toV2(w.from), inset), b: sub(toV2(w.to), inset), halfThickness: WALL_HALF_THICKNESS, height: w.height, water: false });
    }
    for (const g of map.gates) {
      if (!g.open_flag && !g.closed) continue;
      const c = toV2(g.pos);
      const h = g.width / 2;
      const along = g.axis === "x" ? v2(h, 0) : v2(0, h);
      this.barriers.push({
        id: g.id,
        a: sub(c, along),
        b: add(c, along),
        halfThickness: 0.15,
        height: g.closed ? 5 : 1.5,
        water: false,
        openFlag: g.open_flag,
      });
    }
    for (const b of map.buildings) {
      const c = toV2(b.center);
      const hx = b.size[0] / 2;
      const hz = b.size[1] / 2;
      const corners = [v2(c.x - hx, c.z - hz), v2(c.x + hx, c.z - hz), v2(c.x + hx, c.z + hz), v2(c.x - hx, c.z + hz)];
      for (let i = 0; i < 4; i++) {
        this.barriers.push({ id: `${b.id}_${i}`, a: corners[i], b: corners[(i + 1) % 4], halfThickness: 0.05, height: BUILDING_HEIGHT, water: false });
      }
    }
    for (const line of [map.stream.centerline, map.stream.south_branch]) {
      for (let i = 0; i + 1 < line.length; i++) {
        this.barriers.push({ id: `STREAM_${i}`, a: toV2(line[i]), b: toV2(line[i + 1]), halfThickness: map.stream.width / 2, height: 0, water: true });
      }
    }
    for (const b of map.bridges) {
      if (!b.broken) this.bridges.push({ a: toV2(b.from), b: toV2(b.to), halfWidth: b.width / 2 });
    }
  }

  private active(b: Barrier): boolean {
    return !(b.openFlag && this.flags.has(b.openFlag));
  }

  private onBridge(p: V2): boolean {
    return this.bridges.some((br) => {
      const ab = sub(br.b, br.a);
      const l = len(ab);
      const t = dot(sub(p, br.a), ab) / (l * l);
      return t > -0.5 && t < 1.5 && dist(p, closestOnSegment(p, br.a, br.b)) < br.halfWidth;
    });
  }

  /** Pushes a body circle out of walls, water, the map edge and other bodies. */
  resolve(pos: V2, radius: number, others: Circle[] = []): V2 {
    let p = { ...pos };
    for (let pass = 0; pass < 3; pass++) {
      for (const b of this.barriers) {
        if (!this.active(b)) continue;
        if (b.water && this.onBridge(p)) continue;
        const c = closestOnSegment(p, b.a, b.b);
        const d = dist(p, c);
        const min = radius + b.halfThickness;
        if (d < min) {
          const n = d > 1e-6 ? scale(sub(p, c), 1 / d) : norm(v2(-(b.b.z - b.a.z), b.b.x - b.a.x));
          p = add(c, scale(n, min));
        }
      }
      for (const o of others) {
        const d = dist(p, o.pos);
        const min = radius + o.radius;
        if (d < min && d > 1e-6) p = add(o.pos, scale(sub(p, o.pos), min / d));
      }
    }
    const m = this.map.bounds;
    p.x = clamp(p.x, m.minX + BOUNDS_MARGIN, m.maxX - BOUNDS_MARGIN);
    p.z = clamp(p.z, m.minZ + BOUNDS_MARGIN, m.maxZ - BOUNDS_MARGIN);
    return p;
  }

  isFree(pos: V2, radius: number, others: Circle[] = []): boolean {
    const eps = 1e-6;
    for (const b of this.barriers) {
      if (!this.active(b) || (b.water && this.onBridge(pos))) continue;
      if (dist(pos, closestOnSegment(pos, b.a, b.b)) < radius + b.halfThickness - eps) return false;
    }
    return others.every((o) => dist(pos, o.pos) >= radius + o.radius - eps);
  }

  hasLineOfSight(from: V2, to: V2): boolean {
    for (const b of this.barriers) {
      if (b.water || b.height < SIGHT_BLOCK_HEIGHT || !this.active(b)) continue;
      if (segmentHit(from, to, b.a, b.b) !== null) return false;
    }
    return true;
  }

  /**
   * First wall a thrown fruit meets. `heightAt(t)` gives the fruit height at path fraction t.
   * Returns the fraction of the path, or null when the path is clear.
   */
  fruitBlock(from: V2, to: V2, heightAt: (t: number) => number): number | null {
    let best: number | null = null;
    for (const b of this.barriers) {
      if (b.water || !this.active(b)) continue;
      const t = segmentHit(from, to, b.a, b.b);
      if (t !== null && heightAt(t) < b.height && (best === null || t < best)) best = t;
    }
    return best;
  }

  /** True when a thin ray from the pivot to the wanted camera spot crosses no tall barrier. */
  cameraRayClear(from: V2, fromY: number, to: V2, toY: number): boolean {
    for (const b of this.barriers) {
      if (b.water || b.height < CAMERA_BLOCK_HEIGHT || !this.active(b)) continue;
      const t = segmentHit(from, to, b.a, b.b);
      if (t !== null && fromY + (toY - fromY) * t < b.height) return false;
    }
    return true;
  }

  /**
   * Safe fraction 0..1 of a camera arm for a sphere of `radius`.
   * The arm runs from (from, fromY) to (to, toY). Low walls do not block the camera.
   */
  cameraArmFraction(from: V2, fromY: number, to: V2, toY: number, radius: number): number {
    const steps = 28;
    let safe = 1;
    for (const b of this.barriers) {
      if (b.water || b.height < CAMERA_BLOCK_HEIGHT || !this.active(b)) continue;
      const reach = radius + b.halfThickness;
      let prev = 0;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        if (t >= safe) break;
        const p = add(from, scale(sub(to, from), t));
        const y = fromY + (toY - fromY) * t;
        if (y - radius < b.height && dist(p, closestOnSegment(p, b.a, b.b)) < reach) {
          // Refine between the last clear sample and this one, or the arm would shrink in 0.2 m steps.
          let lo = prev;
          let hi = t;
          for (let k = 0; k < 8; k++) {
            const mid = (lo + hi) / 2;
            const q = add(from, scale(sub(to, from), mid));
            const qy = fromY + (toY - fromY) * mid;
            if (qy - radius < b.height && dist(q, closestOnSegment(q, b.a, b.b)) < reach) hi = mid;
            else lo = mid;
          }
          safe = Math.min(safe, lo);
          break;
        }
        prev = t;
      }
    }
    return safe;
  }
}
