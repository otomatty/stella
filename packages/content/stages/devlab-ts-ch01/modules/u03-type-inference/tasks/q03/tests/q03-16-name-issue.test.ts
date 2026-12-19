// このファイルは書き換えないでください
import source from "../src/q03-16-name-issue.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { nameIssue } from "../src/q03-16-name-issue";
test("問16 nameIssue", () => {
  expect(nameIssue("", 0)).toBe("未入力");
  expect(nameIssue("abc", 3)).toBeUndefined();
  expect(nameIssue("abc", 2)).toBe("長すぎ");
  expect(nameIssue("a", 0)).toBe("長すぎ");

  expectTypeOf(nameIssue).returns.toEqualTypeOf<"未入力" | "長すぎ" | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["nameIssue"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
