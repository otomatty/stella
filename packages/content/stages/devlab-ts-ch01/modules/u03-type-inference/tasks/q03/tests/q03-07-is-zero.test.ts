// このファイルは書き換えないでください
import source from "../src/q03-07-is-zero.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isZero } from "../src/q03-07-is-zero";
test("問7 isZero", () => {
  expect(isZero(0)).toBe(true);
  expect(isZero(3)).toBe(false);
  expectTypeOf(isZero).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isZero).returns.toEqualTypeOf<boolean>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["isZero"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
