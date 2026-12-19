// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parsePercent, type Result, discounted } from "../src/q05-16-parse-percent";
test("問16 parsePercent", () => {
  expect(parsePercent("50%")).toEqual({ ok: true, value: 50 });
  expect(parsePercent("12.5%")).toEqual({ ok: true, value: 12.5 });
  expect(parsePercent("50")).toEqual({ ok: false, error: "割合ではありません: 50" });
  expect(parsePercent("abc%")).toEqual({ ok: false, error: "割合ではありません: abc%" });
  expect(parsePercent("%")).toEqual({ ok: false, error: "割合ではありません: %" });
  expectTypeOf(parsePercent).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parsePercent).returns.toEqualTypeOf<Result>();
});

test("境界と組み合わせ", () => {
  expect(parsePercent(" %")).toStrictEqual({ ok: false, error: "割合ではありません:  %" });
  expect(parsePercent("Infinity%")).toStrictEqual({
    ok: false,
    error: "割合ではありません: Infinity%",
  });
});

test("discounted の確認", () => {
  expect(discounted(101, "10%")).toStrictEqual({ ok: true, value: 90 });
  expect(discounted(100, "100%")).toStrictEqual({ ok: true, value: 0 });
  expect(discounted(100, "101%")).toStrictEqual({ ok: false, error: "範囲外" });
  expect(discounted(10, "?%")).toStrictEqual({ ok: false, error: "割合ではありません: ?%" });
  expectTypeOf(discounted).toEqualTypeOf<(price: number, text: string) => Result>();
});
