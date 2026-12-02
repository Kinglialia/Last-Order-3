import { describe, expect, it } from "vitest";
import mapJson from "../data/map_m1.json";
import { Game, GameEvent, InputFrame, NO_INPUT, TICK } from "../src/sim/game";
import { angleDifference, dist, headingOf, v2 } from "../src/sim/math";
import { MapData } from "../src/sim/world";

const map = mapJson as unknown as MapData;

function run(game: Game, seconds: number, input: (t: number) => InputFrame = () => NO_INPUT): GameEvent[] {
  const events: GameEvent[] = [];
  const ticks = Math.round(seconds / TICK);
  for (let i = 0; i < ticks; i++) events.push(...game.step(TICK, input(i * TICK)));
  return events;
}

const press = (key: "throwPressed" | "actionPressed") => (t: number): InputFrame => ({ ...NO_INPUT, [key]: t === 0 });
const stick = (x: number, y: number): (() => InputFrame) => () => ({ ...NO_INPUT, stick: { x, y } });

function gameAt(x: number, z: number): Game {
  const game = new Game(map);
  game.player.pos = v2(x, z);
  return game;
}

describe("courier movement (PLAYER_01)", () => {
  it("reaches run_speed at full stick and stops after release", () => {
    const game = new Game(map);
    run(game, 1, stick(0, -1));
    expect(game.player.speed).toBeCloseTo(5.5, 5);
    run(game, 0.5);
    expect(game.player.speed).toBe(0);
  });

  it("starts at min_run_speed just above the deadzone, so a light touch still moves", () => {
    const game = new Game(map);
    run(game, 1, stick(0, -0.16));
    expect(game.player.speed).toBeGreaterThan(2);
    expect(game.player.speed).toBeLessThan(2.1);
  });
});

describe("stone gate GATE_STONE_01 (Map M1 8.3)", () => {
  it("is closed by the body of G01: no point of the 2.0 m opening fits the courier", () => {
    const game = new Game(map);
    const g01 = game.enemy("G01")!;
    for (let z = 43; z <= 45; z += 0.05) {
      expect(game.world.isFree(v2(46, z), game.balance.PLAYER_01.body_radius, [g01.body]), `z=${z.toFixed(2)}`).toBe(false);
    }
  });

  it("lets the courier through once G01 has left", () => {
    const game = new Game(map);
    for (const z of [43.4, 44, 44.6]) {
      expect(game.world.isFree(v2(46, z), game.balance.PLAYER_01.body_radius, []), `z=${z}`).toBe(true);
    }
  });
});

