// このファイルは書き換えないでください
import source from "../src/q02-02-get-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { getName } from "../src/q02-02-get-name";
afterEach(() => {
  vi.useRealTimers();
});

test("問2 getName", async () => {
  await expect(getName(2)).resolves.toBe("佐藤");
  expectTypeOf(getName).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(getName).returns.toEqualTypeOf<Promise<string>>();
});

test("境界と組み合わせ", async () => {
  await expect(getName(4)).resolves.toBe("田中");
  await expect(getName(0)).rejects.toThrow("ユーザー 0 はいません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getName"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
