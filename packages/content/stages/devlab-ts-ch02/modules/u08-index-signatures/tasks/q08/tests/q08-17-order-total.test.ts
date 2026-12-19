// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { orderTotal, combinedTotal } from "../src/q08-17-order-total";
test("問17 orderTotal", () => {
  expect(orderTotal({ りんご: 150, みかん: 80 }, { りんご: 2, みかん: 3 })).toBe(540);
  expect(() => orderTotal({ りんご: 150 }, { メロン: 1 })).toThrow(Error);
  expectTypeOf(orderTotal).parameter(0).toEqualTypeOf<{ [item: string]: number }>();
  expectTypeOf(orderTotal).parameter(1).toEqualTypeOf<{ [item: string]: number }>();
  expectTypeOf(orderTotal).parameters.toHaveProperty("length").toEqualTypeOf<2>();
  expectTypeOf(orderTotal).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(orderTotal({ p: 0, q: 200 }, { p: 5, q: 1 })).toBe(200);
  expect(() => orderTotal({ p: 50 }, { p: 1, z: 1 })).toThrow(Error);
  expect(orderTotal({}, {})).toBe(0);
});

test("combinedTotal の確認", () => {
  expect(combinedTotal({ a: 10, b: 5 }, [Object.freeze({ a: 2 }), { a: 1, b: 2 }])).toBe(40);
  expect(combinedTotal({}, [])).toBe(0);
  expect(() => combinedTotal({ a: 0 }, [{ a: 1 }, { b: 1 }])).toThrow(Error);
  expectTypeOf(combinedTotal).toEqualTypeOf<
    (prices: { [item: string]: number }, orders: readonly { [item: string]: number }[]) => number
  >();
});
