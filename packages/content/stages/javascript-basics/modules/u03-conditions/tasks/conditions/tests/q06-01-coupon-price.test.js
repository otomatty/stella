import { describe, expect, test } from "vitest";
import { couponPrice } from "../src/q06-01-coupon-price.js";

describe("couponPrice", () => {
  test("割引の境界 (999)", () => {
    expect(couponPrice(999)).toBe(999);
  });

  test("割引の境界 (1000)", () => {
    expect(couponPrice(1000)).toBe(900);
  });

  test("割引の境界 (1001)", () => {
    expect(couponPrice(1001)).toBe(901);
  });
});
