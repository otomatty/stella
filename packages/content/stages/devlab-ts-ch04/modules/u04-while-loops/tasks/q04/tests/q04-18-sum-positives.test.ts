// このファイルは書き換えないでください
import source from "../src/q04-18-sum-positives.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sumPositives, sumUntilLimit } from "../src/q04-18-sum-positives";
test("問18 sumPositives", () => {
  expect(sumPositives([3, -1, 0, 5])).toBe(8);
  expect(sumPositives([])).toBe(0);
  expectTypeOf(sumPositives).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(sumPositives).returns.toEqualTypeOf<number>();
});

test("sumUntilLimit の確認", () => {
  expect(sumUntilLimit([2, -4, 3, 7, 1], 6)).toBe(5);
  expect(sumUntilLimit([3, 2, 1], 5)).toBe(5);
  expect(sumUntilLimit([9, 2], 4)).toBe(0);
  expect(sumUntilLimit([], 0)).toBe(0);
  expectTypeOf(sumUntilLimit).toEqualTypeOf<(values: readonly number[], limit: number) => number>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "sumPositives").body, "ContinueStatement").length,
    "sumPositives",
  ).toBeGreaterThan(0);
});
