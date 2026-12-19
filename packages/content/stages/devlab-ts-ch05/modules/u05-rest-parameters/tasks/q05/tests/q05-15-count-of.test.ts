// このファイルは書き換えないでください
import source from "../src/q05-15-count-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countOf, tally } from "../src/q05-15-count-of";
test("問15 countOf", () => {
  expect(countOf("a", "a", "b", "a")).toBe(2);
  expect(countOf("a")).toBe(0);
  expectTypeOf(countOf).parameters.toEqualTypeOf<[string, ...string[]]>();
  expectTypeOf(countOf).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(countOf("x")).toBe(0);
  expect(countOf("a", "a", "A", "a")).toBe(2);
});

test("tally の確認", () => {
  expect(tally(" a ", [], "a", " a", "b")).toBe(2);
  expect(tally("x", [])).toBe(0);
  expectTypeOf(tally).toEqualTypeOf<
    (target: string, log: string[], ...items: string[]) => number
  >();
  const lines = ["前"];
  expect(tally(" 本 ", lines, "本 ", " 本", "棚")).toBe(2);
  expect(tally("棚", lines, "本")).toBe(0);
  expect(lines).toEqual(["前", "本（2件）"]);
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "countOf").params.some((p) => p.type === "RestElement")).toBe(true);
});
