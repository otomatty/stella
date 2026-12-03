import { describe, expect, test } from "vitest";
import { orderTotal } from "../src/q04-01-order-total.js";

describe("orderTotal", () => {
  test("課題文の例", () => {
    expect(orderTotal(1500, 2, true)).toBe(3570);
  });

  test("送料無料の境界 (2727, 1, false)", () => {
    expect(orderTotal(2727, 1, false)).toBe(3599);
  });

  test("送料無料の境界 (2728, 1, false)", () => {
    expect(orderTotal(2728, 1, false)).toBe(3000);
  });

  test("送料無料の境界 (2729, 1, false)", () => {
    expect(orderTotal(2729, 1, false)).toBe(3001);
  });

  test("会員割引の境界 (2999, 1, true)", () => {
    expect(orderTotal(2999, 1, true)).toBe(3298);
  });

  test("会員割引の境界 (3000, 1, true)", () => {
    expect(orderTotal(3000, 1, true)).toBe(3570);
  });

  test("会員割引の境界 (3001, 1, true)", () => {
    expect(orderTotal(3001, 1, true)).toBe(3571);
  });

  test("会員割引の境界 (3027, 1, true)", () => {
    expect(orderTotal(3027, 1, true)).toBe(3599);
  });

  test("会員割引の境界 (3028, 1, true)", () => {
    expect(orderTotal(3028, 1, true)).toBe(3000);
  });

  test("非会員には小計が 3,000 円でも割引を適用しない", () => {
    expect(orderTotal(1500, 2, false)).toBe(3300);
  });

  test("例外的な入力 (5000, 0, true)", () => {
    expect(orderTotal(5000, 0, true)).toBe(0);
  });

  test("例外的な入力 (0, 1, false)", () => {
    expect(orderTotal(0, 1, false)).toBe(600);
  });

  test("例外的な入力 (1200, 3, true)", () => {
    expect(orderTotal(1200, 3, true)).toBe(3630);
  });

  test("例外的な入力 (5000, 0, false)", () => {
    expect(orderTotal(5000, 0, false)).toBe(0);
  });
});
