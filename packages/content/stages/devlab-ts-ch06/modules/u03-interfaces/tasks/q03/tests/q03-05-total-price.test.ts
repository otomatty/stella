// このファイルは書き換えないでください
import source from "../src/q03-05-total-price.ts?raw";
import { contract } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Priced, totalPrice } from "../src/q03-05-total-price";

test("問5 totalPrice", () => {
  expect(totalPrice([{ price: 100 }, { price: 50 }])).toBe(150);
  expectTypeOf(totalPrice).parameters.toEqualTypeOf<[readonly Priced[]]>();
  expectTypeOf(totalPrice).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(totalPrice([])).toBe(0);
  expect(totalPrice(Object.freeze([{ price: 0 }, { price: 12 }]))).toBe(12);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Priced")).toBe(true);
});
