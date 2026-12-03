import { describe, expect, test } from "vitest";
import { checkPickupCode } from "../src/q03-05-pickup-code.js";

describe("checkPickupCode", () => {
  test("課題文の例", () => {
    expect(checkPickupCode("P12", "P12")).toBe(true);
  });

  test("境界 (\"\", \"A\")", () => {
    expect(checkPickupCode("", "A")).toBe(null);
  });

  test("境界 (\"A\", \"A\")", () => {
    expect(checkPickupCode("A", "A")).toBe(true);
  });

  test("境界 (\"AA\", \"A\")", () => {
    expect(checkPickupCode("AA", "A")).toBe(false);
  });

  test("例外的な入力 (\" \", \"A\")", () => {
    expect(checkPickupCode(" ", "A")).toBe(false);
  });

  test("例外的な入力 (\"p12\", \"P12\")", () => {
    expect(checkPickupCode("p12", "P12")).toBe(false);
  });

  test("例外的な入力 (\" \", \" \")", () => {
    expect(checkPickupCode(" ", " ")).toBe(true);
  });
});
