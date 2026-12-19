// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { delayMs, type Delay, waitBudget } from "../src/q01-16-delay-ms";
test("問16 delayMs", () => {
  expectTypeOf<Delay>().toEqualTypeOf<number | "now">();
  expect(delayMs(1.5)).toBe(1500);
  expect(delayMs("now")).toBe(0);
  expectTypeOf(delayMs).parameters.toEqualTypeOf<[Delay]>();
  expectTypeOf(delayMs).returns.toEqualTypeOf<number>();
});

test("waitBudget の確認", () => {
  expect(waitBudget([1, "now", 0.5], { maximum: 1500 })).toBe(1500);
  expect(waitBudget(["now", 1], { maximum: 0 })).toBe("超過");
  expect(waitBudget([], {})).toBe(0);
  expect(waitBudget([2, "now"], {})).toBe(2000);
  expectTypeOf(waitBudget).toEqualTypeOf<
    (delays: readonly Delay[], options: { maximum?: number }) => number | "超過"
  >();
});
