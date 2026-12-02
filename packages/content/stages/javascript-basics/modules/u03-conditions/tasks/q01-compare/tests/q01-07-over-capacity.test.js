import { describe, expect, test } from "vitest";
import { isOverCapacity } from "../src/q01-07-over-capacity.js";

describe("isOverCapacity", () => {
  test("課題文の例", () => {
    expect(isOverCapacity(25, 20)).toBe(true);
  });

  test("境界 (19, 20)", () => {
    expect(isOverCapacity(19, 20)).toBe(false);
  });

  test("境界 (20, 20)", () => {
    expect(isOverCapacity(20, 20)).toBe(false);
  });

  test("境界 (21, 20)", () => {
    expect(isOverCapacity(21, 20)).toBe(true);
  });

  test("例外的な入力 (0, 0)", () => {
    expect(isOverCapacity(0, 0)).toBe(false);
  });

  test("例外的な入力 (1, 0)", () => {
    expect(isOverCapacity(1, 0)).toBe(true);
  });
});
