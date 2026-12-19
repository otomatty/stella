// このファイルは書き換えないでください
import source from "../src/q08-04-is-adult.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isAdult } from "../src/q08-04-is-adult";
test("問4 isAdult", () => {
  expect(isAdult(20)).toBe(true);
  expect(isAdult(19)).toBe(false);
  expectTypeOf(isAdult).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isAdult).returns.toEqualTypeOf<boolean>();
});

test("20歳を過ぎた場合も含める", () => {
  expect(isAdult(21)).toBe(true);
  expect(isAdult(18)).toBe(false);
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
  expect(nodes(declaration(source, "isAdult").body, "TSAnyKeyword")).toHaveLength(0);
});
