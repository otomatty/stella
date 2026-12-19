// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { totalPrice, type Product, type Service, paidSummary } from "../src/q07-12-total-price";
test("問12 totalPrice", () => {
  const product: Product = { name: "りんご", price: 150, stock: 10 };
  const service: Service = { name: "相談", price: 3000, hours: 1 };
  expect(totalPrice([product, service])).toBe(3150);

  expectTypeOf(totalPrice).parameters.toEqualTypeOf<[readonly { price: number }[]]>();
  expectTypeOf(totalPrice).returns.toEqualTypeOf<number>();
});

test("追加項目の有無が異なる要素を混ぜる", () => {
  const list = Object.freeze([{ price: 0 }, { price: 210, title: "追加" }]);
  expect(totalPrice(list)).toBe(210);
  expect(totalPrice([])).toBe(0);
});

test("paidSummary の確認", () => {
  expect(paidSummary([{ price: 0 }, { price: 19 }, { price: 12 }])).toStrictEqual([2, 31]);
  expect(paidSummary([])).toStrictEqual([0, 0]);
  expect(paidSummary(Object.freeze([{ price: 5, extra: 1 }, { price: 0 }]))).toStrictEqual([1, 5]);
  expectTypeOf(paidSummary).toEqualTypeOf<
    (items: readonly { price: number }[]) => [number, number]
  >();
});
