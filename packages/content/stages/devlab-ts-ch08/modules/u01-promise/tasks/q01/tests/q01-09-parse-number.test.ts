// このファイルは書き換えないでください
import source from "../src/q01-09-parse-number.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { parseNumber } from "../src/q01-09-parse-number";
afterEach(() => {
  vi.useRealTimers();
});

test("問9 parseNumber", async () => {
  await expect(parseNumber(Promise.resolve("12"))).resolves.toBe(12);
  await expect(parseNumber(Promise.resolve("abc"))).rejects.toThrow(Error);
  expectTypeOf(parseNumber).parameters.toEqualTypeOf<[Promise<string>]>();
  expectTypeOf(parseNumber).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(parseNumber(Promise.resolve(" 0 "))).resolves.toBe(0);
  await expect(parseNumber(Promise.resolve("-3.5"))).resolves.toBe(-3.5);
  await expect(parseNumber(Promise.reject(new Error("別")))).rejects.toThrow("別");
});

test("Promise を使って処理する", () => {
  for (const name of ["parseNumber"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "parseNumber", "then")).toBe(true);
});
