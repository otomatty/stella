// このファイルは書き換えないでください
import source from "../src/q03-15-char-count.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { charCount, room } from "../src/q03-15-char-count";
test("問15 charCount", () => {
  expect(charCount("TypeScript")).toBe(10);
  expect(charCount("")).toBe(0);
  expectTypeOf(charCount).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(charCount).returns.toEqualTypeOf<number>();
});

test("room の確認", () => {
  expect(room("abc", 4)).toBe(1);
  expect(room("abc", 3)).toBe(0);
  expect(room("abc", 2)).toBeUndefined();

  expectTypeOf(room).returns.toEqualTypeOf<number | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["charCount", "room"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
