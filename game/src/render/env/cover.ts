import * as THREE from "three";

/** A prepared template: non-indexed position, normal and colour, so copies can be written straight into one buffer. */
export type Template = THREE.BufferGeometry;

interface Copy { tpl: Template; m: THREE.Matrix4; tint: THREE.Color }

/**
 * Merges many small decor copies into one mesh per map cell.
 * The camera then culls the cover cell by cell at one draw each, where a map-wide InstancedMesh drew every copy in every view.
 */
export class CellMerge {
  private readonly cells = new Map<string, Copy[]>();
  private readonly p = new THREE.Vector3();

  constructor(private readonly cellSize: number) {}

  add(tpl: Template, m: THREE.Matrix4, tint: THREE.Color): void {
    this.p.setFromMatrixPosition(m);
    const key = `${Math.floor(this.p.x / this.cellSize)},${Math.floor(this.p.z / this.cellSize)}`;
    let list = this.cells.get(key);
    if (!list) {
      list = [];
      this.cells.set(key, list);
    }
    list.push({ tpl, m, tint });
  }

  /** With `hideBeyond`, a cell whose centre is farther than that from the camera is not drawn, for cover too small to read there. */
  build(parent: THREE.Object3D, mat: THREE.Material, name: string, hideBeyond?: number): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    const v = new THREE.Vector3();
    const nm = new THREE.Matrix3();
    for (const [key, list] of this.cells) {
      const [cx, cz] = key.split(",").map((k) => (Number(k) + 0.5) * this.cellSize);
      let count = 0;
      for (const c of list) count += c.tpl.attributes.position.count;
      const pos = new Float32Array(count * 3);
      const nrm = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      let o = 0;
      for (const c of list) {
        const tp = c.tpl.attributes.position;
        const tn = c.tpl.attributes.normal;
        const tc = c.tpl.attributes.color;
        nm.getNormalMatrix(c.m);
        for (let i = 0; i < tp.count; i++, o += 3) {
          v.fromBufferAttribute(tp, i).applyMatrix4(c.m);
          pos[o] = v.x - cx;
          pos[o + 1] = v.y;
          pos[o + 2] = v.z - cz;
          v.fromBufferAttribute(tn, i).applyMatrix3(nm).normalize();
          nrm[o] = v.x;
          nrm[o + 1] = v.y;
          nrm[o + 2] = v.z;
          col[o] = tc.getX(i) * c.tint.r;
          col[o + 1] = tc.getY(i) * c.tint.g;
          col[o + 2] = tc.getZ(i) * c.tint.b;
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.BufferAttribute(nrm, 3));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, mat);
      mesh.name = `${name}|${key}`;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.position.set(cx, 0, cz);
      if (hideBeyond === undefined) {
        parent.add(mesh);
      } else {
        const lod = new THREE.LOD();
        lod.name = mesh.name;
        lod.position.set(cx, 0, cz);
        mesh.position.set(0, 0, 0);
        lod.addLevel(mesh, 0);
        lod.addLevel(new THREE.Object3D(), hideBeyond);
        parent.add(lod);
      }
      out.push(mesh);
    }
    this.cells.clear();
    return out;
  }
}
