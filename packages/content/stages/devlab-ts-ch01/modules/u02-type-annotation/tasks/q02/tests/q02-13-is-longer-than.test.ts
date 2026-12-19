// このファイルは書き換えないでください
import source from "../src/q02-13-is-longer-than.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isLongerThan, fitsLabel } from "../src/q02-13-is-longer-than";
test("問13 isLongerThan", () => {
  expect(isLongerThan("hello", 3)).toBe(true);
  expect(isLongerThan("hi", 2)).toBe(false);
  expectTypeOf(isLongerThan).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(isLongerThan).returns.toEqualTypeOf<boolean>();
});

test("空文字と上限の前後", () => {
  expect(isLongerThan("", 0)).toBe(false);
  expect(isLongerThan("ab", 3)).toBe(false);
  expect(isLongerThan("abc", 2)).toBe(true);
});

test("fitsLabel の確認", () => {
  expect(fitsLabel("abc", 2, 3)).toBe(true);
  expect(fitsLabel("", 0, 0)).toBe(true);
  expect(fitsLabel("ab", 3, 4)).toBe(false);
  expect(fitsLabel("abc", 0, 2)).toBe(false);
  expect(fitsLabel("x", 2, 1)).toBe(false);
  expectTypeOf(fitsLabel).toEqualTypeOf<(text: string, min: number, max: number) => boolean>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["isLongerThan", "fitsLabel"]) {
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
