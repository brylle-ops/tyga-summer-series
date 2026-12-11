import { describe, expect, it } from "vitest";
import { checkinStatus, loggableDays, logReminder } from "@/lib/logging";

describe("which days can still be logged", () => {
  it("allows every day so far this week, but nothing in the future", () => {
    expect(loggableDays("2026-12-11")).toEqual(["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11"]);
  });
  it("keeps last week open all Monday", () => {
    const days = loggableDays("2026-12-14");
    expect(days).toHaveLength(8);
    expect([days[0], days[7]]).toEqual(["2026-12-07", "2026-12-14"]);
  });
  it("closes last week on Tuesday", () => {
    expect(loggableDays("2026-12-15")).toEqual(["2026-12-14", "2026-12-15"]);
  });
  it("never allows days outside the series", () => {
    expect(loggableDays("2026-12-06")).toEqual([]);
    expect(loggableDays("2026-12-07")).toEqual(["2026-12-07"]);
    expect(loggableDays("2027-01-25")).toHaveLength(7); // week 7's last chance
    expect(loggableDays("2027-01-26")).toEqual([]);
  });
});

describe("reminder message", () => {
  it("shows on Sunday and Monday only", () => {
    expect(logReminder("2026-12-13")).toContain("Monday at 11:59 pm");
    expect(logReminder("2026-12-14")).toContain("tonight at 11:59 pm");
    expect(logReminder("2026-12-11")).toBeNull();
    expect(logReminder("2026-12-15")).toBeNull();
  });
  it("stays quiet before the series has a week to close", () => {
    expect(logReminder("2026-12-06")).toBeNull();
    expect(logReminder("2026-12-07")).toBeNull();
  });
});

describe("approval", () => {
  it("counts every activity straight away, Yard sessions included", () => {
    expect(checkinStatus("yard")).toBe("confirmed");
    expect(checkinStatus("run")).toBe("confirmed");
  });
});
