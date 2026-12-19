// このファイルは書き換えないでください
import source from "../src/q02-08-product-field.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { productField, type Product, sameField } from "../src/q02-08-product-field";
test("問8 productField", () => {
  const product: Product = { code: "A1", price: 150, stock: 3 };
  expect(productField(product, "price")).toBe(150);
  expect(productField(product, "code")).toBe("A1");
  expectTypeOf(productField).parameters.toEqualTypeOf<[Product, "code" | "price" | "stock"]>();
  expectTypeOf(productField).returns.toEqualTypeOf<string | number>();
});

test("境界と組み合わせ", () => {
  expect(productField({ code: "x", price: 100, stock: 0 }, "stock")).toBe(0);
});

test("sameField の確認", () => {
  expect(
    sameField({ code: "y", price: 50, stock: 2 }, { code: "z", price: 50, stock: 4 }, "price"),
  ).toBe(true);
  expect(
    sameField({ code: "y", price: 50, stock: 2 }, { code: "z", price: 50, stock: 4 }, "stock"),
  ).toBe(false);
  expectTypeOf(sameField).toEqualTypeOf<(a: Product, b: Product, key: keyof Product) => boolean>();
});

test("指定された型の作り方を確認する", () => {
  const tagsproductField = typeOperators(source, "productField");
  expect(tagsproductField, "productField").toContain("keyof");
});
