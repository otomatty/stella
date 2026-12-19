// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countInvalidJson, invalidRows } from "../src/q05-17-count-invalid-json";
test("問17 countInvalidJson", () => {
  expect(countInvalidJson(["1", "{", "[]", "x"])).toBe(2);
  expect(countInvalidJson([])).toBe(0);
  expectTypeOf(countInvalidJson).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(countInvalidJson).returns.toEqualTypeOf<number>();
});

test("invalidRows の確認", () => {
  expect(invalidRows([" ", "{", "null", "false", "?"])).toStrictEqual([2, 5]);
  expect(invalidRows(["0", "[]"])).toStrictEqual([]);
  expect(invalidRows([])).toStrictEqual([]);
  expectTypeOf(invalidRows).toEqualTypeOf<(texts: readonly string[]) => number[]>();
});
