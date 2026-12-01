import * as THREE from "three";
import { makeRng, range } from "./util";

type Ctx = CanvasRenderingContext2D;

function canvas(w: number, h: number): [HTMLCanvasElement, Ctx] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2d canvas unavailable");
  return [c, ctx];
}

function toTexture(c: HTMLCanvasElement, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

function speckle(ctx: Ctx, w: number, h: number, n: number, seed: number, light: string, dark: string, size = 2): void {
  const rng = makeRng(seed);
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = rng() < 0.5 ? light : dark;
    ctx.fillRect(rng() * w, rng() * h, size, size);
  }
}

/** Rounded block with a lit top edge and a dark lower edge, the core of every stone texture. */
function block(ctx: Ctx, x: number, y: number, w: number, h: number, base: string, hi: string, lo: string): void {
  const r = Math.min(w, h) * 0.18;
  ctx.fillStyle = lo;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h - h * 0.14, r);
  ctx.fill();
  ctx.fillStyle = hi;
  ctx.beginPath();
  ctx.roundRect(x + w * 0.06, y + h * 0.06, w * 0.88, h * 0.16, r * 0.6);
  ctx.fill();
}

export function stoneBlocksTexture(seed: number, tones: string[], mortar: string): THREE.CanvasTexture {
  const S = 512;
  const [c, ctx] = canvas(S, S);
  const rng = makeRng(seed);
  ctx.fillStyle = mortar;
  ctx.fillRect(0, 0, S, S);
  const rows = 6;
  const rh = S / rows;
  for (let r = 0; r < rows; r++) {
    let x = -range(rng, 0, 60);
    while (x < S) {
      const w = range(rng, 70, 130);
      const tone = tones[Math.floor(rng() * tones.length)];
      const bw = Math.min(w, S - x) - 6;
      if (bw > 8) block(ctx, x + 3, r * rh + 3, bw, rh - 6, tone, "rgba(255,255,255,0.28)", "rgba(60,45,35,0.55)");
      // Tiling: a block that crosses the right edge is drawn again on the left.
      if (x + w > S) block(ctx, x + 3 - S, r * rh + 3, w - 6, rh - 6, tone, "rgba(255,255,255,0.28)", "rgba(60,45,35,0.55)");
      x += w;
    }
  }
  speckle(ctx, S, S, 2500, seed + 1, "rgba(255,255,255,0.10)", "rgba(40,30,20,0.12)", 3);
  return toTexture(c);
}

