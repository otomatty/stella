import { describe, expect, test } from "vitest";
import { isEmptyText } from "../src/q01-08-empty-text.js";

describe("isEmptyText", () => {
  test("課題文の例", () => {
    expect(isEmptyText("STELLA")).toBe(false);
  });

  test("境界 (\"\")", () => {
    expect(isEmptyText("")).toBe(true);
  });

  test("境界 (\"a\")", () => {
    expect(isEmptyText("a")).toBe(false);
  });

  test("境界 (\"ab\")", () => {
    expect(isEmptyText("ab")).toBe(false);
  });

  test("例外的な入力 (\" \")", () => {
    expect(isEmptyText(" ")).toBe(false);
  });

  test("例外的な入力 (\"\\n\")", () => {
    expect(isEmptyText("\n")).toBe(false);
  });
});
