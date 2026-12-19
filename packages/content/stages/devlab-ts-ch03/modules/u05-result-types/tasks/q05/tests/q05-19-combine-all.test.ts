// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { combineAll, type Result, settle } from "../src/q05-19-combine-all";
test("問19 combineAll", () => {
  expect(
    combineAll([
      { ok: true, value: 1 },
      { ok: true, value: 2 },
    ]),
  ).toEqual({ ok: true, value: 3 });
  expect(
    combineAll([
      { ok: true, value: 1 },
      { ok: false, error: "x" },
      { ok: false, error: "y" },
    ]),
  ).toEqual({
    ok: false,
    error: "x",
  });
  expect(combineAll([])).toEqual({ ok: true, value: 0 });
  expectTypeOf(combineAll).parameters.toEqualTypeOf<[readonly Result[]]>();
  expectTypeOf(combineAll).returns.toEqualTypeOf<Result>();
});

test("境界と組み合わせ", () => {
  expect(
    combineAll([
      { ok: true, value: 2 },
      { ok: false, error: "早" },
      { ok: false, error: "遅" },
    ]),
  ).toStrictEqual({ ok: false, error: "早" });
  expect(
    combineAll([
      { ok: true, value: -1 },
      { ok: true, value: 1 },
    ]),
  ).toStrictEqual({ ok: true, value: 0 });
});

test("settle の確認", () => {
  expect(settle([[], [{ ok: false, error: "不足" }]])).toStrictEqual({
    ok: false,
    error: "第2組 不足",
  });
  expect(
    settle([
      [
        { ok: true, value: 0 },
        { ok: true, value: -3 },
      ],
      [{ ok: true, value: 5 }],
    ]),
  ).toStrictEqual({ ok: true, value: 2 });
  expect(
    settle([
      [
        { ok: false, error: "A" },
        { ok: false, error: "B" },
      ],
      [{ ok: false, error: "C" }],
    ]),
  ).toStrictEqual({ ok: false, error: "第1組 A" });
  expect(settle([])).toStrictEqual({ ok: true, value: 0 });
  expectTypeOf(settle).toEqualTypeOf<(groups: readonly (readonly Result[])[]) => Result>();
});
