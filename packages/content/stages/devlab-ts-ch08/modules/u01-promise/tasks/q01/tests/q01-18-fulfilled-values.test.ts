// このファイルは書き換えないでください
import source from "../src/q01-18-fulfilled-values.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { fulfilledValues, successfulTotal } from "../src/q01-18-fulfilled-values";
afterEach(() => {
  vi.useRealTimers();
});

test("問18 fulfilledValues", async () => {
  await expect(
    fulfilledValues([Promise.resolve(1), Promise.reject(new Error("x")), Promise.resolve(3)]),
  ).resolves.toEqual([1, 3]);
  expectTypeOf(fulfilledValues).returns.toEqualTypeOf<Promise<number[]>>();
});

test("successfulTotal の確認", async () => {
  expectTypeOf(successfulTotal).toEqualTypeOf<
    (
      promises: Promise<number>[],
      accept: (n: number) => boolean,
    ) => Promise<{ sum: number; selected: number; failed: number }>
  >();
  await expect(
    successfulTotal(
      [
        Promise.resolve(0),
        Promise.reject(new Error("失敗")),
        Promise.resolve(-2),
        Promise.resolve(5),
      ],
      (n) => n >= 0,
    ),
  ).resolves.toStrictEqual({ sum: 5, selected: 2, failed: 1 });
  await expect(
    successfulTotal([Promise.reject(new Error("失敗"))], () => true),
  ).resolves.toStrictEqual({ sum: 0, selected: 0, failed: 1 });
  await expect(successfulTotal([], () => true)).resolves.toStrictEqual({
    sum: 0,
    selected: 0,
    failed: 0,
  });
});

test("Promise を使って処理する", () => {
  for (const name of ["fulfilledValues", "successfulTotal"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "fulfilledValues", "allSettled")).toBe(true);
});
