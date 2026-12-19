// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { unboxed, values } from "../src/q06-09-unboxed";
test("問9 unboxed", () => {
  const box: { value: number[] } = { value: [1] };
  expect(unboxed({ value: "a" })).toBe("a");
  expectTypeOf(unboxed(box)).toEqualTypeOf<number[]>();
});

test("values の確認", () => {
  expect(values([{ value: 0 }, { value: -1 }])).toStrictEqual([0, -1]);
  expect(values([{ value: "" }, { value: "a" }])).toStrictEqual(["", "a"]);
  expect(values([])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(unboxed).toEqualTypeOf<<T>(box: { value: T }) => T>();
  expectTypeOf(unboxed<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(unboxed<{ id: number; active: boolean }>).returns.toEqualTypeOf<{
    id: number;
    active: boolean;
  }>();
  expectTypeOf(values).toEqualTypeOf<<T>(boxes: readonly { value: T }[]) => T[]>();
  expectTypeOf(values<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(values<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
