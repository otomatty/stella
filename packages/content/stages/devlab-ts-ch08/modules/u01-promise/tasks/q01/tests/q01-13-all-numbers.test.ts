// このファイルは書き換えないでください
import source from "../src/q01-13-all-numbers.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { allNumbers, firstDouble } from "../src/q01-13-all-numbers";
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

test("問13 allNumbers", async () => {
  await expect(allNumbers([later(1, 10), Promise.resolve(2)])).resolves.toEqual([1, 2]);
  await expect(allNumbers([Promise.resolve(1), Promise.reject(new Error("x"))])).rejects.toThrow(
    "x",
  );
  expectTypeOf(allNumbers).returns.toEqualTypeOf<Promise<number[]>>();
});

test("境界と組み合わせ", async () => {
  await expect(allNumbers([])).resolves.toStrictEqual([]);
  await expect(allNumbers([Promise.reject(new Error("中断"))])).rejects.toThrow("中断");
});

test("firstDouble の確認", async () => {
  expectTypeOf(firstDouble).toEqualTypeOf<
    (promises: Promise<number>[]) => Promise<number | undefined>
  >();
  await expect(firstDouble([later(3, 5), Promise.resolve(8)])).resolves.toBe(6);
  await expect(firstDouble([Promise.resolve(0)])).resolves.toBe(0);
  await expect(firstDouble([])).resolves.toBeUndefined();
  await expect(
    firstDouble([Promise.resolve(1), Promise.reject(new Error("失敗"))]),
  ).rejects.toThrow("失敗");
});

test("Promise を使って処理する", () => {
  for (const name of ["allNumbers", "firstDouble"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "allNumbers", "all")).toBe(true);
});
