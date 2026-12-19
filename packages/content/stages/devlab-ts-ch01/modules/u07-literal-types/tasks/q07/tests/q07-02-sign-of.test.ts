// このファイルは書き換えないでください
import source from "../src/q07-02-sign-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { signOf } from "../src/q07-02-sign-of";
test("問2 signOf", () => {
  expect(signOf(-5)).toBe(-1);
  expect(signOf(0)).toBe(0);
  expect(signOf(8)).toBe(1);
  expectTypeOf(signOf).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(signOf).returns.toEqualTypeOf<-1 | 0 | 1>();
});

test("絶対値が1未満の小数", () => {
  expect(signOf(-0.1)).toBe(-1);
  expect(signOf(0.1)).toBe(1);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["signOf"]) {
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