describe("the first throw of D01 (Map M1 section 10, GDD 3.5)", () => {
  it("walks the last 2 m from OBS_G01, throws one tomato, and Fear clears the gate", () => {
    const game = gameAt(56, 44);
    const g01 = game.enemy("G01")!;
    const events = run(game, 1.5, press("throwPressed"));

    expect(events.some((e) => e.type === "throw_released")).toBe(true);
    expect(events.some((e) => e.type === "enemy_alert"), "G01 must not notice the courier before the fruit lands").toBe(false);
    expect(game.tomatoes).toBe(2);
    expect(dist(game.player.pos, g01.anchor)).toBeLessThanOrEqual(8.02);
    expect(dist(game.player.pos, v2(56, 44))).toBeLessThanOrEqual(2.2);
    expect(events.some((e) => e.type === "fruit_hit" && e.targetId === "G01")).toBe(true);

    run(game, 3.5);
    const fled = dist(g01.pos, g01.anchor);
    expect(fled).toBeGreaterThan(12);
    expect(fled).toBeLessThan(13.5);
    expect(g01.pos.x).toBeLessThan(g01.anchor.x);
    expect(["look_around", "return"]).toContain(g01.state);
  });

  it("does not detect the courier again while it walks home", () => {
    const game = gameAt(56, 44);
    const g01 = game.enemy("G01")!;
    run(game, 5, press("throwPressed"));
    game.player.pos = v2(40, 44);
    const events = run(game, 2);
    expect(g01.state).toBe("return");
    expect(events.some((e) => e.type === "enemy_alert")).toBe(false);
  });

  it("always hits a running target, and the flight time is fixed at release", () => {
    const game = gameAt(54, 44);
    const first = run(game, 1.2, press("throwPressed"));
    expect(first.filter((e) => e.type === "fruit_hit")).toHaveLength(1);
    run(game, 1);
    expect(game.enemy("G01")!.state).toBe("fear_flee");

    game.player.pos = v2(game.enemy("G01")!.pos.x + 7, 44);
    const releaseRange = 7;
    const events: { type: string; at: number }[] = [];
    for (let i = 0; i < 90; i++) {
      const input = i === 0 ? press("throwPressed")(0) : NO_INPUT;
      for (const e of game.step(TICK, input)) events.push({ type: e.type, at: game.time });
    }
    const released = events.find((e) => e.type === "throw_released")!;
    const hit = events.find((e) => e.type === "fruit_hit")!;
    expect(hit).toBeDefined();
    const expected = (releaseRange + 5 * 0.35) / 14;
    expect(hit.at - released.at).toBeCloseTo(expected, 1);
  });

  it("refuses to throw with no fruit and spends nothing", () => {
    const game = gameAt(54, 44);
    game.tomatoes = 0;
    const events = run(game, 0.5, press("throwPressed"));
    expect(events).toContainEqual({ type: "throw_denied", reason: "no_fruit" });
    expect(game.swing).toBeNull();
  });

  it("refuses to throw at a goblin hidden behind the garden wall", () => {
    const game = gameAt(50, 50);
    game.enemy("G01")!.pos = v2(40, 50);
    const events = run(game, 0.1, press("throwPressed"));
    expect(events).toContainEqual({ type: "throw_denied", reason: "no_target" });
    expect(game.tomatoes).toBe(3);
  });
});

describe("auto-approach limits (GDD 3.5.1)", () => {
  it("stops at the 2 m path limit when the target is still out of range, and G01 does not notice", () => {
    const game = gameAt(56.5, 44);
    const events = run(game, 2, press("throwPressed"));
    expect(events).toContainEqual({ type: "throw_denied", reason: "too_far" });
    expect(dist(game.player.pos, v2(56.5, 44))).toBeLessThanOrEqual(2.01);
    expect(events.some((e) => e.type === "enemy_alert")).toBe(false);
    expect(game.tomatoes).toBe(3);
  });

  it("does not restart its limits when the player taps again", () => {
    const game = gameAt(56.9, 44);
    run(game, 3, (t) => ({ ...NO_INPUT, throwPressed: Math.round(t / TICK) % 12 === 0 && t < 0.6 }));
    expect(dist(game.player.pos, v2(56.9, 44))).toBeLessThanOrEqual(2.01);
  });

  it("reports too far when the stick is held, because the stick cancels an approach", () => {
    const game = gameAt(56, 44);
    const events = game.step(TICK, { ...NO_INPUT, stick: { x: 0, y: 1 }, throwPressed: true });
    expect(events).toContainEqual({ type: "throw_denied", reason: "too_far" });
  });
});

describe("throw queue and hitstop (GDD 3.5.3, THROW_FEEL_01)", () => {
  it("refuses to queue a second throw when the last tomato is already in the hand", () => {
    const game = gameAt(54, 44);
    game.tomatoes = 1;
    run(game, 0.1, press("throwPressed"));
    const events = run(game, 0.1, press("throwPressed"));
    expect(events).toContainEqual({ type: "throw_denied", reason: "no_fruit" });
    expect(game.pending).toBeNull();
  });

  it("keeps a press made during the hitstop and acts on it afterwards", () => {
    const game = gameAt(54, 44);
    let frozen = false;
    const events: GameEvent[] = [];
    for (let i = 0; i < 200; i++) {
      const pressNow = game.hitstop > 0 && !frozen;
      if (pressNow) frozen = true;
      events.push(...game.step(TICK, { ...NO_INPUT, throwPressed: pressNow || i === 0 }));
    }
    expect(frozen).toBe(true);
    expect(events.filter((e) => e.type === "throw_started")).toHaveLength(2);
  });
});

