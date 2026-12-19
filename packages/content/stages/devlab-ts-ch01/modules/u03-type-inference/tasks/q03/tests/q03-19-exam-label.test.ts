// このファイルは書き換えないでください
import source from "../src/q03-19-exam-label.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { examLabel } from "../src/q03-19-exam-label";
test("問19 examLabel", () => {
  expect(examLabel("山田", 59, 60)).toBe("山田（60点・合格）");
  expect(examLabel("A", 58, 60)).toBe("A（59点・不合格）");
  expect(examLabel("", 80, 80)).toBeUndefined();
  expect(examLabel("B", 10, 101)).toBeUndefined();
  expect(examLabel("C", -1, 70)).toBeUndefined();

  expectTypeOf(examLabel).returns.toEqualTypeOf<string | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["examLabel"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
