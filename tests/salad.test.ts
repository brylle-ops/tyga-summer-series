import { describe, expect, it } from "vitest";
import { isSaladMission, isMissionOpen, parseRecipe, SALAD_TITLE } from "@/lib/salad";
import { opensLabel } from "@/lib/activity";

const form = (v: Record<string, string>) => { const f = new FormData(); for (const [k, x] of Object.entries(v)) f.set(k, x); return f; };

describe("summer salad recipe", () => {
  it("is recognised by its mission title only", () => {
    expect(isSaladMission(SALAD_TITLE)).toBe(true);
    expect(isSaladMission("Bonus mission")).toBe(false);
  });
  it("trims and keeps line breaks", () => {
    expect(parseRecipe(form({ salad_name: " Mango ", ingredients: "mango\r\nmint ", method: "Toss." })))
      .toEqual({ name: "Mango", ingredients: "mango\nmint", method: "Toss." });
  });
  it("needs all three parts", () => {
    expect(parseRecipe(form({ salad_name: "Mango", ingredients: "  ", method: "Toss." }))).toBeNull();
    expect(parseRecipe(new FormData())).toBeNull();
  });
  it("caps very long entries", () => {
    const r = parseRecipe(form({ salad_name: "a".repeat(200), ingredients: "b".repeat(5000), method: "c".repeat(5000) }))!;
    expect([r.name.length, r.ingredients.length, r.method.length]).toEqual([80, 1500, 3000]);
  });
});

describe("isMissionOpen", () => {
  it("keeps only the salad mission open after its week", () => {
    expect(isMissionOpen("Summer Salad Recipe", 1, 3)).toBe(true);
    expect(isMissionOpen("Run It", 1, 3)).toBe(false);
    expect(isMissionOpen("Summer Salad Recipe", 2, 1)).toBe(false);
  });
});

describe("opensLabel", () => {
  it("shows a bonus mission's own opening time", () => {
    expect(opensLabel(1, "2026-12-11T01:00:00+00:00")).toMatch(/^Fri,? 11 Dec, 12:00 pm$/);
  });
  it("shows the week's Monday for ordinary missions", () => {
    expect(opensLabel(2, null)).toMatch(/^Mon,? 14 Dec, 12:01 am$/);
  });
});
