// このファイルは書き換えないでください
import source from "../src/q03-17-verdict.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { verdict } from "../src/q03-17-verdict";
test("問17 verdict", () => {
  expect(verdict(true, 60)).toBe(true);
  expect(verdict(true, 0)).toBe(false);
  expect(verdict(false, 90)).toBeUndefined();
  expect(verdict(true, 101)).toBeUndefined();
  expect(verdict(true, -1)).toBeUndefined();

  expectTypeOf(verdict).returns.toEqualTypeOf<boolean | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["verdict"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
