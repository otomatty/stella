// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sumPair, pairAverages } from "../src/q06-18-sum-pair";
test("問18 sumPair", () => {
  expect(sumPair([3, 4])).toBe(7);
  expectTypeOf(sumPair).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(sumPair).returns.toEqualTypeOf<number>();
});

test("pairAverages の確認", () => {
  expect(
    pairAverages([
      [59, 61],
      [100, 79],
      [20, 10],
    ]),
  ).toStrictEqual([2, 89.5]);
  expect(pairAverages([])).toStrictEqual([0, 0]);
  expect(pairAverages([[20, 10]])).toStrictEqual([0, 15]);
  expectTypeOf(pairAverages).toEqualTypeOf<
    (rows: readonly [number, number][]) => [number, number]
  >();
});
