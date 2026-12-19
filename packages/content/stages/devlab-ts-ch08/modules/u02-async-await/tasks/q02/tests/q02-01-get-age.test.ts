// このファイルは書き換えないでください
import source from "../src/q02-01-get-age.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { getAge } from "../src/q02-01-get-age";
afterEach(() => {
  vi.useRealTimers();
});

test("問1 getAge", async () => {
  await expect(getAge(1)).resolves.toBe(34);
  await expect(getAge(9)).rejects.toThrow("ユーザー 9 はいません");
  expectTypeOf(getAge).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(getAge).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(getAge(4)).resolves.toBe(20);
  await expect(getAge(0)).rejects.toThrow("ユーザー 0 はいません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getAge"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
