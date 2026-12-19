// このファイルは書き換えないでください
import source from "../src/q03-14-best-score.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { bestScore } from "../src/q03-14-best-score";
test("問14 bestScore", () => {
  expect(bestScore(80, 90)).toBe(90);
  expect(bestScore(100, 0)).toBe(100);
  expect(bestScore(-1, 0)).toBe(0);
  expect(bestScore(1, 101)).toBe(1);
  expect(bestScore(-1, 120)).toBeUndefined();

  expectTypeOf(bestScore).returns.toEqualTypeOf<number | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["bestScore"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
