# Intent: D01 web slice

## Problem

The game has a full design set but no playable build. The owner said: "Em làm bằng threejs chạy trên web trước đi, okie mình sẽ port sang godot sau", and "anh cầm game ngon, đẹp, chạy mượt". Art must match the concept art as closely as possible.

## Outcome

A player opens one web page on a phone or a desktop and plays order D01 "Cú ném đầu tiên" of map M1 from the town gate to customer N01.

- The courier (model `courier_v5_7000.glb`) runs with a touch joystick or WASD under the BACK camera.
- The tomato button throws with the four beats of `THROW_FEEL_01`. Goblin G01 blocks the stone gate, takes Fear, and runs.
- The player can also pass G01 with no fruit, as Map M1 section 10 describes.
- The Action button delivers the parcel to N01 and pays the D01 reward once.
- `npm test` passes. The tests state the design rules, with section references.
- Screenshots match the M1 concept. The frame rate is measured and reported.

## Surfaces

- Players: one static web page (`game/dist`).
- The later Godot port: `game/src/sim` and `game/data` are the parts to port line by line.
- Designers: `game/data/balance.json` and `game/data/map_m1.json` hold every number.

## Constraints

- GDD 16.3 and 16.4: every gameplay number comes from config. Config keys match Balance Master keys. Code names are English. UI text is Vietnamese.
- `game/src/sim` does not import three.js or touch the DOM. It runs at a fixed 60 ticks per second.
- Characters use models when a model exists. Everything else is built in code.
- Monsters are wild animals or monsters, never livestock.
- Placeholders go in `game/PLACEHOLDER_REGISTRY.md`.

## Out of scope

- Dash. D01 unlocks it on delivery, so the next milestone adds it.
- The town, the order board, save and load, audio.
- Orders D02 to D06, bees, boars, the squirrel, and the 17 other monsters. G02A and G02B stand at their gap because D01 shows them from far.
- Terrain height. The lookout hill is drawn but the ground is flat.
- Enemy pathfinding. Goblins steer straight and slide along walls.
- The floor-height rules of the camera document (section 3.2), foliage arm rules, and the dev camera modes.
- Tap on a monster to choose a target, and the on-screen test for targets.

## Decisions

The owner decided:

- three.js on the web first, Godot later.
- Characters use models. The rest is code.
- "Decide everything yourself" for the remaining choices.
- The courier must not feel heavy, and the player must be able to turn the camera by hand (2026-12-02, after the first play). GDD 13 gives the release camera no manual turn, so this is a change to the control scheme that the owner asked for. A drag on the right half of the screen turns the view. The numbers are in `balance.json` `CAMERA_MANUAL` and are not in the Balance Master yet.

Claude decided:

- First milestone is order D01 on map M1.
- Stack: Vite, TypeScript, three.js, Vitest.
- The rules live in a pure simulation layer so the Godot port rewrites only the render layer.
- The BACK camera is a port of the playtested algorithm in `Camera design docs/Thiet_ke_camera_Chuyen_Hang_Cuoi.md`.
- The build starts at `SPAWN_FROM_TOWN` with the D01 parcel and 3 tomatoes, because the town is not built.
- G01, G02A, G02B and N01 are procedural stand-ins until models exist.
- Level data that the Map Spec does not give is marked `_assumed` in `map_m1.json`: the garden wall polygon, wall heights, and the town wall.
- Walls lower than 2.5 m do not pull the camera in. Walls of 1.4 m or more block sight. These two thresholds are code constants in `world.ts`, not Balance keys.
- A wild tomato pick is a 1 s action that a move or a hit cancels (`INTERACT_01.harvest_action_duration`). The pick radius reuses `delivery_interaction_radius`, because the design names no pick radius.
- A Goblin that sees the courier again from its search shows the alert and waits `initial_alert_duration` again.
- A Goblin that cannot reach its anchor for `look_around_before_return` goes back on guard where it stands.
- After the auto-approach reaches throw range, the courier stops at once. A slide would carry it into the 8 m detection radius.
- A death respawns the courier at the map spawn, because the town is not built.
- G01 faces West into its crate, with its back to the road, as the final play concept shows. Map M1 9.1 says East. Detection covers 360 degrees, so the rule result is the same.
- The auto-approach stops 2 cm outside the throw range. Throw range and Goblin detection radius are both 8 m, and the spec wants the first throw to land before G01 notices the courier.
- The art reference is `art_style_concepts/final/maps/1_meadow_play.png` and `1_meadow_overview.png`.

## Open questions

- The Goblin hit lands on distance alone (`melee_hit_distance`). GDD 6.1 locks the aim for the last 0.3 s, which implies a side dodge. That needs an attack arc, and the arc width needs a Balance key from the designer.
- These code constants decide rule results and have no Balance key yet: fruit hand height 1.2 m and body hit height 0.7 m, the 1.3 m height under which a fruit hits a body on its path, building height 4 m, the arrive distance 0.15 m, and the 2 cm range slack.
- Should the two wall thresholds and the pick duration become Balance keys? The owner or the designer decides.
- The map JSON holds only what D01 needs. The dike, the mill yard walls, the X = 92 wall and the weak fences of later orders are not in it yet.
- The willow island is about 3 m wide at X = 56 in the JSON stream lines, and `PATH_D03` runs over water there. Fix the stream lines when D03 is built.
- Frame rate on a real phone. This run measures on a desktop browser only, unless a device is connected.
