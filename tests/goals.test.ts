import { describe, expect, it } from "vitest";
import { GOALS, isGoal } from "@/lib/goals";

describe("goals", () => {
  it("accepts only the listed goals", () => {
    expect(GOALS.every(isGoal)).toBe(true);
    expect(isGoal("Anything else")).toBe(false);
  });
});
