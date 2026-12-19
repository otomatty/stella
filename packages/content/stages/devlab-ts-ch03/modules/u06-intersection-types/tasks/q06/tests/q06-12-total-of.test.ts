// このファイルは書き換えないでください
import source from "../src/q06-12-total-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { totalOf, type Named, type Priced, selectedTotal } from "../src/q06-12-total-of";
test("問12 totalOf", () => {
  expect(
    totalOf([
      { name: "りんご", price: 150 },
      { name: "みかん", price: 80 },
    ]),
  ).toBe(230);
  expect(totalOf([])).toBe(0);
  expectTypeOf(totalOf).parameters.toEqualTypeOf<[readonly (Named & Priced)[]]>();
  expectTypeOf(totalOf).returns.toEqualTypeOf<number>();
});

test("selectedTotal の確認", () => {
  expect(
    selectedTotal(
      [
        { name: "茶", price: 100 },
        { name: "羊羹", price: 300 },
        { name: " ", price: 5 },
      ],
      100,
    ),
  ).toBe(100);
  expect(
    selectedTotal(
      [
        { name: "茶", price: 100 },
        { name: " ", price: 5 },
      ],
      "無制限",
    ),
  ).toBe(100);
  expect(selectedTotal([], 0)).toBe(0);
  expectTypeOf(selectedTotal).toEqualTypeOf<
    (items: readonly (Named & Priced)[], cap: number | "無制限") => number
  >();
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "totalOf");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
