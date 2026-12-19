// このファイルは書き換えないでください
import source from "../src/q06-07-make-item.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { makeItem, type Named, type Priced, saleItem } from "../src/q06-07-make-item";
test("問7 makeItem", () => {
  expect(makeItem("りんご", 150)).toEqual({ name: "りんご", price: 150 });
  expectTypeOf(makeItem).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(makeItem).returns.toEqualTypeOf<Named & Priced>();
});

test("0円の商品", () => {
  expect(makeItem("水", 0)).toStrictEqual({ name: "水", price: 0 });
});

test("saleItem の確認", () => {
  expect(saleItem({ name: "茶", price: 100 }, 30)).toStrictEqual({ name: "茶", price: 70 });
  expect(saleItem(Object.freeze({ name: "本", price: 500 }), 600)).toStrictEqual({
    name: "本",
    price: 0,
  });

  expectTypeOf(saleItem).toEqualTypeOf<
    (item: ReturnType<typeof makeItem>, off: number) => ReturnType<typeof makeItem>
  >();
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "makeItem");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
