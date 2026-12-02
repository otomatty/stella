import { describe, expect, test } from "vitest";
import { admissionFee } from "../src/q02-03-admission-fee.js";

describe("admissionFee", () => {
  test("課題文の例", () => {
    expect(admissionFee(12)).toBe(500);
  });

  test("境界 (5)", () => {
    expect(admissionFee(5)).toBe(0);
  });

  test("境界 (6)", () => {
    expect(admissionFee(6)).toBe(500);
  });

  test("境界 (7)", () => {
    expect(admissionFee(7)).toBe(500);
  });

  test("境界 (17)", () => {
    expect(admissionFee(17)).toBe(500);
  });

  test("境界 (18)", () => {
    expect(admissionFee(18)).toBe(1000);
  });

  test("境界 (19)", () => {
    expect(admissionFee(19)).toBe(1000);
  });

  test("境界 (64)", () => {
    expect(admissionFee(64)).toBe(1000);
  });

  test("境界 (65)", () => {
    expect(admissionFee(65)).toBe(700);
  });

  test("境界 (66)", () => {
    expect(admissionFee(66)).toBe(700);
  });

  test("例外的な入力 (0)", () => {
    expect(admissionFee(0)).toBe(0);
  });

  test("例外的な入力 (100)", () => {
    expect(admissionFee(100)).toBe(700);
  });
});
