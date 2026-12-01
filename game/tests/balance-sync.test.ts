import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import balance from "../data/balance.json";

const doc = readFileSync(fileURLToPath(new URL("../../design/02_Balance_Master_v2.md", import.meta.url)), "utf8");

/** Text of one Balance Master section, from its heading to the next heading of the same or higher level. */
function section(headingPart: string): string {
  const lines = doc.split("\n");
  const start = lines.findIndex((l) => l.startsWith("#") && l.includes(headingPart));
  if (start < 0) throw new Error(`Balance Master has no heading with "${headingPart}"`);
  const level = lines[start].match(/^#+/)![0].length;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^#+/);
    if (m && m[0].length <= level) {
      end = i;
      break;
    }
  }
  return lines.slice(start, end).join("\n");
}

/** First number of the value cell on the row whose key cell is `key`. */
function docValue(text: string, key: string): number | boolean | undefined {
  for (const line of text.split("\n")) {
    const cells = line.split("|").map((c) => c.trim());
    const at = cells.indexOf(key);
    if (at < 0) continue;
    const value = cells[at + 1];
    if (value.startsWith("true")) return true;
    if (value.startsWith("false")) return false;
    const m = value.replace(/\./g, "").replace(",", ".").match(/-?\d+(\.\d+)?/);
    if (!m) return undefined;
    return value.includes("%") ? Number(m[0]) / 100 : Number(m[0]);
  }
  return undefined;
}

const SECTIONS: [keyof typeof balance, string][] = [
  ["PLAYER_01", "PLAYER_01"],
  ["PERCEPTION", "2. Nhận biết chung"],
  ["GOBLIN_MEADOW_01", "GOBLIN_MEADOW_01"],
  ["THROW_FEEL_01", "THROW_FEEL_01"],
  ["CAMERA_01", "CAMERA_01"],
  ["DELIVERY_01", "DELIVERY_01"],
  ["INTERACT_01", "11.1 Tương tác"],
  ["UI_01", "UI_01"],
  ["FRUIT_COMMON", "5. Nông phẩm"],
];
const MIN_CHECKED: Partial<Record<keyof typeof balance, number>> = { DELIVERY_01: 3, INTERACT_01: 3, UI_01: 1, FRUIT_COMMON: 2 };

describe("data/balance.json matches design/02_Balance_Master_v2.md", () => {
  for (const [name, heading] of SECTIONS) {
    it(name, () => {
      const text = section(heading);
      const mismatches: string[] = [];
      let checked = 0;
      for (const [key, value] of Object.entries(balance[name] as Record<string, unknown>)) {
        if (typeof value === "object") continue;
        const expected = docValue(text, key);
        if (expected === undefined) continue;
        checked++;
        if (expected !== value) mismatches.push(`${key}: json ${String(value)}, doc ${String(expected)}`);
      }
      expect(mismatches).toEqual([]);
      expect(checked).toBeGreaterThanOrEqual(MIN_CHECKED[name] ?? 6);
    });
  }
});

describe("fruit and effect rows of the Balance Master", () => {
  const row = (id: string): string[] => {
    const line = doc.split("\n").find((l) => l.startsWith(`| ${id} |`));
    if (!line) throw new Error(`Balance Master has no row for ${id}`);
    return line.split("|").map((c) => c.trim());
  };
  const number = (cell: string): number => Number(cell.replace(",", ".").match(/-?\d+(\.\d+)?/)![0]);

  it("FRUIT_TOMATO_01 range and speed", () => {
    const cells = row("FRUIT_TOMATO_01");
    expect(balance.FRUIT_TOMATO_01.throw_range).toBe(number(cells[2]));
    expect(balance.FRUIT_TOMATO_01.projectile_speed).toBe(number(cells[3]));
  });

  it("FX_FEAR duration and Goblin flee speed", () => {
    const lines = doc.split("\n").filter((l) => l.startsWith("| FX_FEAR |"));
    const duration = lines.find((l) => l.includes("| duration |"))!.split("|")[3];
    const flee = lines.find((l) => l.includes("| flee_speed |"))!.split("|")[3];
    expect(balance.FX_FEAR.duration).toBe(number(duration));
    expect(balance.FX_FEAR.flee_speed_goblin).toBe(number(flee.match(/Goblin\s+[\d,]+/)![0]));
  });

  it("D01 reward", () => {
    const cells = row("D01");
    expect(balance.DELIVERY_01.D01.gold).toBe(number(cells[2]));
    expect(balance.DELIVERY_01.D01.xp).toBe(number(cells[3]));
  });
});
