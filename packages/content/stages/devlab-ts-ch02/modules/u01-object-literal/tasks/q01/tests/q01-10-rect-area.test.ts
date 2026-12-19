// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { rectArea, tileCount } from "../src/q01-10-rect-area";
test("問10 rectArea", () => {
  expect(rectArea({ width: 3, height: 4 })).toBe(12);
  expectTypeOf(rectArea).parameters.toEqualTypeOf<[{ width: number; height: number }]>();
  expectTypeOf(rectArea).returns.toEqualTypeOf<number>();
});

test("tileCount の確認", () => {
  expect(tileCount({ width: 4, height: 3 }, 5)).toBe(3);
  expect(tileCount({ width: 4, height: 3 }, 6)).toBe(2);
  expect(tileCount({ width: 0, height: 4 }, 2)).toBe(0);
  expectTypeOf(tileCount).toEqualTypeOf<
    (rect: { width: number; height: number }, area: number) => number
  >();
});
