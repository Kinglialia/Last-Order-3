# Model and animation sources

| File | Part | Source | License |
|---|---|---|---|
| `courier_v5_7000.glb` | Mesh, texture, rig | Owner's courier model (`art_style_concepts/output/courier/rig/`) | Owner |
| `courier_v5_7000.glb` | Clips `Idle_Loop`, `Walk_Loop`, `Jog_Fwd_Loop`, `Sprint_Loop`, `Roll`, `Hit_Chest`, `PickUp_Table`, `Death01`, `Throw` | Quaternius Universal Animation Library | CC0 |
| `courier_v5_7000_kaykit.glb` | Same mesh and rig, plus clips `KK_*` | KayKit Adventurers Character Pack 1.0 by Kay Lousberg, file `Rogue.glb`, from https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0 | CC0 |

The game loads `courier_v5_7000_kaykit.glb`. The older file stays as a fallback.

The arms in `KK_Walk`, `KK_Run` and `KK_Run_B` do not come from KayKit. The KayKit arms stay almost still in those clips, so `retarget_kaykit.py` generates an arm swing at the stride phase of the legs.

To rebuild the KayKit file, download `Rogue.glb` from the pack and run:

```bash
blender --background --python game/tools/retarget_kaykit.py -- game/public/models/courier_v5_7000.glb Rogue.glb game/public/models/courier_v5_7000_kaykit.glb
```

The owner said on 2026-12-02 that this build is a non-commercial test. Check every license again before a commercial release.
