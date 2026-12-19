// このファイルは書き換えないでください
import source from "../src/q02-03-is-adult.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { isAdult } from "../src/q02-03-is-adult";
afterEach(() => {
  vi.useRealTimers();
});

test("問3 isAdult", async () => {
  await expect(isAdult(4)).resolves.toBe(true);
  await expect(isAdult(2)).resolves.toBe(false);
  expectTypeOf(isAdult).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isAdult).returns.toEqualTypeOf<Promise<boolean>>();
});

test("isAdult の境界と組み合わせ（1）", async () => {
  await expect(isAdult(4)).resolves.toBe(true);
  await expect(isAdult(0)).rejects.toThrow("ユーザー 0 はいません");
});

test("isAdult の境界と組み合わせ（2）", async () => {
  await expect(isAdult(2)).resolves.toBe(false);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["isAdult"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
