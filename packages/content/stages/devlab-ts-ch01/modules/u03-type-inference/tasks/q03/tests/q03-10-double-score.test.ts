// このファイルは書き換えないでください
import source from "../src/q03-10-double-score.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { doubleScore } from "../src/q03-10-double-score";
test("問10 doubleScore", () => {
  expect(doubleScore(50)).toBe(100);
  expect(doubleScore(51)).toBe(0);
  expect(doubleScore(-1)).toBe(0);
  expect(doubleScore(29)).toBe(58);

  expectTypeOf(doubleScore).returns.toEqualTypeOf<number>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["doubleScore"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
