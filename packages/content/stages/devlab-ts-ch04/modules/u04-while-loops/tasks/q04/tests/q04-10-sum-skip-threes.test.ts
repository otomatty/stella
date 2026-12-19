// このファイルは書き換えないでください
import source from "../src/q04-10-sum-skip-threes.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sumSkipThrees } from "../src/q04-10-sum-skip-threes";
test("問10 sumSkipThrees", () => {
  expect(sumSkipThrees(6)).toBe(12);
  expect(sumSkipThrees(2)).toBe(3);
  expect(sumSkipThrees(0)).toBe(0);
  expectTypeOf(sumSkipThrees).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(sumSkipThrees).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(sumSkipThrees(9)).toBe(27);
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "sumSkipThrees").body, "WhileStatement").length,
    "sumSkipThrees",
  ).toBeGreaterThan(0);
  expect(
    nodes(declaration(source, "sumSkipThrees").body, "ContinueStatement").length,
    "sumSkipThrees",
  ).toBeGreaterThan(0);
});
