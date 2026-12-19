// このファイルは書き換えないでください
import source from "../src/q02-16-is-between.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isBetween, overlaps } from "../src/q02-16-is-between";
test("問16 isBetween", () => {
  expect(isBetween(5, 1, 10)).toBe(true);
  expect(isBetween(10, 1, 10)).toBe(true);
  expect(isBetween(11, 1, 10)).toBe(false);
  expectTypeOf(isBetween).parameters.toEqualTypeOf<[number, number, number]>();
  expectTypeOf(isBetween).returns.toEqualTypeOf<boolean>();
});

test("overlaps の確認", () => {
  expect(overlaps(9, 17, 9)).toBe(true);
  expect(overlaps(8, 17, 18)).toBe(false);
  expect(overlaps(22, 3, 1)).toBe(true);
  expect(overlaps(22, 3, 12)).toBe(false);
  expect(overlaps(12, 12, 13)).toBe(false);
  expectTypeOf(overlaps).toEqualTypeOf<(start: number, end: number, hour: number) => boolean>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["isBetween", "overlaps"]) {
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
