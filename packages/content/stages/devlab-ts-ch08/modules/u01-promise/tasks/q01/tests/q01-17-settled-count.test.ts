// このファイルは書き換えないでください
import source from "../src/q01-17-settled-count.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { settledCount, enough } from "../src/q01-17-settled-count";
afterEach(() => {
  vi.useRealTimers();
});

test("問17 settledCount", async () => {
  await expect(
    settledCount([Promise.resolve(1), Promise.reject(new Error("x")), Promise.resolve(3)]),
  ).resolves.toBe(2);
  expectTypeOf(settledCount).returns.toEqualTypeOf<Promise<number>>();
});

test("enough の確認", async () => {
  expectTypeOf(enough).toEqualTypeOf<
    (promises: Promise<number>[], min: number, report: (n: number) => void) => Promise<boolean>
  >();
  const log: number[] = [];
  const record = (n: number): void => {
    log.push(n);
  };
  await expect(
    enough([Promise.resolve(0), Promise.reject(new Error("失敗"))], 1, record),
  ).resolves.toBe(true);
  await expect(enough([Promise.reject(new Error("失敗"))], 1, record)).resolves.toBe(false);
  await expect(enough([], 0, record)).resolves.toBe(true);
  expect(log).toStrictEqual([1, 0, 0]);
  await expect(settledCount([])).resolves.toBe(0);
});

test("Promise を使って処理する", () => {
  for (const name of ["settledCount", "enough"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "settledCount", "allSettled")).toBe(true);
});
