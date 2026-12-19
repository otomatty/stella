// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { timeoutMs, retryBudget } from "../src/q02-17-timeout-ms";
test("問17 timeoutMs", () => {
  expect(timeoutMs({ timeoutSeconds: 5 })).toBe(5000);
  expect(timeoutMs({})).toBe(30000);
  expectTypeOf(timeoutMs).parameters.toEqualTypeOf<[{ timeoutSeconds?: number }]>();
  expectTypeOf(timeoutMs).returns.toEqualTypeOf<number>();
});

test("retryBudget の確認", () => {
  expect(retryBudget({})).toBe(90000);
  expect(retryBudget({ retries: 0, timeoutSeconds: 1.5 })).toBe(1500);
  expect(retryBudget({ timeoutSeconds: 0 })).toBe(0);
  expect(() => retryBudget({ retries: -1 })).toThrow(Error);
  expect(() => retryBudget({ retries: 1.5 })).toThrow(Error);
  expect(() => retryBudget({ timeoutSeconds: NaN })).toThrow(Error);
  expect(() => retryBudget({ timeoutSeconds: -1 })).toThrow(Error);
  expectTypeOf(retryBudget).toEqualTypeOf<
    (options: { readonly retries?: number; timeoutSeconds?: number }) => number
  >();
});
