// このファイルは書き換えないでください
import source from "../src/q05-14-longest-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { longestOf, longestPreview } from "../src/q05-14-longest-of";
test("問14 longestOf", () => {
  expect(longestOf("a", "abc", "ab")).toBe("abc");
  expect(longestOf()).toBe("");
  expectTypeOf(longestOf).parameters.toEqualTypeOf<string[]>();
  expectTypeOf(longestOf).returns.toEqualTypeOf<string>();
});

test("longestPreview の確認", () => {
  expect(longestPreview(2, " a ", "bee", "cat")).toBe("be…");
  expect(longestPreview(3)).toBe("");
  expect(longestPreview(0, "x")).toBe("…");
  expect(longestPreview(undefined, "   longer ", "short")).toBe("longe…");
  expect(longestPreview()).toBe("");
  const [max, args] = declaration(source, "longestPreview").params;
  expect(max?.type).toBe("AssignmentPattern");
  expect(args?.type).toBe("RestElement");
  expectTypeOf(longestPreview).toEqualTypeOf<(max?: number, ...words: string[]) => string>();
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "longestOf").params.some((p) => p.type === "RestElement")).toBe(true);
});
