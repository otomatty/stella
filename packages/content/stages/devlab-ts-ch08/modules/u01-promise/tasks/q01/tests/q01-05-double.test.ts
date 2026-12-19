// このファイルは書き換えないでください
import source from "../src/q01-05-double.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { double } from "../src/q01-05-double";
afterEach(() => {
  vi.useRealTimers();
});

test("問5 double", async () => {
  await expect(double(Promise.resolve(3))).resolves.toBe(6);
  expectTypeOf(double).parameters.toEqualTypeOf<[Promise<number>]>();
  expectTypeOf(double).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(double(Promise.resolve(-1.5))).resolves.toBe(-3);
  await expect(double(Promise.reject(new Error("停止")))).rejects.toThrow("停止");
});

test("Promise を使って処理する", () => {
  for (const name of ["double"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "double", "then")).toBe(true);
});
