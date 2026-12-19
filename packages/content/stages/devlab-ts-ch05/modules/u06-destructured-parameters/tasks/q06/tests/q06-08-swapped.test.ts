// このファイルは書き換えないでください
import source from "../src/q06-08-swapped.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { swapped, translatedYX } from "../src/q06-08-swapped";
test("問8 swapped", () => {
  expect(swapped([1, 2])).toEqual([2, 1]);
  expectTypeOf(swapped).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(swapped).returns.toEqualTypeOf<[number, number]>();
});

test("translatedYX の確認", () => {
  expect(translatedYX([1, 2], [3, -2])).toStrictEqual([0, 4]);
  expect(translatedYX([0, 0], [0, 0])).toStrictEqual([0, 0]);
  expect(translatedYX([-2, 9], [-2, 1])).toStrictEqual([10, -4]);

  expectTypeOf(translatedYX).toEqualTypeOf<
    (point: [number, number], shift: [number, number]) => [number, number]
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "swapped").params.filter((p) => p.type === "ArrayPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
