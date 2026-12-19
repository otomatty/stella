// このファイルは書き換えないでください
import source from "../src/q02-07-stock.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Stock } from "../src/q02-07-stock";

test("問7 Stock", () => {
  const s = new Stock();
  s.add("りんご", 3);
  s.add("りんご", 2);
  expect(s.count("りんご")).toBe(5);
  expect(s.count("みかん")).toBe(0);
  // @ts-expect-error 在庫は private
  expectTypeOf<Stock>().toHaveProperty("items");
  expectTypeOf<Stock["add"]>().toEqualTypeOf<(item: string, n: number) => void>();
  expectTypeOf<Stock["count"]>().toEqualTypeOf<(item: string) => number>();
});

test("状態の変化と境界", () => {
  const s = new Stock();
  s.add("茶", 2);
  expect(s.take("茶", 3)).toBe(false);
  expect(s.count("茶")).toBe(2);
  expect(s.take("茶", 2)).toBe(true);
  expect(s.count("茶")).toBe(0);
  expect(s.take("水", 1)).toBe(false);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Stock").privateFields).toBeGreaterThanOrEqual(1);
});
