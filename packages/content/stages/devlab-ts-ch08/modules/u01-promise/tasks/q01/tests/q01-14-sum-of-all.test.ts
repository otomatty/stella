// このファイルは書き換えないでください
import source from "../src/q01-14-sum-of-all.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { sumOfAll, sumOr } from "../src/q01-14-sum-of-all";
// ms ミリ秒後に value で解決する Promise
const later = <T>(value: T, ms: number) =>
  new Promise<T>((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
afterEach(() => {
  vi.useRealTimers();
});

test("問14 sumOfAll", async () => {
  await expect(sumOfAll([Promise.resolve(1), later(2, 5)])).resolves.toBe(3);
  await expect(sumOfAll([])).resolves.toBe(0);
  expectTypeOf(sumOfAll).returns.toEqualTypeOf<Promise<number>>();
});

test("sumOr の確認", async () => {
  expectTypeOf(sumOr).toEqualTypeOf<
    (promises: Promise<number>[], fallback: number) => Promise<number>
  >();
  await expect(
    sumOr([Promise.resolve(1), Promise.reject(new Error("x")), Promise.resolve(0)], 5),
  ).resolves.toBe(6);
  await expect(
    sumOr([Promise.reject(new Error("失敗")), Promise.reject(new Error("失敗"))], -1),
  ).resolves.toBe(-2);
  await expect(sumOr([], 99)).resolves.toBe(0);
});

test("Promise を使って処理する", () => {
  for (const name of ["sumOfAll", "sumOr"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "sumOfAll", "all")).toBe(true);
});
