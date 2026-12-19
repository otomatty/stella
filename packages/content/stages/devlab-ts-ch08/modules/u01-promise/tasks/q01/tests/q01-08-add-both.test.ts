// このファイルは書き換えないでください
import source from "../src/q01-08-add-both.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { addBoth } from "../src/q01-08-add-both";
afterEach(() => {
  vi.useRealTimers();
});

test("問8 addBoth", async () => {
  await expect(addBoth(Promise.resolve(1), () => Promise.resolve(2))).resolves.toBe(3);
  expectTypeOf(addBoth).parameters.toEqualTypeOf<[Promise<number>, () => Promise<number>]>();
  expectTypeOf(addBoth).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  const log: string[] = [];
  const b = (): Promise<number> => {
    log.push("b");
    return Promise.resolve(0);
  };
  const result = addBoth(Promise.resolve(-1), b);
  expect(log).toStrictEqual([]);
  await expect(result).resolves.toBe(-1);
  await expect(addBoth(Promise.reject(new Error("a")), b)).rejects.toThrow("a");
  expect(log).toStrictEqual(["b"]);
  await expect(addBoth(Promise.resolve(5), () => Promise.reject(new Error("b")))).rejects.toThrow(
    "b",
  );
});

test("Promise を使って処理する", () => {
  for (const name of ["addBoth"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "addBoth", "then")).toBe(true);
});