describe("respawn (GDD 13.6)", () => {
  it("cuts the camera to behind the courier at the spawn and aligns the input frame", () => {
    const game = gameAt(53, 44);
    game.player.hearts = 0.5;
    const events: GameEvent[] = [];
    let cut = false;
    for (let i = 0; i < 60 * 8 && !cut; i++) {
      const step = game.step(TICK, NO_INPUT);
      events.push(...step);
      if (step.some((e) => e.type === "player_died")) cut = game.cameraPose.cut;
    }
    expect(events.some((e) => e.type === "player_died")).toBe(true);
    expect(cut).toBe(true);
    expect(game.player.hearts).toBe(3);
    expect(game.carrying).toBe("D01");
    expect(Math.abs(angleDifference(game.cameraPose.yaw, game.player.inputYaw))).toBeLessThan(0.01);
    const p = game.cameraPose.position;
    expect(Math.hypot(p.x - game.player.pos.x, p.z - game.player.pos.z)).toBeLessThan(6);
  });
});

describe("Goblin G01 without fruit (Map M1 D01, the free solution)", () => {
  it("alerts for 1 s, winds up at 1.8 m, and misses a courier who runs on", () => {
    const game = gameAt(53, 44);
    const g01 = game.enemy("G01")!;
    const events: GameEvent[] = [];
    let windupSeen = false;
    for (let i = 0; i < 60 * 6 && !events.some((e) => e.type === "enemy_attack"); i++) {
      const input = windupSeen ? stick(-1, 0)() : NO_INPUT;
      const step = game.step(TICK, input);
      if (step.some((e) => e.type === "enemy_windup")) windupSeen = true;
      events.push(...step);
    }
    expect(events[0]).toEqual({ type: "enemy_alert", id: "G01" });
    expect(events).toContainEqual({ type: "enemy_attack", id: "G01", hit: false });
    expect(game.player.hearts).toBe(3);
    expect(g01.state).toBe("recovery");
  });

  it("costs half a heart and cancels the swing when the hit lands before release", () => {
    const game = gameAt(53, 44);
    const events: GameEvent[] = [];
    for (let i = 0; i < 60 * 6 && !events.some((e) => e.type === "player_hit"); i++) {
      const windingUp = game.enemy("G01")!.state === "windup" && game.enemy("G01")!.stateTime > 0.5;
      events.push(...game.step(TICK, { ...NO_INPUT, throwPressed: windingUp && !game.swing }));
    }
    expect(game.player.hearts).toBe(2.5);
    expect(game.swing).toBeNull();
    expect(game.tomatoes).toBe(3);
  });

  it("goes back on guard even when the courier stands on its anchor", () => {
    const game = gameAt(56, 44);
    const g01 = game.enemy("G01")!;
    run(game, 5.5, press("throwPressed"));
    game.player.pos = v2(46, 44);
    run(game, 12);
    expect(g01.state).not.toBe("return");
  });

  it("gives up at the edge of its 10 m zone and walks home", () => {
    const game = gameAt(53, 44);
    run(game, 1.1);
    game.player.pos = v2(60, 44);
    run(game, 6, stick(-1, 0));
    const g01 = game.enemy("G01")!;
    expect(["look_around", "return", "idle"]).toContain(g01.state);
    expect(dist(g01.pos, g01.anchor)).toBeLessThan(12);
  });
});

describe("delivery to N01 (GDD 12.3, DELIVERY_01)", () => {
  it("commits after 0.6 s of standing still and pays D01 once", () => {
    const game = gameAt(8, 61);
    expect(game.actionContext()).toEqual({ kind: "deliver", refId: "N01" });
    const early = run(game, 0.5, press("actionPressed"));
    expect(early.some((e) => e.type === "delivered")).toBe(false);
    const done = run(game, 0.2);
    expect(done).toContainEqual({ type: "delivered", order: "D01", gold: 20, xp: 10 });
    expect(game.flags.has("shortcut_D01_open")).toBe(true);
    expect(game.flags.has("dash_unlocked")).toBe(true);

    run(game, 1, press("actionPressed"));
    expect(game.gold).toBe(20);
    expect(game.xp).toBe(10);
    expect(game.carrying).toBeNull();
  });

  it("cancels when the courier moves, and keeps the parcel", () => {
    const game = gameAt(8, 61);
    run(game, 0.3, press("actionPressed"));
    const events = run(game, 0.5, stick(0, 1));
    expect(events).toContainEqual({ type: "action_cancelled" });
    expect(game.carrying).toBe("D01");
    expect(game.gold).toBe(0);
  });

  it("opens SHORTCUT_D01 only after the delivery", () => {
    const game = gameAt(8, 61);
    const gate = v2(14, 62);
    expect(dist(gate, game.world.resolve(gate, 0.35))).toBeGreaterThan(0.1);
    run(game, 1, press("actionPressed"));
    expect(dist(gate, game.world.resolve(gate, 0.35))).toBe(0);
  });
});

