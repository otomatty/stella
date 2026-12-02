import { describe, expect, test } from "vitest";
import { isAdult } from "../src/q01-02-adult.js";

describe("isAdult", () => {
  test("課題文の例", () => {
    expect(isAdult(30)).toBe(true);
  });

  test("境界 (17)", () => {
    expect(isAdult(17)).toBe(false);
  });

  test("境界 (18)", () => {
    expect(isAdult(18)).toBe(true);
  });

  test("境界 (19)", () => {
    expect(isAdult(19)).toBe(true);
  });

  test("例外的な入力 (0)", () => {
    expect(isAdult(0)).toBe(false);
  });
});
