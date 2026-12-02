import { describe, expect, test } from "vitest";
import { isPickupHour } from "../src/q03-03-pickup-hour.js";

describe("isPickupHour", () => {
  test("課題文の例", () => {
    expect(isPickupHour(12)).toBe(true);
  });

  test("境界 (8)", () => {
    expect(isPickupHour(8)).toBe(false);
  });

  test("境界 (9)", () => {
    expect(isPickupHour(9)).toBe(true);
  });

  test("境界 (10)", () => {
    expect(isPickupHour(10)).toBe(true);
  });

  test("境界 (16)", () => {
    expect(isPickupHour(16)).toBe(true);
  });

  test("境界 (17)", () => {
    expect(isPickupHour(17)).toBe(false);
  });

  test("境界 (18)", () => {
    expect(isPickupHour(18)).toBe(false);
  });

  test("例外的な入力 (0)", () => {
    expect(isPickupHour(0)).toBe(false);
  });

  test("例外的な入力 (23)", () => {
    expect(isPickupHour(23)).toBe(false);
  });
});
