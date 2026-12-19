// このファイルは書き換えないでください
import source from "../src/q02-01-subtract.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { subtract } from "../src/q02-01-subtract";
test("問1 subtract", () => {
  expect(subtract(5, 3)).toBe(2);
  expect(subtract(0, 7)).toBe(-7);
  expectTypeOf(subtract).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(subtract).returns.toEqualTypeOf<number>();
});

test("左右の順序と小数", () => {
  expect(subtract(2, 7)).toBe(-5);
  expect(subtract(0.5, -0.25)).toBe(0.75);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["subtract"]) {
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
});
