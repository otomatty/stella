// このファイルは書き換えないでください
import source from "../src/q06-18-distance-between.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { distanceBetween, pathDistance } from "../src/q06-18-distance-between";
test("問18 distanceBetween", () => {
  expect(distanceBetween({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  expectTypeOf(distanceBetween).parameter(0).toEqualTypeOf<{ x: number; y: number }>();
  expectTypeOf(distanceBetween).parameter(1).toEqualTypeOf<{ x: number; y: number }>();
  expectTypeOf(distanceBetween).parameters.toHaveProperty("length").toEqualTypeOf<2>();
  expectTypeOf(distanceBetween).returns.toEqualTypeOf<number>();
});

test("pathDistance の確認", () => {
  expect(pathDistance({ x: 1, y: 2 }, { x: 4, y: 6 }, { x: 4, y: 8 })).toBe(7);
  expect(pathDistance({ x: 1, y: 2 })).toBe(0);
  expect(pathDistance({ x: 0, y: 0 }, { x: 1, y: 1 })).toBeCloseTo(Math.sqrt(2));

  expectTypeOf(pathDistance).toEqualTypeOf<
    (start: { x: number; y: number }, ...points: { x: number; y: number }[]) => number
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "distanceBetween").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(2);
});
