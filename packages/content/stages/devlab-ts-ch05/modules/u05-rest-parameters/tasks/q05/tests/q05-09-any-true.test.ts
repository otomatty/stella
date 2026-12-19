// このファイルは書き換えないでください
import source from "../src/q05-09-any-true.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { anyTrue, warnIfAny } from "../src/q05-09-any-true";
test("問9 anyTrue", () => {
  expect(anyTrue(false, true)).toBe(true);
  expect(anyTrue(false)).toBe(false);
  expect(anyTrue()).toBe(false);
  expectTypeOf(anyTrue).parameters.toEqualTypeOf<boolean[]>();
  expectTypeOf(anyTrue).returns.toEqualTypeOf<boolean>();
});

test("先頭と末尾の判定を取りこぼさない", () => {
  expect(anyTrue(true, false, false)).toBe(true);
  expect(anyTrue(false, false, true)).toBe(true);
  expect(anyTrue(false, false, false)).toBe(false);
});

test("warnIfAny の確認", () => {
  expectTypeOf(warnIfAny).toEqualTypeOf<
    (lines: string[], text: string, ...flags: boolean[]) => void
  >();
  const lines = ["前"];
  warnIfAny(lines, "注意", true, true, false);
  expect(lines).toEqual(["前", "注意"]);
  warnIfAny(lines, "なし", false);
  warnIfAny(lines, "なし");
  expect(lines).toEqual(["前", "注意"]);
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "anyTrue").params.some((p) => p.type === "RestElement")).toBe(true);
});
