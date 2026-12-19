// このファイルは書き換えないでください
import source from "../src/q01-19-rejected-messages.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { rejectedMessages, errorSummary } from "../src/q01-19-rejected-messages";
afterEach(() => {
  vi.useRealTimers();
});

test("問19 rejectedMessages", async () => {
  await expect(
    rejectedMessages([
      Promise.resolve(1),
      Promise.reject(new Error("x")),
      Promise.reject(new Error("y")),
    ]),
  ).resolves.toEqual(["x", "y"]);
  // eslint-disable-next-line @typescript-eslint/prefer-promise-reject-errors -- Error でない理由で失敗させる
  await expect(rejectedMessages([Promise.reject(404)])).resolves.toEqual(["不明なエラー"]);
  expectTypeOf(rejectedMessages).returns.toEqualTypeOf<Promise<string[]>>();
});

test("errorSummary の確認", async () => {
  expectTypeOf(errorSummary).toEqualTypeOf<
    (promises: Promise<unknown>[]) => Promise<{ message: string; count: number }[]>
  >();
  await expect(
    errorSummary([
      Promise.reject(new Error("a")),
      Promise.resolve(1),
      Promise.reject(new Error("不明なエラー")),
      Promise.reject(new Error("a")),
    ]),
  ).resolves.toStrictEqual([
    { message: "a", count: 2 },
    { message: "不明なエラー", count: 1 },
  ]);
  await expect(errorSummary([Promise.resolve(1)])).resolves.toStrictEqual([]);
  await expect(errorSummary([])).resolves.toStrictEqual([]);
});

test("Promise を使って処理する", () => {
  for (const name of ["rejectedMessages", "errorSummary"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "rejectedMessages", "allSettled")).toBe(true);
});
