// このファイルは書き換えないでください
import source from "../src/q01-15-move-point.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { movePoint, positions, ORIGIN } from "../src/q01-15-move-point";
test("問15 movePoint", () => {
  expect(movePoint({ x: 1, y: 2 }, 3, 4)).toEqual({ x: 4, y: 6 });
  expectTypeOf(movePoint).parameters.toEqualTypeOf<[{ x: number; y: number }, number, number]>();
  expectTypeOf(movePoint).returns.toEqualTypeOf<{ x: number; y: number }>();
});

test("positions の確認", () => {
  expect(positions(Object.freeze({ x: 1, y: 0 }), [1, -1], [2, 2])).toStrictEqual([
    { x: 2, y: -1 },
    { x: 4, y: 1 },
  ]);
  expect(positions(ORIGIN)).toStrictEqual([]);
  expectTypeOf(positions).toEqualTypeOf<
    (start: typeof ORIGIN, ...moves: [number, number][]) => (typeof ORIGIN)[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsmovePoint = typeOperators(source, "movePoint");
  expect(tagsmovePoint, "movePoint").toContain("typeof ORIGIN");
});
