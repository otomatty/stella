// このファイルは書き換えないでください
import source from "../src/q05-07-average-all.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { averageAll } from "../src/q05-07-average-all";
test("問7 averageAll", () => {
  expect(averageAll(2, 4, 9)).toBe(5);
  expect(averageAll()).toBe(0);
  expectTypeOf(averageAll).parameters.toEqualTypeOf<number[]>();
  expectTypeOf(averageAll).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(averageAll(0, 2, 4)).toBe(2);
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "averageAll").params.some((p) => p.type === "RestElement")).toBe(true);
});
