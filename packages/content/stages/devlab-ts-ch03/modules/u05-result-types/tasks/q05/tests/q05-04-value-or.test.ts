// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { valueOr, type Result } from "../src/q05-04-value-or";
test("問4 valueOr", () => {
  expect(valueOr({ ok: true, value: 5 }, 0)).toBe(5);
  expect(valueOr({ ok: false, error: "x" }, 0)).toBe(0);
  expectTypeOf(valueOr).parameters.toEqualTypeOf<[Result, number]>();
  expectTypeOf(valueOr).returns.toEqualTypeOf<number>();
});

test("成功した0を既定値に変えない", () => {
  expect(valueOr({ ok: true, value: 0 }, 99)).toBe(0);
  expect(valueOr({ ok: false, error: "" }, 0)).toBe(0);
});
