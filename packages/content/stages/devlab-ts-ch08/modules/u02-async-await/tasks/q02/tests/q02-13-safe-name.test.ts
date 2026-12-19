// このファイルは書き換えないでください
import source from "../src/q02-13-safe-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { safeName, safeNames } from "../src/q02-13-safe-name";
afterEach(() => {
  vi.useRealTimers();
});

test("問13 safeName", async () => {
  await expect(safeName(1)).resolves.toBe("山田");
  await expect(safeName(9)).resolves.toBe("不明");
  expectTypeOf(safeName).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(safeName).returns.toEqualTypeOf<Promise<string>>();
});

test("safeNames の確認", async () => {
  expectTypeOf(safeNames).toEqualTypeOf<(ids: readonly number[]) => Promise<string[]>>();
  await expect(safeNames([9, 1, 4, 9])).resolves.toStrictEqual(["不明", "山田", "田中", "不明"]);
  await expect(safeNames([])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["safeName"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
