import * as THREE from "three";

const gradientMaps = new Map<number, THREE.DataTexture>();

function gradientMap(steps: number): THREE.DataTexture {
  const cached = gradientMaps.get(steps);
  if (cached) return cached;
  const data = new Uint8Array(steps * 4);
  for (let i = 0; i < steps; i++) {
    // The darkest band stays bright so shaded sides keep the warm morning look.
    const v = Math.round(255 * (0.58 + (0.42 * i) / (steps - 1)));
    data.set([v, v, v, 255], i * 4);
  }
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  gradientMaps.set(steps, tex);
  return tex;
}

export function toonMaterial(
  color: THREE.ColorRepresentation,
  opts: { map?: THREE.Texture; steps?: number; side?: THREE.Side } = {},
): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({
    color,
    map: opts.map ?? null,
    gradientMap: gradientMap(opts.steps ?? 3),
    side: opts.side ?? THREE.FrontSide,
  });
}

const outlineMaterials = new Map<string, THREE.MeshBasicMaterial>();

function outlineMaterial(thickness: number, color: THREE.ColorRepresentation): THREE.MeshBasicMaterial {
  const key = `${thickness}|${new THREE.Color(color).getHexString()}`;
  const cached = outlineMaterials.get(key);
  if (cached) return cached;
  const mat = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uOutline = { value: thickness };
    // The push edits `transformed` before skinning so skinned hulls follow the bones.
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", "uniform float uOutline;\nvoid main() {")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed += normalize(normal) * uOutline;");
  };
  mat.customProgramCacheKey = () => "toon-outline";
  outlineMaterials.set(key, mat);
  return mat;
}

export function addOutline(mesh: THREE.Mesh, thickness = 0.03, color: THREE.ColorRepresentation = 0x2a1d14): THREE.Mesh {
  const mat = outlineMaterial(thickness, color);
  let hull: THREE.Mesh;
  if (mesh instanceof THREE.SkinnedMesh) {
    const skinned = new THREE.SkinnedMesh(mesh.geometry, mat);
    skinned.bind(mesh.skeleton, mesh.bindMatrix);
    hull = skinned;
  } else {
    hull = new THREE.Mesh(mesh.geometry, mat);
  }
  hull.name = `${mesh.name}_outline`;
  hull.castShadow = false;
  hull.receiveShadow = false;
  hull.raycast = () => {};
  mesh.add(hull);
  return hull;
}
