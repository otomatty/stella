// このファイルは書き換えないでください
import source from "../src/q01-10-recover.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { recover, readOrZero } from "../src/q01-10-recover";
afterEach(() => {
  vi.useRealTimers();
});

test("問10 recover", async () => {
  await expect(recover(Promise.resolve(5))).resolves.toBe(5);
  await expect(recover(Promise.reject(new Error("x")))).resolves.toBe(0);
  expectTypeOf(recover).parameters.toEqualTypeOf<[Promise<number>]>();
  expectTypeOf(recover).returns.toEqualTypeOf<Promise<number>>();
});

test("readOrZero の確認", async () => {
  expectTypeOf(readOrZero).toEqualTypeOf<(text: Promise<string>) => Promise<number>>();
  await expect(readOrZero(Promise.resolve("-3"))).resolves.toBe(-3);
  await expect(readOrZero(Promise.resolve("不正"))).resolves.toBe(0);
  await expect(readOrZero(Promise.reject(new Error("通信")))).resolves.toBe(0);
});

test("Promise を使って処理する", () => {
  for (const name of ["recover", "readOrZero"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "recover", "catch")).toBe(true);
});