describe("wild tomato RES_M1_TOMATO_01", () => {
  it("gives wild_pick_yield tomatoes once, after the 1 s harvest action (INTERACT_01)", () => {
    const game = gameAt(32, 45);
    run(game, 0.9, press("actionPressed"));
    expect(game.tomatoes).toBe(3);
    run(game, 0.2);
    expect(game.tomatoes).toBe(5);
    run(game, 1.5, press("actionPressed"));
    expect(game.tomatoes).toBe(5);
  });

  it("cancels the harvest when the courier moves", () => {
    const game = gameAt(32, 45);
    run(game, 0.5, press("actionPressed"));
    run(game, 1, stick(0, 1));
    expect(game.tomatoes).toBe(3);
    expect(game.resources[0].full).toBe(true);
  });
});

describe("BACK camera (GDD 13, CAMERA_01)", () => {
  it("stays still while the courier stands", () => {
    const game = new Game(map);
    const yaw = game.cameraPose.yaw;
    run(game, 3);
    expect(game.cameraPose.yaw).toBe(yaw);
  });

  it("keeps the courier running straight while it turns, and never turns faster than 40 deg/s", () => {
    const game = gameAt(80, 40);
    run(game, 0.3);
    let last = game.cameraPose.yaw;
    let maxRate = 0;
    let heading0: number | null = null;
    let total = 0;
    for (let i = 0; i < 60 * 4; i++) {
      game.step(TICK, stick(1, 0)());
      const d = angleDifference(last, game.cameraPose.yaw);
      maxRate = Math.max(maxRate, Math.abs(d) / TICK);
      total += d;
      last = game.cameraPose.yaw;
      if (i === 30) heading0 = headingOf(game.player.vel);
    }
    expect(Math.abs(total)).toBeGreaterThan(0.5);
    expect(maxRate).toBeLessThanOrEqual((40 * Math.PI) / 180 + 1e-6);
    expect(Math.abs(angleDifference(heading0!, headingOf(game.player.vel)))).toBeLessThan((1 * Math.PI) / 180);
  });

  it("turns by hand at once, and the automatic turn waits 1.2 s before it takes over again", () => {
    const game = gameAt(80, 40);
    run(game, 0.3);
    const yaw = game.cameraPose.yaw;
    game.step(TICK, { ...NO_INPUT, lookYaw: 0.5 });
    expect(angleDifference(yaw, game.cameraPose.yaw)).toBeCloseTo(0.5, 5);
    const held = game.cameraPose.yaw;
    run(game, 1, stick(0, -1));
    expect(Math.abs(angleDifference(held, game.cameraPose.yaw))).toBeLessThan(0.02);
  });

  it("does not circle when the courier runs toward the camera", () => {
    const game = gameAt(80, 40);
    run(game, 0.3);
    const yaw = game.cameraPose.yaw;
    run(game, 2, stick(0, 1));
    expect(Math.abs(angleDifference(yaw, game.cameraPose.yaw))).toBeLessThan(0.01);
  });

  it("stands 5.5 m behind the follow point at an 18 degree pitch in open ground", () => {
    const game = gameAt(80, 40);
    run(game, 2);
    const p = game.cameraPose.position;
    const back = Math.hypot(p.x - game.player.pos.x, p.z - game.player.pos.z);
    expect(back).toBeCloseTo(5.5 * Math.cos((18 * Math.PI) / 180), 2);
    expect(p.y).toBeCloseTo(1.6 + 5.5 * Math.sin((18 * Math.PI) / 180), 2);
  });
});
