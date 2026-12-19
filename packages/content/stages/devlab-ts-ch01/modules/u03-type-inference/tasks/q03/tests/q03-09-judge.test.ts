// このファイルは書き換えないでください
import source from "../src/q03-09-judge.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { judge } from "../src/q03-09-judge";
test("問9 judge", () => {
  expect(judge(60)).toBe("合格");
  expect(judge(59)).toBe("不合格");
  expectTypeOf(judge).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(judge).returns.toEqualTypeOf<"合格" | "不合格">();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["judge"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
