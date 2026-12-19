// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { levelValue, type Level, hardest } from "../src/q01-17-level-value";
test("問17 levelValue", () => {
  expectTypeOf<Level>().toEqualTypeOf<1 | 2 | 3 | "max">();
  expect(levelValue("max")).toBe(10);
  expect(levelValue(2)).toBe(2);
  expectTypeOf(levelValue).parameters.toEqualTypeOf<[Level]>();
  expectTypeOf(levelValue).returns.toEqualTypeOf<number>();
});

test("hardest の確認", () => {
  expect(hardest([1, "max", 3, "max"])).toStrictEqual([1, "max"]);
  expect(hardest([1, 3, 3])).toStrictEqual([1, 3]);
  expect(hardest([])).toBe("なし");
  expectTypeOf(hardest).toEqualTypeOf<(levels: readonly Level[]) => [number, Level] | "なし">();
});
