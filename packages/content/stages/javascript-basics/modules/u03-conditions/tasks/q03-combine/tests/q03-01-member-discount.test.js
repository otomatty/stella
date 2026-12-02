import { describe, expect, test } from "vitest";
import { canUseMemberDiscount } from "../src/q03-01-member-discount.js";

describe("canUseMemberDiscount", () => {
  test("課題文の例", () => {
    expect(canUseMemberDiscount(true, 6000)).toBe(true);
  });

  test("境界 (true, 4999)", () => {
    expect(canUseMemberDiscount(true, 4999)).toBe(false);
  });

  test("境界 (true, 5000)", () => {
    expect(canUseMemberDiscount(true, 5000)).toBe(true);
  });

  test("境界 (true, 5001)", () => {
    expect(canUseMemberDiscount(true, 5001)).toBe(true);
  });

  test("例外的な入力 (false, 5000)", () => {
    expect(canUseMemberDiscount(false, 5000)).toBe(false);
  });

  test("例外的な入力 (false, 0)", () => {
    expect(canUseMemberDiscount(false, 0)).toBe(false);
  });

  test("例外的な入力 (true, 0)", () => {
    expect(canUseMemberDiscount(true, 0)).toBe(false);
  });
});
