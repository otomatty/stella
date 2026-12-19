// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { countWhere, countField } from "../src/q07-15-count-where";
test("問15 countWhere", () => {
  expect(countWhere([1, 2, 3], (n) => n > 1)).toBe(2);
  expect(countWhere(["a", "bb"], (s) => s.length === 2)).toBe(1);
});

test("countField の確認", () => {
  expect(
    countField(
      [
        { id: 2, name: "月" },
        { id: 1, name: "星" },
      ],
      "id",
      (n) => n > 1,
    ),
  ).toBe(1);
  expect(countField([{ ok: true }, { ok: false }], "ok", (x) => !x)).toBe(1);
  expect(countField([{ id: 2, name: "月" }], "name", (s) => s === "星")).toBe(0);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(countWhere).toEqualTypeOf<
    <T>(items: readonly T[], predicate: (item: T) => boolean) => number
  >();
  expectTypeOf(countWhere<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(countWhere<{ id: number; active: boolean }>).returns.toEqualTypeOf<number>();
  expectTypeOf(countField).toEqualTypeOf<
    <T, K extends keyof T>(items: readonly T[], key: K, accept: (value: T[K]) => boolean) => number
  >();
  expectTypeOf(countField<{ id: number; name: string }, "name">).returns.toEqualTypeOf<number>();
  expectTypeOf(
    countField<{ id: number; active: boolean }, "active">,
  ).returns.toEqualTypeOf<number>();
});
