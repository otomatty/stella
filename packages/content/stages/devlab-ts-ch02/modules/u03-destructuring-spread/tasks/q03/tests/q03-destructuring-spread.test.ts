import { describe, expect, expectTypeOf, test } from "vitest";
import {
  type Product,
  restock,
  summary,
  updatePrice,
  stockReport,
} from "../src/q03-destructuring-spread";

const apple = (): Product => ({ id: 1, name: "りんご", price: 150, stock: 12 });

describe("updatePrice", () => {
  test("price だけを変えた新しいオブジェクトを返す", () => {
    const product = apple();
    const updated = updatePrice(product, 120);
    expect(updated).toEqual({ id: 1, name: "りんご", price: 120, stock: 12 });
    expect(updated).not.toBe(product);
  });

  test("元のオブジェクトは変えない", () => {
    const product = apple();
    updatePrice(product, 120);
    expect(product).toEqual(apple());
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(updatePrice).parameters.toEqualTypeOf<[Product, number]>();
    expectTypeOf(updatePrice).returns.toEqualTypeOf<Product>();
  });
});

describe("restock", () => {
  test("stock を増やした新しいオブジェクトを返し、元は変えない", () => {
    const product = apple();
    expect(restock(product, 8)).toEqual({ id: 1, name: "りんご", price: 150, stock: 20 });
    expect(product).toEqual(apple());
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(restock).parameters.toEqualTypeOf<[Product, number]>();
    expectTypeOf(restock).returns.toEqualTypeOf<Product>();
  });
});

describe("summary", () => {
  test("名前、価格、在庫を並べる", () => {
    expect(summary(apple())).toBe("りんご: 150円（在庫 12）");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(summary).parameters.toEqualTypeOf<[Product]>();
    expectTypeOf(summary).returns.toEqualTypeOf<string>();
  });
});

test("stockReport の確認", () => {
  expect(
    stockReport(Object.freeze({ id: 1, name: "茶", price: 80, stock: 1 }), {
      price: 120,
      arrival: 2,
      sold: 3,
    }),
  ).toBe("茶: 120円（在庫 0） / 売上360円");
  expect(stockReport({ id: 2, name: "海苔", price: 100, stock: 2 }, {})).toBe(
    "海苔: 100円（在庫 2） / 売上0円",
  );
  expect(stockReport({ id: 3, name: "飴", price: 50, stock: 2 }, { price: 0, sold: 1 })).toBe(
    "飴: 0円（在庫 1） / 売上0円",
  );
  expect(() =>
    stockReport({ id: 4, name: "米", price: 100, stock: 1 }, { arrival: 1, sold: 3 }),
  ).toThrow(Error);
  expectTypeOf(stockReport).toEqualTypeOf<
    (product: Product, update: { price?: number; arrival?: number; sold?: number }) => string
  >();
});
