// このファイルは書き換えないでください
import source from "../src/q05-18-load-settings.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { loadSettings, firstSettings } from "../src/q05-18-load-settings";
test("問18 loadSettings", () => {
  expect(loadSettings('{"a":1}')).toEqual({ a: 1 });
  expect(() => loadSettings("{")).toThrow("設定を読めません");
  try {
    loadSettings("{");
  } catch (error) {
    expect(error instanceof Error && error.cause instanceof SyntaxError).toBe(true);
  }
  expectTypeOf(loadSettings).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(loadSettings).returns.toEqualTypeOf<unknown>();
});

test("firstSettings の確認", () => {
  expect(firstSettings(["{", "null", "3"])).toStrictEqual({ index: 1, data: null });
  expect(firstSettings(["false", "?"])).toStrictEqual({ index: 0, data: false });
  expect(firstSettings(["?", "["])).toBe(null);
  expect(firstSettings([])).toBe(null);
  expectTypeOf(firstSettings).toEqualTypeOf<
    (lines: readonly string[]) => { index: number; data: unknown } | null
  >();
});

test("例外を捕まえる処理", () => {
  const body = declaration(source, "loadSettings").body;
  expect(nodes(body, "TryStatement").some((node) => node.handler !== null)).toBe(true);
});
