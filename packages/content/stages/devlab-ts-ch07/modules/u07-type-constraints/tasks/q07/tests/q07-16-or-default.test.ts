// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { orDefault, fillMissing } from "../src/q07-16-or-default";
test("問16 orDefault", () => {
  const nums: number[] = [5];
  expect(orDefault(undefined, 5)).toBe(5);
  expect(orDefault("a", "b")).toBe("a");
  expectTypeOf(orDefault(undefined, nums.length)).toEqualTypeOf<number>();
  const call = () => {
    // @ts-expect-error orDefault に真偽値は渡せない
    orDefault(undefined, true);
  };
  expect(typeof call).toBe("function");
});

test("fillMissing の確認", () => {
  expect(fillMissing([0, undefined, 1, undefined], 9)).toStrictEqual({
    values: [0, 9, 1, 9],
    updated: [1, 3],
  });
  expect(fillMissing(["", undefined], "x")).toStrictEqual({ values: ["", "x"], updated: [1] });
  expect(fillMissing([], 0)).toStrictEqual({ values: [], updated: [] });

  expect(orDefault("", "代替")).toBe("");
  expect(orDefault(0, 8)).toBe(0);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(orDefault).toEqualTypeOf<
    <T extends string | number>(value: T | undefined, fallback: T) => T
  >();
  expectTypeOf(orDefault<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(orDefault<string>).returns.toEqualTypeOf<string>();
  expectTypeOf(fillMissing).toEqualTypeOf<
    <T extends string | number>(
      values: readonly (T | undefined)[],
      fallback: T,
    ) => { values: T[]; updated: number[] }
  >();
  expectTypeOf(fillMissing<number>).returns.toEqualTypeOf<{
    values: number[];
    updated: number[];
  }>();
  expectTypeOf(fillMissing<string>).returns.toEqualTypeOf<{
    values: string[];
    updated: number[];
  }>();
});
