// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { firstWhere, firstValue } from "../src/q07-18-first-where";
test("問18 firstWhere", () => {
  const nums: number[] = [1, 4, 6];
  expect(firstWhere(nums, (n) => n % 2 === 0)).toBe(4);
  expectTypeOf(firstWhere(nums, (n) => n > 0)).toEqualTypeOf<number | undefined>();
});

test("境界と組み合わせ", () => {
  const checked: string[] = [];
  const a = { name: "A", ok: false };
  const b = { name: "B", ok: true };
  expect(
    firstWhere([a, b, a], (row) => {
      checked.push(row.name);
      return row.ok;
    }),
  ).toBe(b);
  expect(checked).toStrictEqual(["A", "B"]);
  expect(firstWhere(["", "A", "B"], (x) => x === "")).toBe("");
  expect(firstWhere([0, 1, 2], (n) => n > 3)).toBeUndefined();
});

test("firstValue の確認", () => {
  expect(
    firstValue(
      [
        { id: 1, name: "星" },
        { id: 2, name: "月" },
      ],
      "name",
      (x) => x === "月",
      "なし",
    ),
  ).toBe("月");
  expect(firstValue([{ ok: false }], "ok", () => true, true)).toBe(false);
  expect(firstValue([{ n: 5 }], "n", (n) => n < 3, 0)).toBe(0);

  expect(firstValue([{ n: undefined }, { n: 1 }], "n", () => true, 2)).toBeUndefined();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(firstWhere).toEqualTypeOf<
    <T>(items: readonly T[], predicate: (item: T) => boolean) => T | undefined
  >();
  expectTypeOf(firstWhere<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(firstWhere<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
  expectTypeOf(firstValue).toEqualTypeOf<
    <T, K extends keyof T>(
      rows: readonly T[],
      key: K,
      accept: (value: T[K]) => boolean,
      fallback: T[K],
    ) => T[K]
  >();
  expectTypeOf(firstValue<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    { id: number; name: string }["name"]
  >();
  expectTypeOf(firstValue<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    { id: number; active: boolean }["active"]
  >();
});
