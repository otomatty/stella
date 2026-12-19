// このファイルは書き換えないでください
import source from "../src/q03-20-first-char.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstChar, passBadge } from "../src/q03-20-first-char";
test("問20 firstChar", () => {
  expect(firstChar("abc")).toBe("a");
  expect(firstChar("")).toBeUndefined();
  expectTypeOf(firstChar).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(firstChar).returns.toEqualTypeOf<string | undefined>();
});

test("passBadge の確認", () => {
  expect(passBadge("sora", 60)).toBe("S（60点・合格）");
  expect(passBadge("", 60)).toBeUndefined();
  expect(passBadge("A", 59)).toBe("A（59点・不合格）");
  expect(passBadge("test", 101)).toBeUndefined();
  expect(passBadge("a", 0)).toBe("A（0点・不合格）");

  expectTypeOf(passBadge).returns.toEqualTypeOf<string | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["firstChar", "passBadge"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
  const vars = nodes(declaration(source, "passBadge").body, "VariableDeclaration")
    .filter((v) => v.kind === "const")
    .flatMap((v) => nodes(v.declarations, "VariableDeclarator"));
  expect(vars.length).toBeGreaterThanOrEqual(1);
});
