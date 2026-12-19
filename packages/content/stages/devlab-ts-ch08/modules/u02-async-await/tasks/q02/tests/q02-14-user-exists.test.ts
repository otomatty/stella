// このファイルは書き換えないでください
import source from "../src/q02-14-user-exists.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { userExists, existing } from "../src/q02-14-user-exists";
afterEach(() => {
  vi.useRealTimers();
});

test("問14 userExists", async () => {
  await expect(userExists(1)).resolves.toBe(true);
  await expect(userExists(9)).resolves.toBe(false);
  expectTypeOf(userExists).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(userExists).returns.toEqualTypeOf<Promise<boolean>>();
});

test("existing の確認", async () => {
  expectTypeOf(existing).toEqualTypeOf<(ids: readonly number[]) => Promise<number[]>>();
  await expect(existing([2, 9, 1, 2])).resolves.toStrictEqual([2, 1]);
  await expect(existing([9, 0])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["userExists"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
