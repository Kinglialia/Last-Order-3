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
];

describe("data/balance.json matches design/02_Balance_Master_v2.md", () => {
  for (const [name, heading] of SECTIONS) {
    it(name, () => {
      const text = section(heading);
      const mismatches: string[] = [];
      let checked = 0;
      for (const [key, value] of Object.entries(balance[name] as Record<string, unknown>)) {
        const expected = docValue(text, key);
        if (expected === undefined) continue;
        checked++;
        if (expected !== value) mismatches.push(`${key}: json ${String(value)}, doc ${String(expected)}`);
      }
      expect(mismatches).toEqual([]);
      expect(checked).toBeGreaterThan(5);
    });
  }
});
