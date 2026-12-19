// このファイルは書き換えないでください
import source from "../src/q03-10-count-set.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countSet, type Options } from "../src/q03-10-count-set";
test("問10 countSet", () => {
  expect(countSet({ size: 1, bold: false })).toBe(2);
  expect(countSet({})).toBe(0);
  expectTypeOf(countSet).parameters.toEqualTypeOf<[Partial<Options>]>();
  expectTypeOf(countSet).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(countSet({ size: 0, color: "", bold: false })).toBe(3);
  expect(countSet({})).toBe(0);
  expect(countSet({ bold: false })).toBe(1);
});

test("指定された型の作り方を確認する", () => {
  const tagscountSet = typeOperators(source, "countSet");
  expect(tagscountSet, "countSet").toContain("Partial");
});
