// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { tryParseInt, integersUntilEnd, totalUntilEnd } from "../src/q08-19-try-parse-int";
test("問19 tryParseInt", () => {
  expect(tryParseInt("12")).toEqual({ ok: true, value: 12 });
  expect(tryParseInt("1.5")).toEqual({ ok: false, error: "整数ではありません: 1.5" });
  expectTypeOf(tryParseInt).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(tryParseInt).returns.toEqualTypeOf<
    { ok: true; value: number } | { ok: false; error: string }
  >();
});

test("integersUntilEnd の確認", () => {
  expect(integersUntilEnd([" -2 ", "x", "", "0", " END ", "1"])).toStrictEqual({
    values: [-2, 0],
    errors: ["整数ではありません: x"],
  });
  expect(integersUntilEnd(["END", "2"])).toStrictEqual({ values: [], errors: [] });
  expect(integersUntilEnd(["1.5", "a"])).toStrictEqual({
    values: [],
    errors: ["整数ではありません: 1.5", "整数ではありません: a"],
  });
  expectTypeOf(integersUntilEnd).toEqualTypeOf<
    (items: readonly string[]) => { values: number[]; errors: string[] }
  >();
});

test("totalUntilEnd の確認", () => {
  expect(totalUntilEnd([" 3 ", "x", "-1", "END", "2"], false)).toBe(2);
  expect(() => totalUntilEnd([" 3 ", "x", "y"], true)).toThrow(new Error("整数ではありません: x"));
  expect(totalUntilEnd(["0", "END", "x"], true)).toBe(0);
  expect(totalUntilEnd([], false)).toBe(0);
  expectTypeOf(totalUntilEnd).toEqualTypeOf<
    (items: readonly string[], strict: boolean) => number
  >();
});
