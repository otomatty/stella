import { describe, expect, test } from "vitest";
import { isPerfectScore } from "../src/q01-03-perfect-score.js";

describe("isPerfectScore", () => {
  test("課題文の例", () => {
    expect(isPerfectScore(80)).toBe(false);
  });

  test("境界 (99)", () => {
    expect(isPerfectScore(99)).toBe(false);
  });

  test("境界 (100)", () => {
    expect(isPerfectScore(100)).toBe(true);
  });

  test("境界 (101)", () => {
    expect(isPerfectScore(101)).toBe(false);
  });

  test("例外的な入力 (0)", () => {
    expect(isPerfectScore(0)).toBe(false);
  });
});
