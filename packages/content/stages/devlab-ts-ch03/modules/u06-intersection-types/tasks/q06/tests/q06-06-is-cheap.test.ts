// このファイルは書き換えないでください
import source from "../src/q06-06-is-cheap.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isCheap, type Named, type Priced } from "../src/q06-06-is-cheap";
test("問6 isCheap", () => {
  expect(isCheap({ name: "りんご", price: 150 }, 200)).toBe(true);
  expect(isCheap({ name: "メロン", price: 1000 }, 200)).toBe(false);
  expectTypeOf(isCheap).parameters.toEqualTypeOf<[Named & Priced, number]>();
  expectTypeOf(isCheap).returns.toEqualTypeOf<boolean>();
});

test("上限と等しい場合を含める", () => {
  expect(isCheap({ name: "茶", price: 20 }, 20)).toBe(true);
  expect(isCheap({ name: "茶", price: 21 }, 20)).toBe(false);
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "isCheap");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
