// このファイルは書き換えないでください
import source from "../src/q04-17-divisible-times.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { divisibleTimes, mostDivisible } from "../src/q04-17-divisible-times";
test("問17 divisibleTimes", () => {
  expect(divisibleTimes(48, 2)).toBe(4);
  expect(divisibleTimes(81, 3)).toBe(4);
  expect(divisibleTimes(7, 2)).toBe(0);
  expectTypeOf(divisibleTimes).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(divisibleTimes).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(divisibleTimes(0, 3)).toBe(0);
  expect(divisibleTimes(1, 2)).toBe(0);
});

test("mostDivisible の確認", () => {
  expect(mostDivisible([3, 8, 24], 2)).toBe(8);
  expect(mostDivisible([0, 5], 2)).toBe(0);
  expect(mostDivisible([81, 8, 9], 3)).toBe(81);
  expect(mostDivisible([], 4)).toBe(null);
  expectTypeOf(mostDivisible).toEqualTypeOf<
    (values: readonly number[], divisor: number) => number | null
  >();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "divisibleTimes").body, "WhileStatement").length,
    "divisibleTimes",
  ).toBeGreaterThan(0);
});
