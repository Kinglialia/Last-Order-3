# Last Order 3: web build

A three.js build of order D01 "Cú ném đầu tiên" on map M1. The Godot port comes later.

## Run

```bash
npm install
npm run dev      # play at the printed address
npm test         # rule tests and the balance sync check
npm run build    # static files in dist/
```

Add `?stats` to the address to see the frame rate, draw calls and triangles.

## Controls

| Action | Touch | Keyboard |
|---|---|---|
| Run | Drag on the left half | W A S D or arrows |
| Throw a tomato | Tomato button | E or J |
| Deliver, pick | Action button | Q, K or Enter |
| Turn the camera | Drag on the right half | Z and C, or drag with the mouse |
| Camera behind, look back | Tap or hold 180° | F |

## Layout

- `data/balance.json`: every gameplay number. Keys match `design/02_Balance_Master_v2.md`. `tests/balance-sync.test.ts` fails when the two differ.
- `data/map_m1.json`: coordinates from `design/04_Map_M1_Dong_Co_v3.md`.
- `src/sim/`: the rules. No three.js and no DOM. Fixed 60 ticks per second. Port this folder to GDScript line by line.
- `src/render/`: three.js views, effects and the HUD. Rewrite this folder for Godot.
- `PLACEHOLDER_REGISTRY.md`: every stand-in.
- `../docs/intents/d01-web-slice.md`: the scope and the decisions.
