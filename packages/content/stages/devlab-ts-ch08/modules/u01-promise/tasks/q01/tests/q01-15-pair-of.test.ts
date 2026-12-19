// このファイルは書き換えないでください
import source from "../src/q01-15-pair-of.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { pairOf, labelsFor } from "../src/q01-15-pair-of";
afterEach(() => {
  vi.useRealTimers();
});

test("問15 pairOf", async () => {
  await expect(pairOf(Promise.resolve("a"), Promise.resolve(1))).resolves.toEqual(["a", 1]);
  expectTypeOf(pairOf).parameters.toEqualTypeOf<[Promise<string>, Promise<number>]>();
  expectTypeOf(pairOf).returns.toEqualTypeOf<Promise<[string, number]>>();
});

test("labelsFor の確認", async () => {
  expectTypeOf(labelsFor).toEqualTypeOf<
    (rows: readonly [Promise<string>, Promise<number>][]) => Promise<string[]>
  >();
  await expect(
    labelsFor([
      [Promise.resolve("A"), Promise.resolve(0)],
      [Promise.resolve("B"), Promise.resolve(3)],
    ]),
  ).resolves.toStrictEqual(["A: 0", "B: 3"]);
  await expect(labelsFor([])).resolves.toStrictEqual([]);
  await expect(
    labelsFor([[Promise.resolve("A"), Promise.reject(new Error("失敗"))]]),
  ).rejects.toThrow("失敗");
});

test("Promise を使って処理する", () => {
  for (const name of ["pairOf", "labelsFor"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "pairOf", "all")).toBe(true);
});
