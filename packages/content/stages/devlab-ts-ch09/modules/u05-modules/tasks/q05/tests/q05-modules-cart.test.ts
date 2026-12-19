import source from "../src/q05-modules-cart.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, describe, expect, test } from "vitest";
import {
  ValidationError,
  type CartItem,
  addItem,
  cartSummary,
  cartTotal,
  orderReport,
  type Order,
} from "../src/q05-modules-cart";

const items: CartItem[] = [
  { name: "りんご", price: 100, quantity: 3 },
  { name: "みかん", price: 250, quantity: 2 },
];

describe("q05-modules-cart.ts", () => {
  test("addItem", () => {
    expect(addItem(items, { name: "ぶどう", price: 500, quantity: 1 })).toHaveLength(3);
    expect(addItem(items, { name: "りんご", price: 100, quantity: 2 })[0]?.quantity).toBe(5);
    expect(items[0]?.quantity).toBe(3);
  });

  test("数量が1以上の整数でなければ ValidationError を投げる", () => {
    expect(() => addItem(items, { name: "ぶどう", price: 500, quantity: 0 })).toThrow(
      ValidationError,
    );
    expect(() => addItem(items, { name: "ぶどう", price: 500, quantity: 1.5 })).toThrow(
      "数量は1以上の整数にしてください",
    );
  });

  test("cartTotal と cartSummary", () => {
    expect(cartTotal(items)).toBe(880);
    expect(cartSummary(items)).toBe("2種類 合計880円");
  });
});

test("orderReport の確認", () => {
  expectTypeOf(orderReport).toEqualTypeOf<(orders: readonly Order[]) => string[]>();
  const item = { name: "茶", price: 5, quantity: 2 };
  const order: Order = { id: "A", at: new Date(2026, 2, 1), item };
  const other = { ...order, at: new Date(2026, 1, 28, 23) };
  expect(orderReport([order, other, order, { ...other, id: "B" }])).toStrictEqual([
    "2026-02-28: 24円",
    "2026-03-01: 12円",
  ]);
  expect(orderReport([])).toStrictEqual([]);
  expect(() => orderReport([{ ...order, item: { ...item, quantity: 0 } }])).toThrow(
    ValidationError,
  );
  expect(cartTotal([{ name: "茶", price: 5, quantity: 2 }])).toBe(12);
});

test("境界と組み合わせ", () => {
  expect(
    orderReport([
      { id: "特", at: new Date(2024, 1, 29), item: { name: "本", price: 1000, quantity: 1 } },
      { id: "特", at: new Date(2024, 1, 29, 15), item: { name: "本", price: 1000, quantity: 0 } },
    ]),
  ).toStrictEqual(["2024-02-29: 1,100円"]);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of [
    "from ./q05-modules-price priceWithTax",
    "from ./q05-modules-format default",
    "export ValidationError",
    "export orderReport",
  ]) {
    expect(actual, key).toContain(key);
  }
});
