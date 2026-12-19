// このファイルは書き換えないでください
import source from "../src/q04-20-split-by.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { splitBy, cleanList } from "../src/q04-20-split-by";
test("問20 splitBy", () => {
  expect(splitBy("a,b,c")).toEqual(["a", "b", "c"]);
  expect(splitBy("a b", " ")).toEqual(["a", "b"]);
  expectTypeOf(splitBy).parameters.toEqualTypeOf<[string, string?]>();
  expectTypeOf(splitBy).returns.toEqualTypeOf<string[]>();
});

test("cleanList の確認", () => {
  expect(cleanList(" a, ,a,b ,c")).toBe("a / b / c");
  expect(cleanList(" a|a|b|c ", "|", "", 2)).toBe("ab");
  expect(cleanList("a,b", undefined, "+", 0)).toBe("");
  expect(cleanList("abc", "", ":")).toBe("a:b:c");
  expect(cleanList("a,b,c,d,e,f")).toBe("a / b / c / d / e");

  expectTypeOf(cleanList).toEqualTypeOf<
    (text: string, input?: string, output?: string, max?: number) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "splitBy").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
