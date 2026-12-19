// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseCsvLine, csvTotal } from "../src/q08-12-parse-csv-line";
test("問12 parseCsvLine", () => {
  expect(parseCsvLine("a, b ,c")).toEqual(["a", "b", "c"]);
  expect(parseCsvLine("x")).toEqual(["x"]);
  expectTypeOf(parseCsvLine).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseCsvLine).returns.toEqualTypeOf<string[]>();
});

test("csvTotal の確認", () => {
  expect(csvTotal(" 1, 2.5, -1")).toBe(2.5);
  expect(() => csvTotal("1, ,x")).toThrow("2列目");
  expect(() => csvTotal("abc, ,3")).toThrow("1列目");
  expectTypeOf(csvTotal).toEqualTypeOf<(text: string) => number>();
});
