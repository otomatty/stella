import { describe, expect, test } from "vitest";
import { isFreeShipping } from "../src/q01-01-free-shipping.js";

describe("isFreeShipping", () => {
  test("課題文の例", () => {
    expect(isFreeShipping(4500)).toBe(true);
  });

  test("境界 (2999)", () => {
    expect(isFreeShipping(2999)).toBe(false);
  });

  test("境界 (3000)", () => {
    expect(isFreeShipping(3000)).toBe(true);
  });

  test("境界 (3001)", () => {
    expect(isFreeShipping(3001)).toBe(true);
  });

  test("例外的な入力 (0)", () => {
    expect(isFreeShipping(0)).toBe(false);
  });
});
