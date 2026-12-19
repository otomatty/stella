// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { orElse, type Result, recoverTotal, checkTotal } from "../src/q05-20-or-else";
test("問20 orElse", () => {
  expect(orElse({ ok: true, value: 1 }, { ok: true, value: 2 })).toEqual({ ok: true, value: 1 });
  expect(orElse({ ok: false, error: "x" }, { ok: true, value: 2 })).toEqual({ ok: true, value: 2 });
  expectTypeOf(orElse).parameters.toEqualTypeOf<[Result, Result]>();
  expectTypeOf(orElse).returns.toEqualTypeOf<Result>();
});

test("recoverTotal の確認", () => {
  expect(
    recoverTotal([
      [
        { ok: true, value: 0 },
        { ok: true, value: 99 },
      ],
      [
        { ok: false, error: "失敗" },
        { ok: true, value: 4 },
      ],
    ]),
  ).toStrictEqual({ ok: true, value: 4 });
  expect(
    recoverTotal([
      [
        { ok: true, value: 2 },
        { ok: false, error: "無視" },
      ],
    ]),
  ).toStrictEqual({ ok: true, value: 2 });
  expect(
    recoverTotal([
      [
        { ok: false, error: "初" },
        { ok: false, error: "再" },
      ],
      [
        { ok: false, error: "後" },
        { ok: false, error: "最後" },
      ],
    ]),
  ).toStrictEqual({ ok: false, error: "再" });
  expect(recoverTotal([])).toStrictEqual({ ok: true, value: 0 });
  expectTypeOf(recoverTotal).toEqualTypeOf<(attempts: readonly [Result, Result][]) => Result>();
});

test("checkTotal の確認", () => {
  expect(
    checkTotal(
      [
        [
          { ok: false, error: "初回" },
          { ok: true, value: 2 },
        ],
      ],
      3,
    ),
  ).toStrictEqual({ ok: false, error: "3未満です" });
  expect(
    checkTotal(
      [
        [
          { ok: true, value: 2 },
          { ok: true, value: 9 },
        ],
      ],
      2,
    ),
  ).toStrictEqual({ ok: true, value: 2 });
  expect(
    checkTotal(
      [
        [
          { ok: false, error: "A" },
          { ok: false, error: "B" },
        ],
      ],
      5,
    ),
  ).toStrictEqual({ ok: false, error: "B" });
  expect(checkTotal([], 0)).toStrictEqual({ ok: true, value: 0 });
  expectTypeOf(checkTotal).toEqualTypeOf<
    (attempts: readonly [Result, Result][], min: number) => Result
  >();
});
