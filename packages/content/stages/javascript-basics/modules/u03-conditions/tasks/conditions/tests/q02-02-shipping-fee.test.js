import { describe, expect, test } from "vitest";
import { shippingFee } from "../src/q02-02-shipping-fee.js";

describe("shippingFee", () => {
  test("課題文の例", () => {
    expect(shippingFee(4500)).toBe(300);
  });

  test("境界 (3999)", () => {
    expect(shippingFee(3999)).toBe(600);
  });

  test("境界 (4000)", () => {
    expect(shippingFee(4000)).toBe(300);
  });

  test("境界 (4001)", () => {
    expect(shippingFee(4001)).toBe(300);
  });

  test("境界 (5999)", () => {
    expect(shippingFee(5999)).toBe(300);
  });

  test("境界 (6000)", () => {
    expect(shippingFee(6000)).toBe(0);
  });

  test("境界 (6001)", () => {
    expect(shippingFee(6001)).toBe(0);
  });

  test("例外的な入力 (0)", () => {
    expect(shippingFee(0)).toBe(600);
  });

  test("例外的な入力 (100000)", () => {
    expect(shippingFee(100000)).toBe(0);
  });
});
