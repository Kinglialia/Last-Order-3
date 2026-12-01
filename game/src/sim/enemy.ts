import type { Balance, GameEvent } from "./game";
import { V2, add, dist, headingOf, len, norm, scale, sub } from "./math";
import { Circle, World } from "./world";

export type EnemyState =
  | "idle"
  | "alert"
  | "chase"
  | "windup"
  | "recovery"
  | "search"
  | "look_around"
  | "return"
  | "fear_freeze"
  | "fear_flee";

export interface PlayerView {
  pos: V2;
  radius: number;
}

const ARRIVE_EPSILON = 0.15;
const BLOCKED_PROGRESS = 0.2;

export class Goblin {
  readonly id: string;
  readonly anchor: V2;
  readonly restHeading: number;
  readonly idleKind: string;
  pos: V2;
  heading: number;
  state: EnemyState = "idle";
  /** Seconds spent in the current state. */
  stateTime = 0;
  speed = 0;
  private timer = 0;
  private giveUpHold = 0;
  private losLost = 0;
  private lastKnown: V2;
  private fleeDir: V2 = { x: 0, z: 0 };
  private aimHeading = 0;
  private canRedetect = false;
  private stuck = 0;

  constructor(def: { id: string; anchor: V2; restFacing: V2; idle: string }, private readonly b: Balance) {
    this.id = def.id;
    this.anchor = { ...def.anchor };
    this.pos = { ...def.anchor };
    this.lastKnown = { ...def.anchor };
    this.restHeading = headingOf(def.restFacing);
    this.heading = this.restHeading;
    this.idleKind = def.idle;
  }

  get radius(): number {
    return this.b.GOBLIN_MEADOW_01.body_radius;
  }

  get body(): Circle {
    return { pos: this.pos, radius: this.radius };
  }

  /** A target for a throw while it is not already frozen by one. */
  get feared(): boolean {
    return this.state === "fear_freeze" || this.state === "fear_flee";
  }

  private enter(state: EnemyState, timer = 0): void {
    this.state = state;
    this.stateTime = 0;
    this.timer = timer;
  }

  private sees(player: PlayerView, world: World): boolean {
    const g = this.b.GOBLIN_MEADOW_01;
    return dist(this.pos, player.pos) < g.detection_radius && world.hasLineOfSight(this.pos, player.pos);
  }

  applyFear(fromPos: V2, events: GameEvent[]): void {
    const away = norm(sub(this.pos, fromPos));
    this.fleeDir = len(away) > 0 ? away : { x: -1, z: 0 };
    this.speed = 0;
    this.enter("fear_freeze", this.b.THROW_FEEL_01.hit_freeze_duration);
    events.push({ type: "enemy_feared", id: this.id });
  }

  private moveToward(target: V2, speed: number, dt: number, world: World, blockers: Circle[]): boolean {
    const to = sub(target, this.pos);
    const d = len(to);
    if (d <= ARRIVE_EPSILON) {
      this.speed = 0;
      return true;
    }
    const dir = scale(to, 1 / d);
    this.heading = headingOf(dir);
    this.pos = world.resolve(add(this.pos, scale(dir, Math.min(d, speed * dt))), this.radius, blockers);
    this.speed = speed;
    return false;
  }

