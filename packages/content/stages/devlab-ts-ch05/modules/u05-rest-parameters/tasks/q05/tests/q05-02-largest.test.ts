// このファイルは書き換えないでください
import source from "../src/q05-02-largest.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { largest } from "../src/q05-02-largest";
test("問2 largest", () => {
  expect(largest(3, 9, 2)).toBe(9);
  expect(largest(-1)).toBe(-1);
  expectTypeOf(largest).parameters.toEqualTypeOf<[number, ...number[]]>();
  expectTypeOf(largest).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(largest(-6, -2, -3)).toBe(-2);
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "largest").params.some((p) => p.type === "RestElement")).toBe(true);
});
