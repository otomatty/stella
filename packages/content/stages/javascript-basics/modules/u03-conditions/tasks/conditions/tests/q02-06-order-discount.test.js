import { describe, expect, test } from "vitest";
import { orderDiscount } from "../src/q02-06-order-discount.js";

describe("orderDiscount", () => {
  test("課題文の例", () => {
    expect(orderDiscount(12)).toBe(200);
  });

  test("境界 (9)", () => {
    expect(orderDiscount(9)).toBe(0);
  });

  test("境界 (10)", () => {
    expect(orderDiscount(10)).toBe(200);
  });

  test("境界 (11)", () => {
    expect(orderDiscount(11)).toBe(200);
  });

  test("境界 (19)", () => {
    expect(orderDiscount(19)).toBe(200);
  });

  test("境界 (20)", () => {
    expect(orderDiscount(20)).toBe(500);
  });

  test("境界 (21)", () => {
    expect(orderDiscount(21)).toBe(500);
  });

  test("例外的な入力 (0)", () => {
    expect(orderDiscount(0)).toBe(0);
  });

  test("例外的な入力 (100)", () => {
    expect(orderDiscount(100)).toBe(500);
  });
});
