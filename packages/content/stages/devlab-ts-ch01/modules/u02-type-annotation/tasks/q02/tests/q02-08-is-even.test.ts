// このファイルは書き換えないでください
import source from "../src/q02-08-is-even.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isEven } from "../src/q02-08-is-even";
test("問8 isEven", () => {
  expect(isEven(4)).toBe(true);
  expect(isEven(7)).toBe(false);
  expect(isEven(0)).toBe(true);
  expectTypeOf(isEven).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isEven).returns.toEqualTypeOf<boolean>();
});

test("負の整数の偶奇", () => {
  expect(isEven(-2)).toBe(true);
  expect(isEven(-3)).toBe(false);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["isEven"]) {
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
