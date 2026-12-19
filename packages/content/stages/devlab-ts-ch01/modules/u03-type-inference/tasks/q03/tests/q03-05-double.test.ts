// このファイルは書き換えないでください
import source from "../src/q03-05-double.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { double } from "../src/q03-05-double";
test("問5 double", () => {
  expect(double(4)).toBe(8);
  expectTypeOf(double).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(double).returns.toEqualTypeOf<number>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["double"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
