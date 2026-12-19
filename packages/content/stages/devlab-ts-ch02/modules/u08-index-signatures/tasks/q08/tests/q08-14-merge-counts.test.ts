// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { mergeCounts } from "../src/q08-14-merge-counts";
test("問14 mergeCounts", () => {
  expect(mergeCounts({ a: 1, b: 2 }, { b: 3, c: 4 })).toEqual({ a: 1, b: 5, c: 4 });
  expectTypeOf(mergeCounts).parameter(0).toEqualTypeOf<{ [key: string]: number }>();
  expectTypeOf(mergeCounts).parameter(1).toEqualTypeOf<{ [key: string]: number }>();
  expectTypeOf(mergeCounts).parameters.toHaveProperty("length").toEqualTypeOf<2>();
  expectTypeOf(mergeCounts).returns.toEqualTypeOf<{ [key: string]: number }>();
});

test("境界と組み合わせ", () => {
  const a = Object.freeze({ p: 5, q: 2 });
  const b = Object.freeze({ p: -5, r: 0 });
  expect(mergeCounts(a, b)).toStrictEqual({ p: 0, q: 2, r: 0 });
  expect(mergeCounts(a, {})).not.toBe(a);
});

test("既存名と同じキーの集計", () => {
  expect(mergeCounts({ constructor: 1 }, { constructor: 2, ["__proto__"]: 5 })).toStrictEqual({
    constructor: 3,
    ["__proto__"]: 5,
  });
});
