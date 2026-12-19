// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { frozenPoint, offsetPoint } from "../src/q02-14-frozen-point";
test("問14 frozenPoint", () => {
  const point = frozenPoint(1, 2);
  expect(point).toEqual({ x: 1, y: 2 });
  void (() => {
    // @ts-expect-error x は読み取り専用なので代入できない
    point.x = 5;
  });
  expectTypeOf(frozenPoint).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(frozenPoint).returns.toEqualTypeOf<{ readonly x: number; readonly y: number }>();
});

test("座標の符号を保つ", () => {
  expect(frozenPoint(0, -1)).toStrictEqual({ x: 0, y: -1 });
  expect(frozenPoint(-1.5, 2)).toStrictEqual({ x: -1.5, y: 2 });
});

test("offsetPoint の確認", () => {
  expect(offsetPoint({ x: 1, y: 2 }, { dy: -3 })).toStrictEqual({ x: 1, y: -1 });
  expect(offsetPoint(Object.freeze({ x: 3, y: 4 }), {})).toStrictEqual({ x: 3, y: 4 });
  expect(offsetPoint({ x: 1, y: 2 }, { dx: 0, dy: 4 })).toStrictEqual({ x: 1, y: 6 });
  expectTypeOf(offsetPoint).toEqualTypeOf<
    (
      point: { readonly x: number; readonly y: number },
      change: { dx?: number; dy?: number },
    ) => { readonly x: number; readonly y: number }
  >();
  const initial = frozenPoint(1, 2);
  expect(offsetPoint(initial, {})).not.toBe(initial);
});
