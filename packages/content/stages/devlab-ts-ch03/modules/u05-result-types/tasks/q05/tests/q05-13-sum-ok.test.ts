// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sumOk, type Result, averageOk } from "../src/q05-13-sum-ok";
test("問13 sumOk", () => {
  expect(
    sumOk([
      { ok: true, value: 1 },
      { ok: false, error: "x" },
      { ok: true, value: 2 },
    ]),
  ).toBe(3);
  expect(sumOk([])).toBe(0);
  expectTypeOf(sumOk).parameters.toEqualTypeOf<[readonly Result[]]>();
  expectTypeOf(sumOk).returns.toEqualTypeOf<number>();
});

test("averageOk の確認", () => {
  expect(
    averageOk([
      { ok: true, value: 0 },
      { ok: false, error: "x" },
      { ok: true, value: 5 },
    ]),
  ).toStrictEqual({ ok: true, value: 2.5 });
  expect(averageOk([])).toStrictEqual({ ok: false, error: "成功なし" });
  expect(averageOk([{ ok: false, error: "e" }])).toStrictEqual({ ok: false, error: "成功なし" });
  expectTypeOf(averageOk).toEqualTypeOf<(results: readonly Result[]) => Result>();
});
