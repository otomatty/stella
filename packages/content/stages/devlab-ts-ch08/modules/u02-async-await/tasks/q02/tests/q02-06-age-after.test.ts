// このファイルは書き換えないでください
import source from "../src/q02-06-age-after.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { ageAfter, adultAfter } from "../src/q02-06-age-after";
afterEach(() => {
  vi.useRealTimers();
});

test("問6 ageAfter", async () => {
  await expect(ageAfter(2, 5)).resolves.toBe(24);
  expectTypeOf(ageAfter).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(ageAfter).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(ageAfter(4, 0)).resolves.toBe(20);
  await expect(ageAfter(0, 2)).rejects.toThrow("ユーザー 0 はいません");
});

test("adultAfter の確認", async () => {
  expectTypeOf(adultAfter).toEqualTypeOf<(id: number, years: number) => Promise<boolean>>();
  await expect(adultAfter(2, 1)).resolves.toBe(true);
  await expect(adultAfter(2, 0)).resolves.toBe(false);
  await expect(adultAfter(9, 0)).rejects.toThrow("ユーザー 9 はいません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["ageAfter"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
