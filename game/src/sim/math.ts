export interface V2 {
  x: number;
  z: number;
}

export const v2 = (x: number, z: number): V2 => ({ x, z });
export const add = (a: V2, b: V2): V2 => ({ x: a.x + b.x, z: a.z + b.z });
export const sub = (a: V2, b: V2): V2 => ({ x: a.x - b.x, z: a.z - b.z });
export const scale = (a: V2, s: number): V2 => ({ x: a.x * s, z: a.z * s });
export const dot = (a: V2, b: V2): number => a.x * b.x + a.z * b.z;
export const len = (a: V2): number => Math.hypot(a.x, a.z);
export const dist = (a: V2, b: V2): number => Math.hypot(a.x - b.x, a.z - b.z);

export function norm(a: V2): V2 {
  const l = len(a);
  return l > 1e-9 ? { x: a.x / l, z: a.z / l } : { x: 0, z: 0 };
}

export function rotateY(a: V2, yaw: number): V2 {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  return { x: a.x * c + a.z * s, z: -a.x * s + a.z * c };
}

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const degToRad = (d: number): number => (d * Math.PI) / 180;

export function wrapAngle(a: number): number {
  const t = (a + Math.PI) % (2 * Math.PI);
  return (t < 0 ? t + 2 * Math.PI : t) - Math.PI;
}

/** Signed shortest turn from `from` to `to`, in -PI..PI. */
export function angleDifference(from: number, to: number): number {
  return wrapAngle(to - from);
}

export function lerpAngle(from: number, to: number, weight: number): number {
  return from + angleDifference(from, to) * weight;
}

export function moveToward(from: number, to: number, maxDelta: number): number {
  const d = to - from;
  return Math.abs(d) <= maxDelta ? to : from + Math.sign(d) * maxDelta;
}

export function moveTowardV(from: V2, to: V2, maxDelta: number): V2 {
  const d = sub(to, from);
  const l = len(d);
  return l <= maxDelta || l < 1e-9 ? { ...to } : add(from, scale(d, maxDelta / l));
}

/** Yaw of a camera that stands right behind an actor moving along `v` (camera looks down -Z at yaw 0). */
export const headingOf = (v: V2): number => Math.atan2(-v.x, -v.z);
export const forwardOf = (yaw: number): V2 => ({ x: -Math.sin(yaw), z: -Math.cos(yaw) });

export function closestOnSegment(p: V2, a: V2, b: V2): V2 {
  const ab = sub(b, a);
  const l2 = dot(ab, ab);
  if (l2 < 1e-12) return { ...a };
  const t = clamp(dot(sub(p, a), ab) / l2, 0, 1);
  return add(a, scale(ab, t));
}

/** Parameter t in 0..1 along p→q where it first crosses segment a→b, or null. */
export function segmentHit(p: V2, q: V2, a: V2, b: V2): number | null {
  const r = sub(q, p);
  const s = sub(b, a);
  const den = r.x * s.z - r.z * s.x;
  if (Math.abs(den) < 1e-12) return null;
  const ap = sub(a, p);
  const t = (ap.x * s.z - ap.z * s.x) / den;
  const u = (ap.x * r.z - ap.z * r.x) / den;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? t : null;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
