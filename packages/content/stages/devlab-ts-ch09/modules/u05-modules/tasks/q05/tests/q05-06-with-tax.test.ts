// このファイルは書き換えないでください
import source from "../src/q05-06-with-tax.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withTax } from "../src/q05-06-with-tax";
test("問6 withTax", () => {
  expect(withTax(100)).toBe(110);
  expect(withTax(980)).toBe(1078);
  expectTypeOf(withTax).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(withTax).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(withTax(5)).toBe(6);
  expect(withTax(0)).toBe(0);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["import priceWithTax"]) {
    expect(actual, key).toContain(key);
  }
});
