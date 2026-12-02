import { describe, expect, test } from "vitest";
import { hasStock } from "../src/q01-04-has-stock.js";

describe("hasStock", () => {
  test("課題文の例", () => {
    expect(hasStock(2)).toBe(true);
  });

  test("境界 (-1)", () => {
    expect(hasStock(-1)).toBe(false);
  });

  test("境界 (0)", () => {
    expect(hasStock(0)).toBe(false);
  });

  test("境界 (1)", () => {
    expect(hasStock(1)).toBe(true);
  });

  test("例外的な入力 (-20)", () => {
    expect(hasStock(-20)).toBe(false);
  });
});
