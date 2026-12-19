// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { validatePrice, type Result, lineTotal } from "../src/q05-15-validate-price";
test("問15 validatePrice", () => {
  expect(validatePrice(100)).toEqual({ ok: true, value: 100 });
  expect(validatePrice(-1)).toEqual({ ok: false, error: "価格は0以上にしてください" });
  expect(validatePrice(1.5)).toEqual({ ok: false, error: "価格は整数にしてください" });
  expectTypeOf(validatePrice).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(validatePrice).returns.toEqualTypeOf<Result>();
});

test("lineTotal の確認", () => {
  expect(lineTotal(0, 2)).toStrictEqual({ ok: true, value: 0 });
  expect(lineTotal(120, 2)).toStrictEqual({ ok: true, value: 240 });
  expect(lineTotal(1, 0)).toStrictEqual({ ok: false, error: "個数エラー" });
  expect(lineTotal(-1, 0)).toStrictEqual({ ok: false, error: "価格は0以上にしてください" });
  expectTypeOf(lineTotal).toEqualTypeOf<(price: number, quantity: number) => Result>();
});
