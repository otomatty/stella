// このファイルは書き換えないでください
import source from "../src/q02-03-is-adult.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isAdult } from "../src/q02-03-is-adult";
test("問3 isAdult", () => {
  expect(isAdult(18)).toBe(true);

  expectTypeOf(isAdult).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isAdult).returns.toEqualTypeOf<boolean>();
});

test("境界の1年前と1年後", () => {
  expect(isAdult(17)).toBe(false);
  expect(isAdult(19)).toBe(true);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["isAdult"]) {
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
