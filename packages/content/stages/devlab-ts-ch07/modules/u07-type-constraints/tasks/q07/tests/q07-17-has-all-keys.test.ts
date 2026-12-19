// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { hasAllKeys, requiredRows } from "../src/q07-17-has-all-keys";
test("問17 hasAllKeys", () => {
  const value: { a: number; b?: string } = { a: 1 };
  expect(hasAllKeys(value, ["a"])).toBe(true);
  expect(hasAllKeys(value, ["a", "b"])).toBe(false);
  const call = () => {
    // @ts-expect-error c は value のプロパティではない
    hasAllKeys(value, ["c"]);
  };
  expect(typeof call).toBe("function");
});

test("requiredRows の確認", () => {
  expect(
    requiredRows(
      [
        { id: 0, ok: false },
        { id: undefined, ok: undefined },
      ],
      ["ok", "id"],
    ),
  ).toStrictEqual({ valid: [{ id: 0, ok: false }], errors: [{ index: 1, keys: ["ok", "id"] }] });
  expect(requiredRows([{ text: "" }], ["text"])).toStrictEqual({
    valid: [{ text: "" }],
    errors: [],
  });
  expect(requiredRows([{ x: undefined }], [])).toStrictEqual({
    valid: [{ x: undefined }],
    errors: [],
  });

  expect(hasAllKeys({ x: undefined }, ["x"])).toBe(false);
  expect(hasAllKeys({ a: 0, b: "", c: false }, ["a", "b", "c"])).toBe(true);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(hasAllKeys).toEqualTypeOf<
    <T extends object>(obj: T, keys: readonly (keyof T)[]) => boolean
  >();
  expectTypeOf(hasAllKeys<{ id: number; name: string }>).returns.toEqualTypeOf<boolean>();
  expectTypeOf(hasAllKeys<{ id: number; active: boolean }>).returns.toEqualTypeOf<boolean>();
  expectTypeOf(requiredRows).toEqualTypeOf<
    <T extends object, K extends keyof T>(
      rows: readonly T[],
      keys: readonly K[],
    ) => { valid: T[]; errors: { index: number; keys: K[] }[] }
  >();
  expectTypeOf(requiredRows<{ id: number; name: string }, "id" | "name">).returns.toEqualTypeOf<{
    valid: { id: number; name: string }[];
    errors: { index: number; keys: ("id" | "name")[] }[];
  }>();
  expectTypeOf(requiredRows<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<{
    valid: { id: number; active: boolean }[];
    errors: { index: number; keys: "active"[] }[];
  }>();
});
