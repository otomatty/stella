// このファイルは書き換えないでください
import source from "../src/q03-06-to-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toText } from "../src/q03-06-to-text";
test("問6 toText", () => {
  expect(toText(42)).toBe("42");
  expect(toText(-1.5)).toBe("-1.5");
  expectTypeOf(toText).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(toText).returns.toEqualTypeOf<string>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["toText"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
