// このファイルは書き換えないでください
import source from "../src/q01-07-trimmed.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { trimmed, sizeAfterTrim } from "../src/q01-07-trimmed";
afterEach(() => {
  vi.useRealTimers();
});

test("問7 trimmed", async () => {
  await expect(trimmed(Promise.resolve("  a "))).resolves.toBe("a");
  expectTypeOf(trimmed).parameters.toEqualTypeOf<[Promise<string>]>();
  expectTypeOf(trimmed).returns.toEqualTypeOf<Promise<string>>();
});

test("sizeAfterTrim の確認", async () => {
  expectTypeOf(sizeAfterTrim).toEqualTypeOf<(promise: Promise<string>) => Promise<number>>();
  await expect(sizeAfterTrim(Promise.resolve("  空 海 "))).resolves.toBe(3);
  await expect(sizeAfterTrim(Promise.resolve("  "))).resolves.toBe(0);
  await expect(sizeAfterTrim(Promise.reject(new Error("失敗")))).rejects.toThrow("失敗");
});

test("Promise を使って処理する", () => {
  for (const name of ["trimmed", "sizeAfterTrim"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "trimmed", "then")).toBe(true);
});
