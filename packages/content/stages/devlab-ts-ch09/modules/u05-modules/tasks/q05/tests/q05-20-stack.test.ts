// このファイルは書き換えないでください
import source from "../src/q05-20-stack.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Stack, receipts, type Receipt } from "../src/q05-20-stack";
test("問20 Stack", () => {
  const stack = new Stack();
  stack.push(1);
  stack.push(2);
  expect(stack.pop()).toBe(2);
  expect(stack.size).toBe(1);
});

test("receipts の確認", () => {
  expectTypeOf(receipts).toEqualTypeOf<(events: readonly Receipt[]) => Map<string, string>>();
  const at = new Date(2024, 1, 29, 23);
  const next = new Date(2024, 2, 1);
  const buy: Receipt = { id: "A", at, price: 100, action: "buy" };
  const undo: Receipt = { id: "U", at, action: "undo", price: 0 };
  const events = Object.freeze([
    buy,
    { ...buy, price: 60 },
    { ...buy, id: "B", price: 5 },
    { ...buy, at: next, price: 1000 },
    undo,
    undo,
    { ...undo, at: new Date(2024, 2, 2) },
  ]);
  expect([...receipts(events)]).toStrictEqual([
    ["2024-02-29", "110円"],
    ["2024-03-01", "1,100円"],
    ["2024-03-02", "0円"],
  ]);
  expect(receipts([]).size).toBe(0);
  expect(() => receipts([buy, { ...buy, price: -1 }])).toThrow(RangeError);
  expect(() => receipts([{ ...buy, at: new Date(NaN) }])).toThrow(RangeError);
  expect(() => receipts([{ ...buy, price: 2.5 }])).toThrow(RangeError);
  expect(new Stack().pop()).toBeUndefined();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["export Stack", "export Receipt", "import priceWithTax", "import formatYen"]) {
    expect(actual, key).toContain(key);
  }
});
