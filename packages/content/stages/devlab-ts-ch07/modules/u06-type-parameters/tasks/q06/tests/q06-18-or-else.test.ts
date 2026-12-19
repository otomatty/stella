// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { orElse, type Maybe, restore } from "../src/q06-18-or-else";
test("問18 orElse", () => {
  const nums: number[] = [1];
  const maybe: Maybe<number> = null;
  expect(orElse(maybe, 5)).toBe(5);
  expect(orElse("a", "b")).toBe("a");
  expectTypeOf<Maybe<string>>().toEqualTypeOf<string | null>();
  expectTypeOf(orElse(maybe, nums.length)).toEqualTypeOf<number>();
});

test("restore の確認", () => {
  expect(restore([0, null, 2], 9)).toStrictEqual({ values: [0, 9, 2], replaced: [1] });
  expect(restore(["", null], "x")).toStrictEqual({ values: ["", "x"], replaced: [1] });
  expect(restore([], true)).toStrictEqual({ values: [], replaced: [] });

  expect(orElse<number | undefined>(undefined, 1)).toBeUndefined();
  expect(restore<number | undefined>([undefined, null], 2)).toStrictEqual({
    values: [undefined, 2],
    replaced: [1],
  });
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(orElse).toEqualTypeOf<<T>(value: Maybe<T>, fallback: T) => T>();
  expectTypeOf(orElse<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(orElse<{ id: number; active: boolean }>).returns.toEqualTypeOf<{
    id: number;
    active: boolean;
  }>();
  expectTypeOf(restore).toEqualTypeOf<
    <T>(items: readonly Maybe<T>[], fallback: T) => { values: T[]; replaced: number[] }
  >();
  expectTypeOf(restore<number>).returns.toEqualTypeOf<{ values: number[]; replaced: number[] }>();
  expectTypeOf(restore<{ id: number; active: boolean }>).returns.toEqualTypeOf<{
    values: { id: number; active: boolean }[];
    replaced: number[];
  }>();
});
