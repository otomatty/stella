// このファイルは書き換えないでください
import source from "../src/q04-07-cube.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { cube, cubeBatches } from "../src/q04-07-cube";
test("問7 cube", () => {
  expect(cube(3)).toBe(27);
  expect(cube(-2)).toBe(-8);
  expectTypeOf(cube).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(cube).returns.toEqualTypeOf<number>();
});

test("0と小数の3乗", () => {
  expect(cube(0)).toBe(0);
  expect(cube(0.5)).toBe(0.125);
});

test("cubeBatches の確認", () => {
  expect(cubeBatches(3, 5)).toBe(6);
  expect(cubeBatches(2, 4)).toBe(2);
  expect(cubeBatches(0, 8)).toBe(0);
  expect(cubeBatches(1.5, 1)).toBe(4);
  expectTypeOf(cubeBatches).toEqualTypeOf<(side: number, unit: number) => number>();
});

test("指定した演算子を使う", () => {
  expect(
    nodes(declaration(source, "cube").body, "BinaryExpression").some((e) => e.operator === "**"),
  ).toBe(true);
});
