// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lookupOr, invoiceRows } from "../src/q08-20-lookup-or";
test("問20 lookupOr", () => {
  expect(lookupOr({ ja: "こんにちは" }, "ja", "?")).toBe("こんにちは");
  expect(lookupOr({ ja: "こんにちは" }, "en", "?")).toBe("?");
  expectTypeOf(lookupOr).parameters.toEqualTypeOf<[{ [key: string]: string }, string, string]>();
  expectTypeOf(lookupOr).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(lookupOr({ a: "" }, "a", "?")).toBe("");
  expect(lookupOr({}, "constructor", "?")).toBe("?");
});

test("invoiceRows の確認", () => {
  expect(
    invoiceRows({ a: 100, b: 0 }, { a: "米" }, [
      { sku: "a", count: 2 },
      { sku: "b" },
      { sku: "a" },
    ]),
  ).toStrictEqual({
    rows: [
      ["米", 200],
      ["b", 0],
      ["米", 100],
    ],
    total: 300,
  });
  expect(invoiceRows({ a: 90 }, { a: "" }, [{ sku: "a", count: 0 }])).toStrictEqual({
    rows: [["", 0]],
    total: 0,
  });
  expect(invoiceRows({}, {}, [])).toStrictEqual({ rows: [], total: 0 });
  expect(() => invoiceRows({ a: 1 }, {}, [{ sku: "a" }, { sku: "x" }])).toThrow(Error);
  expect(() => invoiceRows({}, {}, [{ sku: "constructor" }])).toThrow(Error);
  const delivery = Object.freeze({ sku: "b", count: 2, address: "東京" });
  const reservation = Object.freeze({ sku: "c", note: "取置", price: 1 });
  expect(invoiceRows({ b: 500, c: 60 }, {}, [delivery, reservation])).toStrictEqual({
    rows: [
      ["b", 1000],
      ["c", 60],
    ],
    total: 1060,
  });
  expectTypeOf(invoiceRows).toEqualTypeOf<
    (
      prices: { [sku: string]: number },
      names: { [sku: string]: string },
      orders: readonly { sku: string; count?: number }[],
    ) => { rows: [string, number][]; total: number }
  >();
});
