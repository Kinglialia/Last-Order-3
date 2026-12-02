import { roadLines } from "./ground";
import { map, type Vec2 } from "./mapData";
import { polysDist, segDist } from "./util";

/** Solid decor has no collision, so it keeps this far from every walk line the courier or a Goblin uses. */
export const PATH_CLEAR = 4;
export const ENEMY_CLEAR = 9;
/** G01 flees 13 m West from the stone gate; a 3 m corridor along that line stays open. */
export const FLEE_LINE: [Vec2, Vec2] = [[46, 44], [33, 44]];
export const FLEE_HALF = 1.5;

const RAW_PATHS = Object.values(map.paths);
let smoothPaths: Vec2[][] | null = null;

/**
 * Metres of free space left around a solid piece of footprint radius `r` centred at (x, z); below zero it blocks a walk line.
 * The smoothed road lines count too, because the painted road bends away from the raw polyline between data points.
 */
export function solidClearance(x: number, z: number, r: number, pathClear = PATH_CLEAR): number {
  smoothPaths ??= roadLines();
  let d = Math.min(polysDist(x, z, RAW_PATHS), polysDist(x, z, smoothPaths)) - pathClear;
  for (const e of map.enemies) d = Math.min(d, Math.hypot(x - e.anchor[0], z - e.anchor[1]) - ENEMY_CLEAR);
  d = Math.min(d, segDist(x, z, FLEE_LINE[0], FLEE_LINE[1]) - FLEE_HALF);
  return d - r;
}

export const solidOk = (x: number, z: number, r: number): boolean => solidClearance(x, z, r) >= 0;

/** Story props sit at least this far off every path polyline, as the owner set; boulders, bushes and fences keep PATH_CLEAR. */
export const PROP_PATH_CLEAR = 3;
