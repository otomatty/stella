// このファイルは書き換えないでください
import source from "../src/q02-14-split-discount.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { splitDiscount } from "../src/q02-14-split-discount";
test("問14 splitDiscount", () => {
  expect(splitDiscount(1000, 100, 7)).toBe(129);
  expect(splitDiscount(100, 120, 2)).toBe(0);
  expect(splitDiscount(1000, 0, 4)).toBe(250);
  expectTypeOf(splitDiscount).toEqualTypeOf<
    (total: number, coupon: number, people: number) => number
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["splitDiscount"]) {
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