export function rockTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  ctx.fillStyle = "#e9e6df";
  ctx.fillRect(0, 0, S, S);
  const rng = makeRng(11);
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = rng() < 0.5 ? "rgba(255,255,255,0.35)" : "rgba(90,80,70,0.13)";
    ctx.beginPath();
    ctx.arc(rng() * S, rng() * S, range(rng, 6, 26), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(70,60,50,0.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    let x = rng() * S;
    let y = rng() * S;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      x += range(rng, -20, 20);
      y += range(rng, 5, 22);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  speckle(ctx, S, S, 1200, 12, "rgba(255,255,255,0.2)", "rgba(60,50,40,0.15)", 2);
  return toTexture(c);
}

export function woodTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  const rng = makeRng(21);
  const planks = 5;
  const pw = S / planks;
  for (let i = 0; i < planks; i++) {
    const l = range(rng, 0.9, 1.0);
    ctx.fillStyle = `rgb(${Math.round(236 * l)},${Math.round(214 * l)},${Math.round(186 * l)})`;
    ctx.fillRect(i * pw, 0, pw, S);
    ctx.strokeStyle = "rgba(120,80,50,0.22)";
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 5; k++) {
      const x = i * pw + range(rng, 4, pw - 4);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + range(rng, -6, 6), S * 0.3, x + range(rng, -6, 6), S * 0.7, x, S);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(80,50,30,0.55)";
    ctx.fillRect(i * pw, 0, 3, S);
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(i * pw + 3, 0, 3, S);
    if (rng() < 0.6) {
      ctx.fillStyle = "rgba(100,65,40,0.45)";
      ctx.beginPath();
      ctx.ellipse(i * pw + pw / 2, rng() * S, 4, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return toTexture(c);
}

export function roofTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  const rng = makeRng(31);
  ctx.fillStyle = "#8f2a1c";
  ctx.fillRect(0, 0, S, S);
  const rows = 8;
  const rh = S / rows;
  const cols = 8;
  const cw = S / cols;
  for (let r = rows - 1; r >= 0; r--) {
    const off = (r % 2) * cw * 0.5;
    for (let k = -1; k <= cols; k++) {
      const x = k * cw + off;
      const y = r * rh;
      const l = range(rng, 0.88, 1.08);
      ctx.fillStyle = `rgb(${Math.min(255, Math.round(222 * l))},${Math.round(76 * l)},${Math.round(52 * l)})`;
      ctx.beginPath();
      ctx.moveTo(x + 2, y);
      ctx.lineTo(x + cw - 2, y);
      ctx.lineTo(x + cw - 2, y + rh * 0.7);
      ctx.quadraticCurveTo(x + cw / 2, y + rh * 1.15, x + 2, y + rh * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,200,170,0.35)";
      ctx.fillRect(x + 4, y + 2, cw * 0.25, rh * 0.5);
    }
  }
  return toTexture(c);
}

export function plasterTimberTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, ctx] = canvas(S, S);
  ctx.fillStyle = "#f3e6c8";
  ctx.fillRect(0, 0, S, S);
  speckle(ctx, S, S, 3000, 41, "rgba(255,255,255,0.35)", "rgba(150,120,80,0.12)", 3);
  const beam = "#7a4a2a";
  const bw = 22;
  ctx.fillStyle = beam;
  ctx.fillRect(0, 0, S, bw);
  ctx.fillRect(0, S / 2 - bw / 2, S, bw);
  ctx.fillRect(0, 0, bw, S);
  ctx.fillRect(S / 2 - bw / 2, 0, bw, S);
  ctx.strokeStyle = beam;
  ctx.lineWidth = bw * 0.9;
  ctx.beginPath();
  ctx.moveTo(bw, S / 2);
  ctx.lineTo(S / 2, bw);
  ctx.moveTo(S / 2 + bw, S / 2);
  ctx.lineTo(S, S);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fillRect(0, bw * 0.15, S, 4);
  ctx.fillRect(0, S / 2 - bw / 2 + 3, S, 4);
  return toTexture(c);
}

export function clothTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  ctx.fillStyle = "#c9a77a";
  ctx.fillRect(0, 0, S, S);
  const rng = makeRng(61);
  const patches = ["#b5463a", "#8d6b4a", "#d8c39a", "#6f7f4a", "#a5553a"];
  for (let i = 0; i < 9; i++) {
    const w = range(rng, 40, 90);
    const h = range(rng, 30, 70);
    const x = rng() * (S - w);
    const y = rng() * (S - h);
    ctx.fillStyle = patches[i % patches.length];
    ctx.fillRect(x, y, w, h);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "rgba(60,40,25,0.8)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
    ctx.setLineDash([]);
  }
  speckle(ctx, S, S, 1500, 62, "rgba(255,255,255,0.12)", "rgba(40,25,15,0.15)", 2);
  return toTexture(c);
}

export function waterTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  ctx.fillStyle = "#7fcbe6";
  ctx.fillRect(0, 0, S, S);
  const rng = makeRng(71);
  for (let i = 0; i < 40; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const w = range(rng, 20, 60);
    ctx.strokeStyle = rng() < 0.7 ? "rgba(255,255,255,0.75)" : "rgba(190,235,248,0.9)";
    ctx.lineWidth = range(rng, 2, 4);
    ctx.lineCap = "round";
    for (const dx of [0, -S, S]) {
      for (const dy of [0, -S, S]) {
        ctx.beginPath();
        ctx.moveTo(x + dx, y + dy);
        ctx.quadraticCurveTo(x + dx + w / 2, y + dy - 5, x + dx + w, y + dy);
        ctx.stroke();
      }
    }
  }
  return toTexture(c);
}

/** Patched-cloth banner with a tear, drawn with alpha so the flag reads ragged. */
export function flagTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas(128, 128);
  ctx.fillStyle = "#b8402f";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(128, 6);
  ctx.lineTo(110, 40);
  ctx.lineTo(128, 64);
  ctx.lineTo(100, 90);
  ctx.lineTo(118, 122);
  ctx.lineTo(0, 128);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e9c46a";
  ctx.beginPath();
  ctx.arc(48, 64, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3c2a1c";
  ctx.fillRect(38, 56, 6, 6);
  ctx.fillRect(54, 56, 6, 6);
  ctx.fillRect(40, 70, 18, 4);
  return toTexture(c, false);
}
