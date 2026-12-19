// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { swapXY, mirrorRoute } from "../src/q06-19-swap-xy";
test("問19 swapXY", () => {
  expect(swapXY([1, 2])).toEqual([2, 1]);
  expectTypeOf(swapXY).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(swapXY).returns.toEqualTypeOf<[number, number]>();
});

test("mirrorRoute の確認", () => {
  expect(
    mirrorRoute([
      [1, 2],
      [0, 0],
      [-3, 0],
    ]),
  ).toStrictEqual([
    [0, -3],
    [2, 1],
  ]);
  expect(mirrorRoute([])).toStrictEqual([]);
  expect(mirrorRoute([[0, 0]])).toStrictEqual([]);
  expectTypeOf(mirrorRoute).toEqualTypeOf<
    (points: readonly [number, number][]) => [number, number][]
  >();
  const original: [number, number][] = [
    [1, 2],
    [3, 4],
  ];
  expect(mirrorRoute(Object.freeze(original))).toStrictEqual([
    [4, 3],
    [2, 1],
  ]);
  expect(original).toStrictEqual([
    [1, 2],
    [3, 4],
  ]);
});
