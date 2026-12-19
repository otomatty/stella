// このファイルは書き換えないでください
import source from "../src/q07-15-bit-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { bitOf, flags } from "../src/q07-15-bit-of";
test("問15 bitOf", () => {
  expect(bitOf(true)).toBe(1);
  expect(bitOf(false)).toBe(0);
  expectTypeOf(bitOf).parameters.toEqualTypeOf<[boolean]>();
  expectTypeOf(bitOf).returns.toEqualTypeOf<0 | 1>();
});

test("flags の確認", () => {
  expect(flags(false, false)).toBe(0);
  expect(flags(true, false)).toBe(1);
  expect(flags(false, true)).toBe(2);
  expect(flags(true, true)).toBe(3);
  expectTypeOf(flags).toEqualTypeOf<(read: boolean, write: boolean) => 0 | 1 | 2 | 3>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["bitOf", "flags"]) {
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
