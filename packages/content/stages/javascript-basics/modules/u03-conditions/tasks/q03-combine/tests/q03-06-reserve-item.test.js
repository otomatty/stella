import { describe, expect, test } from "vitest";
import { canReserveItem } from "../src/q03-06-reserve-item.js";

describe("canReserveItem", () => {
  test("課題文の例", () => {
    expect(canReserveItem(false, 0, true)).toBe(true);
  });

  test("境界 (false, 0, false)", () => {
    expect(canReserveItem(false, 0, false)).toBe(false);
  });

  test("境界 (false, 1, false)", () => {
    expect(canReserveItem(false, 1, false)).toBe(true);
  });

  test("境界 (false, 2, false)", () => {
    expect(canReserveItem(false, 2, false)).toBe(true);
  });

  test("例外的な入力 (true, 12, true)", () => {
    expect(canReserveItem(true, 12, true)).toBe(false);
  });

  test("例外的な入力 (false, 2, true)", () => {
    expect(canReserveItem(false, 2, true)).toBe(true);
  });
});
