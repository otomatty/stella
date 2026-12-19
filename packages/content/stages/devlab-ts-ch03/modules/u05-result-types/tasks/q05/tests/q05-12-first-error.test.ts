// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { firstError, type Result, firstIssue } from "../src/q05-12-first-error";
test("問12 firstError", () => {
  expect(
    firstError([
      { ok: true, value: 1 },
      { ok: false, error: "x" },
      { ok: false, error: "y" },
    ]),
  ).toBe("x");
  expect(firstError([{ ok: true, value: 1 }])).toBeUndefined();
  expectTypeOf(firstError).parameters.toEqualTypeOf<[readonly Result[]]>();
  expectTypeOf(firstError).returns.toEqualTypeOf<string | undefined>();
});

test("最初の失敗が空文字でもそこで止める", () => {
  expect(
    firstError([
      { ok: true, value: 1 },
      { ok: false, error: "" },
      { ok: false, error: "後" },
    ]),
  ).toBe("");
  expect(firstError([])).toBeUndefined();
});

test("firstIssue の確認", () => {
  expect(
    firstIssue([
      { ok: true, value: 2 },
      { ok: false, error: "数値" },
    ]),
  ).toBe("要確認 数値");
  expect(
    firstIssue([
      { ok: false, error: "" },
      { ok: false, error: "後" },
    ]),
  ).toBe("原因不明");
  expect(firstIssue([])).toBe("問題なし");
  expectTypeOf(firstIssue).toEqualTypeOf<(results: readonly Result[]) => string>();
});
