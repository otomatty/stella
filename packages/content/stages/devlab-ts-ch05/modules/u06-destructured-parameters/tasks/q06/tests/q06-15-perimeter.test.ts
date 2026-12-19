// このファイルは書き換えないでください
import source from "../src/q06-15-perimeter.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { perimeter, frameCost } from "../src/q06-15-perimeter";
test("問15 perimeter", () => {
  expect(perimeter({ width: 3, height: 4 })).toBe(14);
  expectTypeOf(perimeter).parameters.toEqualTypeOf<[{ width: number; height: number }]>();
  expectTypeOf(perimeter).returns.toEqualTypeOf<number>();
});

test("frameCost の確認", () => {
  expect(frameCost({ width: 3, height: 4 })).toBe(1400);
  expect(frameCost({ width: 2, height: 2, unit: 0 })).toBe(0);
  expect(() => frameCost({ width: 0, height: 1 })).toThrow(Error);

  expectTypeOf(frameCost).toEqualTypeOf<
    (input: { width: number; height: number; unit?: number }) => number
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "perimeter").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
