// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { safeDivide, type Result } from "../src/q05-06-safe-divide";
test("問6 safeDivide", () => {
  expect(safeDivide(6, 3)).toEqual({ ok: true, value: 2 });
  expect(safeDivide(1, 0)).toEqual({ ok: false, error: "0で割ることはできません" });
  expectTypeOf(safeDivide).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(safeDivide).returns.toEqualTypeOf<Result>();
});

test("分子が0のときも分母を調べる", () => {
  expect(safeDivide(0, 0)).toStrictEqual({ ok: false, error: "0で割ることはできません" });
  expect(safeDivide(0, 2)).toStrictEqual({ ok: true, value: 0 });
  expect(safeDivide(-1, 2)).toStrictEqual({ ok: true, value: -0.5 });
});
