// このファイルは書き換えないでください
import source from "../src/q03-11-result-line.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { resultLine } from "../src/q03-11-result-line";
test("問11 resultLine", () => {
  expect(resultLine("青木", 60)).toBe("青木 合格");
  expect(resultLine("伊藤", 59)).toBe("伊藤 不合格");
  expect(resultLine("A", 99)).toBe("A 合格");

  expectTypeOf(resultLine).returns.toEqualTypeOf<string>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["resultLine"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
  const vars = nodes(declaration(source, "resultLine").body, "VariableDeclaration")
    .filter((v) => v.kind === "const")
    .flatMap((v) => nodes(v.declarations, "VariableDeclarator"));
  expect(vars.length).toBeGreaterThanOrEqual(1);
});
