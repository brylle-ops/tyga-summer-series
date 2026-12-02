import { describe, expect, it } from "vitest";
import { OVERVIEW_ROWS } from "@/lib/content";
import { SINGLET_ENABLED } from "@/lib/features";

describe("singlet switch", () => {
  it("shows the singlet in the series overview only when it is switched on", () => {
    expect(OVERVIEW_ROWS.some((r) => r.title === "Exclusive singlet")).toBe(SINGLET_ENABLED);
  });
  it("keeps the overview complete when the singlet is off", () => {
    expect(OVERVIEW_ROWS.map((r) => r.title)).toEqual(expect.arrayContaining(["7 weeks", "Weekly commitment", "Rewards & perks"]));
  });
});
