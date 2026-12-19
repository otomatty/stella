// このファイルは書き換えないでください
import source from "../src/q03-12-half-if-even.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { halfIfEven } from "../src/q03-12-half-if-even";
test("問12 halfIfEven", () => {
  expect(halfIfEven(8)).toBe(4);
  expect(halfIfEven(7)).toBeUndefined();
  expectTypeOf(halfIfEven).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(halfIfEven).returns.toEqualTypeOf<number | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["halfIfEven"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
