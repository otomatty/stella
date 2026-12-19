// このファイルは書き換えないでください
import source from "../src/q02-18-product-text.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { productText, type Product, catalog } from "../src/q02-18-product-text";
test("問18 productText", () => {
  const product: Product = { code: "A1", price: 150, stock: 3 };
  expect(productText(product, ["code", "price"])).toBe("code=A1, price=150");
  expectTypeOf(productText).parameters.toEqualTypeOf<
    [Product, readonly ("code" | "price" | "stock")[]]
  >();
  expectTypeOf(productText).returns.toEqualTypeOf<string>();
});

test("catalog の確認", () => {
  expect(
    catalog(
      Object.freeze([
        { code: "x", price: 100, stock: 0 },
        { code: "z", price: 50, stock: 4 },
        { code: "y", price: 50, stock: 2 },
      ]),
      ["stock", "code"],
      0,
    ),
  ).toStrictEqual(["stock=4, code=z", "stock=2, code=y", "stock=0, code=x"]);
  expect(
    catalog(
      [
        { code: "x", price: 100, stock: 0 },
        { code: "y", price: 50, stock: 2 },
      ],
      ["code"],
      3,
    ),
  ).toStrictEqual([]);
  expect(catalog([{ code: "z", price: 50, stock: 4 }], [], 4)).toStrictEqual([""]);
  expectTypeOf(catalog).toEqualTypeOf<
    (products: readonly Product[], keys: readonly (keyof Product)[], minStock: number) => string[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsproductText = typeOperators(source, "productText");
  expect(tagsproductText, "productText").toContain("keyof");
});
