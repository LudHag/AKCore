import { describe, expect, it } from "vitest";
import { getFireworkCount } from "@utils/fireworkSchedule";

describe("getFireworkCount", () => {
  it("is off before the show starts", () => {
    expect(getFireworkCount(new Date(2026, 11, 30, 7, 59))).toBe(0);
  });

  it("stays subtle until the evening of new year's eve", () => {
    expect(getFireworkCount(new Date(2026, 11, 30, 18))).toBe(5);
    expect(getFireworkCount(new Date(2026, 11, 31, 17, 59))).toBe(5);
  });

  it("ramps up during the evening and peaks at midnight", () => {
    expect(getFireworkCount(new Date(2026, 11, 31, 21))).toBe(538);
    expect(getFireworkCount(new Date(2027, 0, 1))).toBe(1070);
  });

  it("stops on the morning of january 1", () => {
    expect(getFireworkCount(new Date(2027, 0, 1, 5, 59))).toBe(1070);
    expect(getFireworkCount(new Date(2027, 0, 1, 6))).toBe(0);
  });
});
