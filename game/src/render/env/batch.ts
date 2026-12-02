import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { addOutline, toonMaterial } from "../toon";
import {
  clothTexture,
  plasterTimberTexture,
  rockTexture,
  roofTexture,
  stoneBlocksTexture,
  woodTexture,
} from "./textures";
import { prepare } from "./util";

export type MatKey = "plain" | "stone" | "townStone" | "rock" | "wood" | "roof" | "plaster" | "cloth";

/** World metres covered by one repeat of each texture under box projection. */
const UV_SCALE: Record<MatKey, number> = {
  plain: 0,
  stone: 2.4,
  townStone: 3.2,
  rock: 1.6,
  wood: 1.4,
  roof: 1.8,
  plaster: 2.6,
  cloth: 2.0,
};

/** Atlas slot per textured key; -1 means vertex colour only. */
const TILE: Record<MatKey, number> = { plain: -1, stone: 0, townStone: 1, rock: 2, wood: 3, roof: 4, plaster: 5, cloth: 6 };
const ATLAS_COLS = 4;
const ATLAS_ROWS = 2;
const ATLAS_TILE_PX = 256;

/** `plain` serves instanced scatter; `atlas` serves every batched part, textured or not, in one draw per cell. */
export interface Materials { plain: THREE.MeshToonMaterial; atlas: THREE.MeshToonMaterial }

function buildAtlas(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = ATLAS_COLS * ATLAS_TILE_PX;
  c.height = ATLAS_ROWS * ATLAS_TILE_PX;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2d canvas unavailable");
  const sources: [number, THREE.CanvasTexture][] = [
    [TILE.stone, stoneBlocksTexture(1, ["#cfc6b6", "#bdb3a2", "#d9d1c2", "#b0a796"], "#6f6456")],
    [TILE.townStone, stoneBlocksTexture(2, ["#f0d2b0", "#e6c3a0", "#f5dcc0", "#dcb894"], "#a77f62")],
    [TILE.rock, rockTexture()],
    [TILE.wood, woodTexture()],
    [TILE.roof, roofTexture()],
    [TILE.plaster, plasterTimberTexture()],
    [TILE.cloth, clothTexture()],
  ];
  for (const [tile, tex] of sources) {
    // Canvas rows run top-down while UV rows run bottom-up, so row 0 of the shader is the bottom canvas row.
    const col = tile % ATLAS_COLS;
    const row = ATLAS_ROWS - 1 - Math.floor(tile / ATLAS_COLS);
    ctx.drawImage(tex.image as HTMLCanvasElement, col * ATLAS_TILE_PX, row * ATLAS_TILE_PX, ATLAS_TILE_PX, ATLAS_TILE_PX);
    tex.dispose();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Repeats a tile of the atlas with fract(); textureGrad keeps mip selection from the unwrapped UV, so tile seams do not flash. */
function atlasMaterial(): THREE.MeshToonMaterial {
  const m = toonMaterial(0xffffff, { map: buildAtlas() });
  m.vertexColors = true;
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", "attribute float atlasTile;\nvarying float vTile;\nvoid main() {\nvTile = atlasTile;");
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", "varying float vTile;\nvoid main() {")
      .replace(
        "#include <map_fragment>",
        `if (vTile >= 0.0) {
          vec2 grid = vec2(${ATLAS_COLS.toFixed(1)}, ${ATLAS_ROWS.toFixed(1)});
          vec2 cell = vec2(mod(vTile, grid.x), floor(vTile / grid.x));
          float pad = 1.5 / ${ATLAS_TILE_PX.toFixed(1)};
          vec2 local = pad + fract(vMapUv) * (1.0 - 2.0 * pad);
          vec4 sampledDiffuseColor = textureGrad(map, (cell + local) / grid, dFdx(vMapUv) / grid, dFdy(vMapUv) / grid);
          diffuseColor *= sampledDiffuseColor;
        }`,
      );
  };
  m.customProgramCacheKey = () => "env-atlas";
  return m;
}

export function createMaterials(): Materials {
  const plain = toonMaterial(0xffffff);
  plain.vertexColors = true;
  return { plain, atlas: atlasMaterial() };
}

interface Bucket { geos: THREE.BufferGeometry[] }

/**
 * Collects static parts and merges them into one atlas mesh per map cell.
 * Cells keep frustum culling useful for both the view and the shadow camera.
 */
export class Batch {
  private buckets = new Map<string, Bucket>();
  private readonly box = new THREE.Box3();
  private readonly center = new THREE.Vector3();

  constructor(private readonly cellSize = 40) {}

  add(key: MatKey, geo: THREE.BufferGeometry, color: THREE.ColorRepresentation, matrix?: THREE.Matrix4, keepNormals = false): void {
    const g = prepare(geo, color, matrix, UV_SCALE[key], TILE[key], keepNormals);
    this.box.setFromBufferAttribute(g.attributes.position as THREE.BufferAttribute).getCenter(this.center);
    const cell = `${Math.floor(this.center.x / this.cellSize)},${Math.floor(this.center.z / this.cellSize)}`;
    const id = `batch|${cell}`;
    let b = this.buckets.get(id);
    if (!b) {
      b = { geos: [] };
      this.buckets.set(id, b);
    }
    b.geos.push(g);
  }

  build(parent: THREE.Object3D, mats: Materials, opts: { castShadow: boolean; outline: number }): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    for (const [id, b] of this.buckets) {
      const merged = mergeGeometries(b.geos, false);
      if (!merged) throw new Error(`merge failed for ${id}`);
      for (const g of b.geos) g.dispose();
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, mats.atlas);
      mesh.name = id;
      mesh.castShadow = opts.castShadow;
      mesh.receiveShadow = true;
      if (opts.outline > 0) addOutline(mesh, opts.outline);
      parent.add(mesh);
      out.push(mesh);
    }
    this.buckets.clear();
    return out;
  }
}
