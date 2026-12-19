// このファイルは書き換えないでください
import source from "../src/q04-16-repeat-to-length.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { repeatToLength, paddedLabels } from "../src/q04-16-repeat-to-length";
test("問16 repeatToLength", () => {
  expect(repeatToLength("ab", 5)).toBe("ababa");
  expect(repeatToLength("abc", 3)).toBe("abc");
  expect(repeatToLength("", 3)).toBe("");
  expectTypeOf(repeatToLength).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(repeatToLength).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(repeatToLength("", 5)).toBe("");
  expect(repeatToLength("a", 0)).toBe("");
});

test("paddedLabels の確認", () => {
  expect(paddedLabels(["A", "abcde", ""], 4, "+-")).toStrictEqual(["A+-+", "abcd", "+-+-"]);
  expect(paddedLabels(["xy"], 0, "_")).toStrictEqual([""]);
  expect(paddedLabels([], 2, "-")).toStrictEqual([]);
  expectTypeOf(paddedLabels).toEqualTypeOf<
    (labels: readonly string[], width: number, fill: string) => string[]
  >();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "repeatToLength").body, "WhileStatement").length,
    "repeatToLength",
  ).toBeGreaterThan(0);
});
