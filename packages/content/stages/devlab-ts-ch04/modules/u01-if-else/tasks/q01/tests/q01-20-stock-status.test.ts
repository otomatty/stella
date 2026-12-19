// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { stockStatus, delivery } from "../src/q01-20-stock-status";
test("問20 stockStatus", () => {
  expect(stockStatus(0)).toBe("在庫なし");
  expect(stockStatus(5)).toBe("残りわずか");
  expect(stockStatus(6)).toBe("在庫あり");
  expectTypeOf(stockStatus).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(stockStatus).returns.toEqualTypeOf<"在庫あり" | "残りわずか" | "在庫なし">();
});

test("delivery の確認", () => {
  expect(delivery(6, 1, 4999, 22, false)).toStrictEqual({
    status: "残りわずか",
    fee: 600,
    total: 5599,
  });
  expect(delivery(1, 1, 5000, 4, false)).toStrictEqual({ status: "在庫なし", fee: 0, total: 5000 });
  expect(delivery(8, 2, 1000, 5, false)).toStrictEqual({
    status: "在庫あり",
    fee: 500,
    total: 2500,
  });
  expect(delivery(2, 1, 300, 23, true)).toStrictEqual({ status: "残りわずか", fee: 0, total: 300 });
  expect(() => delivery(0, 1, 100, 12, true)).toThrow(Error);
  expect(() => delivery(1, 0, 100, 12, false)).toThrow(Error);
  expectTypeOf(delivery).toEqualTypeOf<
    (
      stock: number,
      count: number,
      price: number,
      hour: number,
      member: boolean,
    ) => { status: string; fee: number; total: number }
  >();
});
