import * as THREE from "three";
import { toonMaterial } from "../toon";
import { map, type Vec2 } from "./mapData";
import { streamLines, pondShape, STREAM_CUT_WIDTH } from "./water";
import { makeRng, range, smoothLine } from "./util";
import { HAY_FIELD } from "./layout";

export const APRON = 60;

/** The canvas covers the play area plus this margin; the rest of the apron samples its clamped edge. */
const CANVAS_MARGIN = 20;
const PX_PER_M = 10.24;

export const ROAD_WIDTH = 5.5;

export function roadLines(): Vec2[][] {
  return Object.values(map.paths).map((p) => smoothLine(p, 1));
}

function strokeLine(ctx: CanvasRenderingContext2D, pts: Vec2[], width: number, style: string | CanvasGradient): void {
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
  ctx.stroke();
}

function paintGround(): HTMLCanvasElement {
  const { minX, maxX, minZ, maxZ } = map.bounds;
  const x0 = minX - CANVAS_MARGIN;
  const z0 = minZ - CANVAS_MARGIN;
  const wM = maxX - minX + CANVAS_MARGIN * 2;
  const hM = maxZ - minZ + CANVAS_MARGIN * 2;
  const c = document.createElement("canvas");
  c.width = Math.round(wM * PX_PER_M);
  c.height = Math.round(hM * PX_PER_M);
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2d canvas unavailable");
  const rng = makeRng(101);

  // Soft-edged tints are painted at one pixel per two metres and scaled up; bilinear upscaling blurs them on every browser.
  const lo = document.createElement("canvas");
  lo.width = Math.round(wM / 2);
  lo.height = Math.round(hM / 2);
  const lctx = lo.getContext("2d");
  if (!lctx) throw new Error("2d canvas unavailable");
  lctx.setTransform(0.5, 0, 0, 0.5, -x0 * 0.5, -z0 * 0.5);
  lctx.fillStyle = "#97d257";
  lctx.fillRect(x0, z0, wM, hM);
  const zone = (x: number, z: number, w: number, h: number, col: string): void => {
    lctx.fillStyle = col;
    lctx.fillRect(x, z, w, h);
  };
  zone(0, 0, 72, 66, "rgba(110,182,66,0.35)");
  zone(0, 66, 104, 54, "rgba(120,200,120,0.25)");
  zone(104, 0, 56, 120, "rgba(196,200,90,0.35)");
  zone(72, 0, 32, 66, "rgba(190,200,95,0.25)");
  for (let i = 0; i < 160; i++) {
    const x = range(rng, minX, maxX);
    const z = range(rng, minZ, maxZ);
    const r = range(rng, 4, 14);
    const light = rng() < 0.5;
    const g = lctx.createRadialGradient(x, z, 0, x, z, r);
    g.addColorStop(0, light ? "rgba(190,230,120,0.35)" : "rgba(70,140,60,0.3)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    lctx.fillStyle = g;
    lctx.fillRect(x - r, z - r, r * 2, r * 2);
  }
  const hill = map.landmarks.lookout_hill;
  {
    const [hx, hz] = hill.center;
    const g = lctx.createRadialGradient(hx + 3, hz - 2, 1, hx, hz, hill.radius + 2);
    g.addColorStop(0, "rgba(200,235,130,0.65)");
    g.addColorStop(0.6, "rgba(160,215,100,0.35)");
    g.addColorStop(0.85, "rgba(60,120,50,0.35)");
    g.addColorStop(1, "rgba(60,120,50,0)");
    lctx.fillStyle = g;
    lctx.fillRect(hx - 15, hz - 15, 30, 30);
  }
  for (const s of streamLines()) strokeLine(lctx, s, STREAM_CUT_WIDTH + 5, "rgba(80,150,90,0.35)");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(lo, 0, 0, c.width, c.height);
  ctx.setTransform(PX_PER_M, 0, 0, PX_PER_M, -x0 * PX_PER_M, -z0 * PX_PER_M);

  for (let i = 0; i < 900; i++) {
    const x = x0 + rng() * wM;
    const z = z0 + rng() * hM;
    const r = range(rng, 0.8, 2.6);
    const g = ctx.createRadialGradient(x, z, 0, x, z, r);
    g.addColorStop(0, rng() < 0.65 ? "rgba(190,235,120,0.35)" : "rgba(80,150,55,0.25)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, z - r, r * 2, r * 2);
  }
  ctx.lineCap = "round";
  for (let i = 0; i < 90000; i++) {
    const x = x0 + rng() * wM;
    const z = z0 + rng() * hM;
    const t = rng();
    ctx.strokeStyle = t < 0.45 ? "rgba(70,140,45,0.26)" : t < 0.85 ? "rgba(215,245,140,0.32)" : "rgba(50,115,40,0.3)";
    ctx.lineWidth = 0.09;
    const l = range(rng, 0.2, 0.45);
    ctx.beginPath();
    ctx.moveTo(x, z);
    ctx.lineTo(x + range(rng, -0.12, 0.12), z - l);
    ctx.stroke();
  }

  for (let i = 0; i < 170; i++) {
    const cx = range(rng, minX, maxX);
    const cz = range(rng, minZ, maxZ);
    const spread = range(rng, 0.6, 1.6);
    for (let k = 0; k < 26; k++) {
      const x = cx + range(rng, -spread, spread);
      const z = cz + range(rng, -spread, spread);
      ctx.fillStyle = k % 9 === 0 ? "rgba(250,250,240,0.85)" : rng() < 0.5 ? "rgba(70,140,55,0.55)" : "rgba(95,165,70,0.5)";
      ctx.beginPath();
      ctx.arc(x, z, k % 9 === 0 ? 0.05 : range(rng, 0.08, 0.14), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const town = (): void => {
    ctx.fillStyle = "#cfb7a4";
    ctx.fillRect(56, z0 + 3, 48, -z0 - 3.4);
    ctx.strokeStyle = "rgba(120,90,75,0.45)";
    ctx.lineWidth = 0.06;
    for (let z = z0 + 3; z < -0.4; z += 0.6) {
      const off = (Math.round(z / 0.6) % 2) * 0.45;
      ctx.beginPath();
      ctx.moveTo(56, z);
      ctx.lineTo(104, z);
      ctx.stroke();
      for (let x = 56 + off; x < 104; x += 0.9) {
        ctx.beginPath();
        ctx.moveTo(x, z);
        ctx.lineTo(x, z + 0.6);
        ctx.stroke();
      }
    }
  };
  town();

  for (const f of map.fields) {
    const w = f.maxX - f.minX;
    const h = f.maxZ - f.minZ;
    ctx.fillStyle = "rgba(120,80,40,0.35)";
    ctx.beginPath();
    ctx.roundRect(f.minX - 0.6, f.minZ - 0.6, w + 1.2, h + 1.2, 1.2);
    ctx.fill();
    ctx.fillStyle = "#9a6538";
    ctx.beginPath();
    ctx.roundRect(f.minX, f.minZ, w, h, 0.8);
    ctx.fill();
    for (let z = f.minZ + 0.6; z < f.maxZ - 0.3; z += 1.2) {
      ctx.fillStyle = "#7c4c29";
      ctx.fillRect(f.minX + 0.4, z - 0.22, w - 0.8, 0.44);
      ctx.fillStyle = "rgba(200,150,95,0.55)";
      ctx.fillRect(f.minX + 0.4, z + 0.3, w - 0.8, 0.16);
    }
    for (let i = 0; i < w * h * 3; i++) {
      ctx.fillStyle = rng() < 0.5 ? "rgba(70,40,20,0.35)" : "rgba(220,170,110,0.35)";
      ctx.fillRect(range(rng, f.minX, f.maxX), range(rng, f.minZ, f.maxZ), 0.12, 0.12);
    }
  }

  {
    const h = HAY_FIELD;
    ctx.fillStyle = "rgba(150,120,50,0.4)";
    ctx.beginPath();
    ctx.roundRect(h.minX - 0.8, h.minZ - 0.8, h.maxX - h.minX + 1.6, h.maxZ - h.minZ + 1.6, 2);
    ctx.fill();
    ctx.fillStyle = "#e3bd5e";
    ctx.beginPath();
    ctx.roundRect(h.minX, h.minZ, h.maxX - h.minX, h.maxZ - h.minZ, 1.5);
    ctx.fill();
    for (let x = h.minX + 0.5; x < h.maxX - 0.3; x += 0.9) {
      ctx.fillStyle = "rgba(190,140,50,0.55)";
      ctx.fillRect(x, h.minZ + 0.4, 0.25, h.maxZ - h.minZ - 0.8);
      ctx.fillStyle = "rgba(255,236,160,0.55)";
      ctx.fillRect(x + 0.35, h.minZ + 0.4, 0.15, h.maxZ - h.minZ - 0.8);
    }
  }

  const worn = (x: number, z: number, r: number, a: number): void => {
    const g = ctx.createRadialGradient(x, z, 0, x, z, r);
    g.addColorStop(0, `rgba(185,135,80,${a})`);
    g.addColorStop(1, "rgba(185,135,80,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, z - r, r * 2, r * 2);
  };
  for (const gt of map.gates) worn(gt.pos[0], gt.pos[1], gt.width + 3, 0.75);
  for (const j of [[80, 36], [38, 38], [80, 56], [44, 62], [96, 34], [152, 72]]) worn(j[0], j[1], ROAD_WIDTH, 0.5);
  for (const b of map.buildings) worn(b.center[0], b.center[1] + b.size[1] / 2 + 1, 4, 0.55);
  worn(map.landmarks.goblin_camp.center[0], map.landmarks.goblin_camp.center[1], map.landmarks.goblin_camp.radius, 0.6);

  ctx.lineCap = "butt";
  for (const w of map.walls) {
    for (const [width, a] of [[3.2, 0.12], [1.8, 0.2]] as [number, number][]) {
      ctx.strokeStyle = `rgba(40,80,30,${a})`;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(w.from[0], w.from[1]);
      ctx.lineTo(w.to[0], w.to[1]);
      ctx.stroke();
    }
  }
  for (const b of map.buildings) {
    ctx.fillStyle = "rgba(40,70,30,0.22)";
    ctx.beginPath();
    ctx.roundRect(b.center[0] - b.size[0] / 2 - 0.8, b.center[1] - b.size[1] / 2 - 0.8, b.size[0] + 1.6, b.size[1] + 1.6, 1.5);
    ctx.fill();
  }

  const roads = roadLines();
  for (const r of roads) strokeLine(ctx, r, ROAD_WIDTH + 1.4, "rgba(110,140,60,0.35)");
  for (const r of roads) strokeLine(ctx, r, ROAD_WIDTH + 0.6, "rgba(150,100,55,0.75)");
  for (const r of roads) strokeLine(ctx, r, ROAD_WIDTH, "#a9743f");
  for (const r of roads) strokeLine(ctx, r, ROAD_WIDTH - 0.5, "#c08a52");
  for (const r of roads) strokeLine(ctx, r, ROAD_WIDTH - 1.1, "#cf9c62");
  for (const r of roads) strokeLine(ctx, r, ROAD_WIDTH - 2.6, "rgba(222,178,118,0.7)");
  for (const r of roads) {
    for (let i = 0; i < r.length; i++) {
      for (let k = 0; k < 5; k++) {
        const a = rng() * Math.PI * 2;
        const d = rng() * (ROAD_WIDTH / 2 - 0.2);
        const big = rng() < 0.25;
        ctx.fillStyle = rng() < 0.4 ? "rgba(150,105,60,0.28)" : "rgba(245,215,165,0.35)";
        ctx.beginPath();
        ctx.ellipse(r[i][0] + Math.cos(a) * d, r[i][1] + Math.sin(a) * d, big ? 0.35 : 0.1, big ? 0.22 : 0.07, a, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const streams = streamLines();
  const pond = pondShape();
  const pondPath = (grow: number): void => {
    ctx.beginPath();
    ctx.roundRect(pond.minX - grow, pond.minZ - grow, pond.maxX - pond.minX + grow * 2, pond.maxZ - pond.minZ + grow * 2, 4 + grow);
  };
  for (const s of streams) strokeLine(ctx, s, STREAM_CUT_WIDTH + 2.2, "rgba(70,120,60,0.55)");
  for (const s of streams) strokeLine(ctx, s, STREAM_CUT_WIDTH + 1.4, "rgba(80,95,55,0.6)");
  for (const s of streams) strokeLine(ctx, s, STREAM_CUT_WIDTH + 0.7, "#5f4a33");
  ctx.fillStyle = "rgba(70,120,60,0.55)";
  pondPath(1.1);
  ctx.fill();
  ctx.fillStyle = "#7d5a36";
  pondPath(0.5);
  ctx.fill();

  ctx.globalCompositeOperation = "destination-out";
  for (const s of streams) strokeLine(ctx, s, STREAM_CUT_WIDTH, "#000");
  ctx.fillStyle = "#000";
  pondPath(0);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // Mip levels average the edge too, so the border must be wide enough to stay grass at a distance.
  ctx.strokeStyle = "#97d257";
  ctx.lineWidth = 48;
  ctx.strokeRect(0, 0, c.width, c.height);
  return c;
}

const DETAIL_TILE_M = 2;

/** Grayscale-around-mid detail: R holds grass blades, G holds dirt grit. Linear data, not colour. */
function detailTexture(): THREE.CanvasTexture {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2d canvas unavailable");
  ctx.fillStyle = "rgb(128,128,128)";
  ctx.fillRect(0, 0, S, S);
  const rng = makeRng(505);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  const wrap = (fn: (ox: number, oy: number) => void): void => {
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) fn(ox, oy);
  };
  for (let i = 0; i < 2600; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const l = range(rng, 14, 34);
    const lean = range(rng, -8, 8);
    const v = Math.round(range(rng, 14, 40));
    ctx.strokeStyle = `rgb(${v},0,0)`;
    ctx.lineWidth = range(rng, 3, 5);
    wrap((ox, oy) => {
      ctx.beginPath();
      ctx.moveTo(x + ox, y + oy);
      ctx.lineTo(x + ox + lean, y + oy - l);
      ctx.stroke();
    });
  }
  for (let i = 0; i < 900; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = range(rng, 1.5, 5);
    const v = Math.round(range(rng, 12, 40));
    ctx.fillStyle = `rgb(0,${v},0)`;
    wrap((ox, oy) => {
      ctx.beginPath();
      ctx.ellipse(x + ox, y + oy, r * 1.3, r, rng() * 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  ctx.globalCompositeOperation = "difference";
  for (let i = 0; i < 2600; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const l = range(rng, 12, 28);
    const v = Math.round(range(rng, 20, 50));
    ctx.strokeStyle = `rgb(${v},0,0)`;
    ctx.lineWidth = range(rng, 3, 4.5);
    const lean = range(rng, -5, 5);
    wrap((ox, oy) => {
      ctx.beginPath();
      ctx.moveTo(x + ox, y + oy);
      ctx.lineTo(x + ox + lean, y + oy - l);
      ctx.stroke();
    });
  }
  for (let i = 0; i < 1400; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = range(rng, 1, 4);
    const v = Math.round(range(rng, 14, 45));
    ctx.fillStyle = `rgb(0,${v},0)`;
    wrap((ox, oy) => {
      ctx.beginPath();
      ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Multiplies a tiled close-up detail into the 10 px/m ground map; grass or grit is chosen by how green the base is. */
function addGroundDetail(mat: THREE.MeshToonMaterial): void {
  const detail = detailTexture();
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uDetail = { value: detail };
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", "varying vec2 vDetailUv;\nvoid main() {")
      .replace("#include <begin_vertex>", `#include <begin_vertex>\nvDetailUv = position.xz / ${DETAIL_TILE_M.toFixed(1)};`);
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", "uniform sampler2D uDetail;\nvarying vec2 vDetailUv;\nvoid main() {")
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        vec2 det = texture2D(uDetail, vDetailUv).rg * 2.0;
        float grassy = smoothstep(0.02, 0.14, diffuseColor.g - max(diffuseColor.r, diffuseColor.b));
        diffuseColor.rgb *= mix(mix(1.0, det.g, 0.6), det.r, grassy);`,
      );
  };
  mat.customProgramCacheKey = () => "ground-detail";
}

export function buildGround(): THREE.Mesh {
  const { minX, maxX, minZ, maxZ } = map.bounds;
  const w = maxX - minX + APRON * 2;
  const h = maxZ - minZ + APRON * 2;
  const geo = new THREE.PlaneGeometry(w, h, Math.round(w / 8), Math.round(h / 8));
  geo.rotateX(-Math.PI / 2);
  geo.translate((minX + maxX) / 2, 0, (minZ + maxZ) / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const col = new Float32Array(pos.count * 3);
  const cx0 = minX - CANVAS_MARGIN;
  const cz0 = minZ - CANVAS_MARGIN;
  const cw = maxX - minX + CANVAS_MARGIN * 2;
  const ch = maxZ - minZ + CANVAS_MARGIN * 2;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    uv.setXY(i, (x - cx0) / cw, 1 - (z - cz0) / ch);
    const out = Math.max(minX - x, x - maxX, minZ - z, z - maxZ, 0);
    const n = Math.sin(x * 0.11) * Math.cos(z * 0.09) + Math.sin(x * 0.05 + z * 0.07) * 0.6;
    const fade = THREE.MathUtils.smoothstep(out, 12, 40);
    const isTown = z < -1 && x > 40 && x < 120;
    pos.setY(i, isTown ? 0 : fade * (1.6 + n * 1.4));
    const tint = 1 + n * 0.08 * THREE.MathUtils.smoothstep(out, 0, 20);
    col.set([tint, tint, tint * 0.97], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const tex = new THREE.CanvasTexture(paintGround());
  tex.colorSpace = THREE.SRGBColorSpace;
  // three clamps this to the device maximum; without it roads smear at the 18 degree gameplay pitch.
  tex.anisotropy = 8;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const mat = toonMaterial(0xffffff, { map: tex });
  mat.vertexColors = true;
  mat.alphaTest = 0.5;
  addGroundDetail(mat);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "ground";
  mesh.receiveShadow = true;
  return mesh;
}
