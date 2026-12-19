// このファイルは書き換えないでください
import source from "../src/q08-01-add.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { add } from "../src/q08-01-add";
test("問1 add", () => {
  expect(add(2, 3)).toBe(5);
  expectTypeOf(add).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(add).returns.toEqualTypeOf<number>();
});

test("負の数と小数", () => {
  expect(add(-2, 0)).toBe(-2);
  expect(add(1.5, 0.25)).toBe(1.75);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["add"]) {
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
  expect(nodes(declaration(source, "add").body, "TSAnyKeyword")).toHaveLength(0);
});
