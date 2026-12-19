// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { entriesText, selectedText } from "../src/q08-19-entries-text";
test("問19 entriesText", () => {
  expect(entriesText({ a: 1, b: 2 })).toBe("a=1, b=2");
  expect(entriesText({})).toBe("");
  expectTypeOf(entriesText).parameters.toEqualTypeOf<[{ [key: string]: number }]>();
  expectTypeOf(entriesText).returns.toEqualTypeOf<string>();
});

test("selectedText の確認", () => {
  expect(selectedText({ a: 0, b: 3, c: 1 }, ["c", "z", "a", "c"])).toBe("c=1, a=0");
  expect(selectedText({ a: 1 }, ["b"])).toBe("なし");
  expect(selectedText({}, [])).toBe("なし");
  expectTypeOf(selectedText).toEqualTypeOf<
    (record: { [key: string]: number }, keys: readonly string[]) => string
  >();
});