  step(dt: number, player: PlayerView, world: World, others: Circle[], events: GameEvent[]): void {
    const g = this.b.GOBLIN_MEADOW_01;
    const p = this.b.PERCEPTION;
    this.stateTime += dt;
    this.timer -= dt;
    const toPlayer = sub(player.pos, this.pos);
    const playerDist = len(toPlayer);
    const blockers = [...others, { pos: player.pos, radius: player.radius }];

    switch (this.state) {
      case "idle":
        this.speed = 0;
        if (this.sees(player, world)) {
          this.enter("alert", g.initial_alert_duration);
          events.push({ type: "enemy_alert", id: this.id });
        }
        break;

      case "alert":
        this.heading = headingOf(toPlayer);
        if (this.timer <= 0) this.startChase(player);
        break;

      case "chase": {
        const visible = world.hasLineOfSight(this.pos, player.pos);
        if (visible) {
          this.lastKnown = { ...player.pos };
          this.losLost = 0;
        } else {
          this.losLost += dt;
        }
        const outside = dist(this.pos, this.anchor) > g.home_leash_radius || playerDist > g.give_up_player_distance;
        this.giveUpHold = outside ? this.giveUpHold + dt : 0;
        if (this.giveUpHold >= p.give_up_distance_hold) {
          this.canRedetect = false;
          this.enter("look_around", p.look_around_before_return);
          events.push({ type: "enemy_lost", id: this.id });
          break;
        }
        if (visible && playerDist <= g.attack_start_distance) {
          this.speed = 0;
          this.aimHeading = headingOf(toPlayer);
          this.enter("windup", g.attack_windup);
          events.push({ type: "enemy_windup", id: this.id });
          break;
        }
        const arrived = this.moveToward(this.lastKnown, g.chase_speed, dt, world, blockers);
        if (!visible && (arrived || this.losLost >= g.give_up_los_lost)) {
          this.canRedetect = true;
          this.enter("search", p.search_duration);
          events.push({ type: "enemy_lost", id: this.id });
        }
        break;
      }

      case "windup":
        if (this.timer > g.aim_locked_last) this.aimHeading = headingOf(toPlayer);
        this.heading = this.aimHeading;
        if (this.timer <= 0) {
          const hit = playerDist <= g.melee_hit_distance;
          events.push({ type: "enemy_attack", id: this.id, hit });
          this.enter("recovery", g.attack_recovery);
        }
        break;

      case "recovery":
        if (this.timer <= 0) this.startChase(player);
        break;

      case "search":
      case "look_around":
        this.speed = 0;
        if (this.canRedetect && this.sees(player, world)) {
          this.enter("alert", g.initial_alert_duration);
          events.push({ type: "enemy_alert", id: this.id });
        } else if (this.timer <= 0) {
          if (this.state === "search") this.enter("look_around", p.look_around_before_return);
          else this.enter("return");
        }
        break;

      case "return": {
        const before = this.pos;
        const arrived = this.moveToward(this.anchor, p.return_home_speed, dt, world, blockers);
        // A courier who stands on the anchor must not hold the goblin in "return" for ever.
        const blocked = dist(before, this.pos) < p.return_home_speed * dt * BLOCKED_PROGRESS;
        this.stuck = blocked ? this.stuck + dt : 0;
        if (arrived || this.stuck >= p.look_around_before_return) {
          this.stuck = 0;
          this.speed = 0;
          this.heading = this.restHeading;
          this.enter("idle");
        }
        break;
      }

      case "fear_freeze":
        if (this.timer <= 0) {
          this.enter("fear_flee", this.b.FX_FEAR.duration - this.b.THROW_FEEL_01.hit_freeze_duration);
        }
        break;

      case "fear_flee": {
        const speed = this.b.FX_FEAR.flee_speed_goblin;
        this.heading = headingOf(this.fleeDir);
        this.pos = world.resolve(add(this.pos, scale(this.fleeDir, speed * dt)), this.radius, blockers);
        this.speed = speed;
        if (this.timer <= 0) {
          const inZone = dist(this.pos, this.anchor) <= g.home_leash_radius && playerDist <= g.give_up_player_distance;
          if (inZone) {
            this.startChase(player);
          } else {
            this.speed = 0;
            this.canRedetect = false;
            this.enter("look_around", p.look_around_before_return);
          }
        }
        break;
      }
    }
  }

  private startChase(player: PlayerView): void {
    this.lastKnown = { ...player.pos };
    this.giveUpHold = 0;
    this.losLost = 0;
    this.enter("chase");
  }
}
