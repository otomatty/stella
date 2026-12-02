import { describe, expect, test } from "vitest";
import { matchesProductCode } from "../src/q01-05-match-product-code.js";

describe("matchesProductCode", () => {
  test("課題文の例", () => {
    expect(matchesProductCode("P12", "P12")).toBe(true);
  });

  test("境界 (\"P11\", \"P12\")", () => {
    expect(matchesProductCode("P11", "P12")).toBe(false);
  });

  test("境界 (\"P12\", \"P12\")", () => {
    expect(matchesProductCode("P12", "P12")).toBe(true);
  });

  test("境界 (\"P13\", \"P12\")", () => {
    expect(matchesProductCode("P13", "P12")).toBe(false);
  });

  test("例外的な入力 (12, \"12\")", () => {
    expect(matchesProductCode(12, "12")).toBe(false);
  });

  test("例外的な入力 (\"p12\", \"P12\")", () => {
    expect(matchesProductCode("p12", "P12")).toBe(false);
  });

  test("例外的な入力 (\"\", \"P12\")", () => {
    expect(matchesProductCode("", "P12")).toBe(false);
  });
});
