// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { oldest, oldestField } from "../src/q07-11-oldest";
test("問11 oldest", () => {
  const people = [
    { name: "a", age: 30 },
    { name: "b", age: 41 },
  ];
  expect(oldest(people)).toEqual({ name: "b", age: 41 });
  expectTypeOf(oldest(people)).toEqualTypeOf<{ name: string; age: number } | undefined>();
});

test("oldestField の確認", () => {
  expect(
    oldestField(
      [
        { age: 4, name: "A" },
        { age: 4, name: "B" },
      ],
      "name",
      4,
    ),
  ).toBe("A");
  expect(oldestField([{ age: 1, ok: false }], "ok", 0)).toBe(false);
  expect(oldestField([{ age: 1, id: 3 }], "id", 2)).toBeUndefined();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(oldest).toEqualTypeOf<
    <T extends { age: number }>(items: readonly T[]) => T | undefined
  >();
  expectTypeOf(oldest<{ age: number; name: string }>).returns.toEqualTypeOf<
    { age: number; name: string } | undefined
  >();
  expectTypeOf(oldest<{ age: number; ok: boolean }>).returns.toEqualTypeOf<
    { age: number; ok: boolean } | undefined
  >();
  expectTypeOf(oldestField).toEqualTypeOf<
    <T extends { age: number }, K extends keyof T>(
      items: readonly T[],
      key: K,
      min: number,
    ) => T[K] | undefined
  >();
  expectTypeOf(oldestField<{ age: number; name: string }, "name">).returns.toEqualTypeOf<
    { age: number; name: string }["name"] | undefined
  >();
  expectTypeOf(oldestField<{ age: number; ok: boolean }, "ok">).returns.toEqualTypeOf<
    { age: number; ok: boolean }["ok"] | undefined
  >();
});
