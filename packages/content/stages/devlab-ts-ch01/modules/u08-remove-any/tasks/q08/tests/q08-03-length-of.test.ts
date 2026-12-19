// このファイルは書き換えないでください
import source from "../src/q08-03-length-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { lengthOf } from "../src/q08-03-length-of";
test("問3 lengthOf", () => {
  expect(lengthOf("abc")).toBe(3);
  expectTypeOf(lengthOf).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(lengthOf).returns.toEqualTypeOf<number>();
});

test("空白と空の文字列", () => {
  expect(lengthOf("")).toBe(0);
  expect(lengthOf("A B")).toBe(3);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["lengthOf"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
  expect(nodes(declaration(source, "lengthOf").body, "TSAnyKeyword")).toHaveLength(0);
});
