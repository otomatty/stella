// このファイルは書き換えないでください
import source from "../src/q03-08-sign.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sign } from "../src/q03-08-sign";
test("問8 sign", () => {
  expect(sign(5)).toBe("plus");
  expect(sign(-3)).toBe("minus");
  expect(sign(0)).toBe("zero");
  expectTypeOf(sign).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(sign).returns.toEqualTypeOf<"plus" | "minus" | "zero">();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["sign"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
