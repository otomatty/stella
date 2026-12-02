import { describe, expect, test } from "vitest";
import { scoreGrade } from "../src/q02-01-score-grade.js";

describe("scoreGrade", () => {
  test("課題文の例", () => {
    expect(scoreGrade(85)).toBe("B");
  });

  test("境界 (59)", () => {
    expect(scoreGrade(59)).toBe("D");
  });

  test("境界 (60)", () => {
    expect(scoreGrade(60)).toBe("C");
  });

  test("境界 (61)", () => {
    expect(scoreGrade(61)).toBe("C");
  });

  test("境界 (79)", () => {
    expect(scoreGrade(79)).toBe("C");
  });

  test("境界 (80)", () => {
    expect(scoreGrade(80)).toBe("B");
  });

  test("境界 (81)", () => {
    expect(scoreGrade(81)).toBe("B");
  });

  test("境界 (89)", () => {
    expect(scoreGrade(89)).toBe("B");
  });

  test("境界 (90)", () => {
    expect(scoreGrade(90)).toBe("A");
  });

  test("境界 (91)", () => {
    expect(scoreGrade(91)).toBe("A");
  });

  test("例外的な入力 (0)", () => {
    expect(scoreGrade(0)).toBe("D");
  });

  test("例外的な入力 (100)", () => {
    expect(scoreGrade(100)).toBe("A");
  });
});
