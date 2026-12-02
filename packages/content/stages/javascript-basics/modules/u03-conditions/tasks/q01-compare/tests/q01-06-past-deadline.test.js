import { describe, expect, test } from "vitest";
import { isPastDeadline } from "../src/q01-06-past-deadline.js";

describe("isPastDeadline", () => {
  test("課題文の例", () => {
    expect(isPastDeadline(720, 700)).toBe(true);
  });

  test("境界 (699, 700)", () => {
    expect(isPastDeadline(699, 700)).toBe(false);
  });

  test("境界 (700, 700)", () => {
    expect(isPastDeadline(700, 700)).toBe(false);
  });

  test("境界 (701, 700)", () => {
    expect(isPastDeadline(701, 700)).toBe(true);
  });

  test("例外的な入力 (0, 0)", () => {
    expect(isPastDeadline(0, 0)).toBe(false);
  });

  test("例外的な入力 (1439, 0)", () => {
    expect(isPastDeadline(1439, 0)).toBe(true);
  });
});
