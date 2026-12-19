// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { planPrice, type Plan, planTotal } from "../src/q02-08-plan-price";
test("問8 planPrice", () => {
  expect(planPrice("free")).toBe(0);
  expect(planPrice("pro")).toBe(1000);
  expect(planPrice("enterprise")).toBe(5000);
  expectTypeOf(planPrice).parameters.toEqualTypeOf<[Plan]>();
  expectTypeOf(planPrice).returns.toEqualTypeOf<number>();
});

test("planTotal の確認", () => {
  expect(planTotal("pro", 12)).toBe(10800);
  expect(planTotal("enterprise", 11)).toBe(55000);
  expect(planTotal("free", 15)).toBe(0);
  expect(planTotal("pro", 0)).toBe(0);
  expectTypeOf(planTotal).toEqualTypeOf<(plan: Plan, months: number) => number>();
});
