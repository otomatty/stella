// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { repeatValue } from "../src/q06-05-repeat-value";
test("問5 repeatValue", () => {
  const words: string[] = ["x"];
  expect(repeatValue("x", 3)).toEqual(["x", "x", "x"]);
  expectTypeOf(repeatValue(words.join(""), 2)).toEqualTypeOf<string[]>();
});

test("境界と組み合わせ", () => {
  const obj = { x: 0 };
  expect(repeatValue(obj, 2)[1]).toBe(obj);
  expect(repeatValue(false, 0)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(repeatValue).toEqualTypeOf<<T>(value: T, times: number) => T[]>();
  expectTypeOf(repeatValue<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(repeatValue<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
