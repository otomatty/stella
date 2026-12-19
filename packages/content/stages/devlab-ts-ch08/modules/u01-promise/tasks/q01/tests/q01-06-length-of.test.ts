// このファイルは書き換えないでください
import source from "../src/q01-06-length-of.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { lengthOf } from "../src/q01-06-length-of";
afterEach(() => {
  vi.useRealTimers();
});

test("問6 lengthOf", async () => {
  await expect(lengthOf(Promise.resolve("abc"))).resolves.toBe(3);
  await expect(lengthOf(Promise.resolve(""))).resolves.toBe(0);
  expectTypeOf(lengthOf).parameters.toEqualTypeOf<[Promise<string>]>();
  expectTypeOf(lengthOf).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(lengthOf(Promise.resolve(""))).resolves.toBe(0);
  await expect(lengthOf(Promise.resolve("  a"))).resolves.toBe(3);
  await expect(lengthOf(Promise.reject(new Error("失敗")))).rejects.toThrow("失敗");
});

test("Promise を使って処理する", () => {
  for (const name of ["lengthOf"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "lengthOf", "then")).toBe(true);
});
