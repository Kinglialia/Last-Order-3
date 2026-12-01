import raw from "../../../data/map_m1.json";

export type Vec2 = [number, number];

export interface WallData { id: string; kind: "stone" | "town"; from: Vec2; to: Vec2; height: number }
export interface GateData {
  id: string;
  kind: "stone_arch" | "stone_gap" | "yard_gate" | "town_gate";
  pos: Vec2;
  axis: "x" | "z";
  width: number;
  open_flag?: string;
}
export interface BuildingData { id: string; kind: string; center: Vec2; size: Vec2 }
export interface BridgeData { id: string; from: Vec2; to: Vec2; width: number; broken: boolean }
export interface RectData { minX: number; maxX: number; minZ: number; maxZ: number }
export interface FieldData extends RectData { id: string; crop: string }

export interface MapData {
  bounds: RectData;
  spawn: { pos: Vec2 };
  paths: Record<string, Vec2[]>;
  stream: { width: number; centerline: Vec2[]; south_branch: Vec2[] };
  bridges: BridgeData[];
  walls: WallData[];
  gates: GateData[];
  buildings: BuildingData[];
  landmarks: {
    lookout_hill: { center: Vec2; radius: number; height: number };
    goblin_camp: { center: Vec2; radius: number };
    willow_island: RectData;
    lotus_pond: RectData;
  };
  fields: FieldData[];
  npcs: { id: string; pos: Vec2 }[];
  enemies: { id: string; anchor: Vec2 }[];
  resources: { id: string; kind: string; pos: Vec2 }[];
}

export const map = raw as unknown as MapData;
