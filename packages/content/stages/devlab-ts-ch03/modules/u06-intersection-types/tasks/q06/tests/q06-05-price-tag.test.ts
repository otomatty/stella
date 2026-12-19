// このファイルは書き換えないでください
import source from "../src/q06-05-price-tag.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priceTag, type Named, type Priced } from "../src/q06-05-price-tag";
test("問5 priceTag", () => {
  expect(priceTag({ name: "りんご", price: 150 })).toBe("りんご 150円");
  expectTypeOf(priceTag).parameters.toEqualTypeOf<[Named & Priced]>();
  expectTypeOf(priceTag).returns.toEqualTypeOf<string>();
});

test("価格が0でも単位を付ける", () => {
  expect(priceTag({ name: "水", price: 0 })).toBe("水 0円");
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "priceTag");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
