// このファイルは書き換えないでください
import source from "../src/q04-11-first-index-over.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstIndexOver, exceeded } from "../src/q04-11-first-index-over";
test("問11 firstIndexOver", () => {
  expect(firstIndexOver([1, 5, 10], 4)).toBe(1);
  expect(firstIndexOver([1, 2], 4)).toBe(-1);
  expectTypeOf(firstIndexOver).parameters.toEqualTypeOf<[readonly number[], number]>();
  expectTypeOf(firstIndexOver).returns.toEqualTypeOf<number>();
});

test("exceeded の確認", () => {
  expect(exceeded([1, 2, 1, -5], 3)).toBe(2);
  expect(exceeded([5, -5], 4)).toBe(0);
  expect(exceeded([], 3)).toBe(-1);
  expectTypeOf(exceeded).toEqualTypeOf<(items: readonly number[], limit: number) => number>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "firstIndexOver").body, "WhileStatement").length,
    "firstIndexOver",
  ).toBeGreaterThan(0);
  expect(
    nodes(declaration(source, "firstIndexOver").body, "BreakStatement").length,
    "firstIndexOver",
  ).toBeGreaterThan(0);
});
