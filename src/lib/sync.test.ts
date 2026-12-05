import { describe, expect, test } from "bun:test";
import { supersedes, type StatusChoice } from "./sync";

const known: StatusChoice = { status: 3, at: 2000 };

describe("supersedes", () => {
  test("a choice replaces none, so a word only looked up takes any synced status", () => {
    expect(supersedes({ status: 0, at: 1 }, null)).toBe(true);
  });

  test("the later choice wins, including a later reset to New", () => {
    expect(supersedes({ status: 0, at: 3000 }, known)).toBe(true);
    expect(supersedes({ status: 1, at: 1000 }, known)).toBe(false);
  });

  test("two devices settle on the same choice whichever order they merge in", () => {
    const learning: StatusChoice = { status: 1, at: 2000 };
    expect(supersedes(known, learning)).toBe(true);
    expect(supersedes(learning, known)).toBe(false);
    expect(supersedes({ ...known }, known)).toBe(false);
  });
});
