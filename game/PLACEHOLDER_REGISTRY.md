# Placeholder registry

GDD 16.3 requires a record of every placeholder. Remove a row when the final asset or rule replaces it.

| Item | Where | What stands in | Replace with |
|---|---|---|---|
| Goblin G01, G02A, G02B | `src/render/characters.ts` `GoblinView` | Procedural mesh after `v8_monsters/1_meadow.png` | Approved Goblin model with rig and clips |
| N01 gardener | `src/render/characters.ts` `GardenerView` | Procedural mesh after `v9_npcs/3_meadow.png` | NPC model |
| Courier throw clip | `public/models/courier_v5_7000.glb`, clip `Throw` | Temporary clip from the Quaternius library | Final throw clip. Then set `THROW_RELEASE_FRACTION` to the release frame |
| Courier hit reaction | `CourierView.hurt` | Red flash | A hit clip |
| Courier deliver and pick motion | `CourierView.reach` | Clip `PickUp_Table`, upper body | Final clips |
| Status icons `!`, `?`, `!!` | `src/render/vfx.ts` | Text sprites | Icon art |
| HUD buttons, hearts, result card | `src/style.css` | CSS shapes | UI art (GDD 4.8 layout is not final) |
| Audio | none | No sound | SFX and music (GDD 15) |
| Town and order board | `src/sim/game.ts` constructor | The run starts at `SPAWN_FROM_TOWN` with the D01 parcel and 3 tomatoes | Town scene and CITY_DISPATCH_01 |
| Respawn point | `Game.hitPlayer` | Map spawn | Shared respawn point in town |
| Enemy movement | `src/sim/enemy.ts` `moveToward` | Straight steering with wall slide | Path finding on a nav mesh |
| Lookout hill height | `data/map_m1.json` `landmarks.lookout_hill` | Flat ground | A 2 m slope with camera floor rules (camera doc 3.2) |
| M1 map look | `src/render/env/` | Built after `v4_maps/1_meadow_overview.png`, which is not approved | Rebuild details after the owner approves a map concept |
