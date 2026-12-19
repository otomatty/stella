// このファイルは書き換えないでください
import source from "../src/q05-11-multiply-all.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { multiplyAll, productWithin } from "../src/q05-11-multiply-all";
test("問11 multiplyAll", () => {
  expect(multiplyAll(2, 3, 4)).toBe(24);
  expect(multiplyAll()).toBe(1);
  expectTypeOf(multiplyAll).parameters.toEqualTypeOf<number[]>();
  expectTypeOf(multiplyAll).returns.toEqualTypeOf<number>();
});

test("productWithin の確認", () => {
  expect(productWithin(10, 2, 3)).toBe(6);
  expect(productWithin(10, 2, 5, 2)).toBe(10);
  expect(productWithin(10, 25, 0)).toBe(0);
  expect(productWithin(4)).toBe(1);
  expectTypeOf(productWithin).toEqualTypeOf<(max: number, ...factors: number[]) => number>();
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "multiplyAll").params.some((p) => p.type === "RestElement")).toBe(
    true,
  );
});
