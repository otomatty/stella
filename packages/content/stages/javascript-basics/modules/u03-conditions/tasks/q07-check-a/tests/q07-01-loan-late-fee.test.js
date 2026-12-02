import { describe, expect, test } from "vitest";
import { loanLateFee } from "../src/q07-01-loan-late-fee.js";

describe("loanLateFee", () => {
  test("貸出不可 (true, 1, 0)", () => {
    expect(loanLateFee(true, 1, 0)).toBe(null);
  });

  test("貸出不可 (true, 1, 4)", () => {
    expect(loanLateFee(true, 1, 4)).toBe(null);
  });

  test("貸出不可 (false, 5, 0)", () => {
    expect(loanLateFee(false, 5, 0)).toBe(null);
  });

  test("貸出不可 (false, 5, 4)", () => {
    expect(loanLateFee(false, 5, 4)).toBe(null);
  });

  test("貸出不可 (false, 6, 4)", () => {
    expect(loanLateFee(false, 6, 4)).toBe(null);
  });

  test("貸出不可 (true, 5, 4)", () => {
    expect(loanLateFee(true, 5, 4)).toBe(null);
  });

  test("貸出可能な場合の延滞料 (false, 0, 0)", () => {
    expect(loanLateFee(false, 0, 0)).toBe(0);
  });

  test("貸出可能な場合の延滞料 (false, 4, 1)", () => {
    expect(loanLateFee(false, 4, 1)).toBe(0);
  });

  test("貸出可能な場合の延滞料 (false, 4, 2)", () => {
    expect(loanLateFee(false, 4, 2)).toBe(0);
  });

  test("貸出可能な場合の延滞料 (false, 4, 3)", () => {
    expect(loanLateFee(false, 4, 3)).toBe(50);
  });

  test("貸出可能な場合の延滞料 (false, 4, 4)", () => {
    expect(loanLateFee(false, 4, 4)).toBe(100);
  });
});
