// このファイルは書き換えないでください
import source from "../src/q02-11-discount-price.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { discountPrice } from "../src/q02-11-discount-price";
test("問11 discountPrice", () => {
  expect(discountPrice(1000, 15)).toBe(850);
  expect(discountPrice(999, 10)).toBe(899);
  expectTypeOf(discountPrice).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(discountPrice).returns.toEqualTypeOf<number>();
});

test("割引なし・全額引き・端数", () => {
  expect(discountPrice(1, 25)).toBe(0);
  expect(discountPrice(275, 0)).toBe(275);
  expect(discountPrice(275, 100)).toBe(0);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["discountPrice"]) {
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
