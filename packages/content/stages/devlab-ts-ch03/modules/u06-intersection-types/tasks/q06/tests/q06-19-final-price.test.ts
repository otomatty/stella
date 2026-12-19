// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { finalPrice, type Discounted, type Priced, discountTotal } from "../src/q06-19-final-price";
test("問19 finalPrice", () => {
  expectTypeOf<Discounted>().toEqualTypeOf<Priced & { discount: number }>();
  expect(finalPrice({ price: 1000, discount: 200 })).toBe(800);
  expect(finalPrice({ price: 100, discount: 200 })).toBe(0);
  expectTypeOf(finalPrice).parameters.toEqualTypeOf<[Discounted]>();
  expectTypeOf(finalPrice).returns.toEqualTypeOf<number>();
});

test("discountTotal の確認", () => {
  expect(
    discountTotal([
      { price: 20, discount: 2, count: 3 },
      { price: 10, discount: 30, count: 2 },
    ]),
  ).toStrictEqual({ ok: true, value: 54 });
  expect(
    discountTotal([
      { price: 3, discount: 2, count: 1 },
      { price: 7, discount: 0, count: 0 },
      { price: 3, discount: 1, count: -1 },
    ]),
  ).toStrictEqual({ ok: false, error: "2行目" });
  expect(discountTotal([])).toStrictEqual({ ok: true, value: 0 });
  expectTypeOf(discountTotal).toEqualTypeOf<
    (
      items: readonly (Discounted & { count: number })[],
    ) => { ok: true; value: number } | { ok: false; error: string }
  >();
});
