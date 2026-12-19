// このファイルは書き換えないでください
import source from "../src/q04-09-food.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Product, Food } from "../src/q04-09-food";

test("問9 Food", () => {
  expect(new Product("ペン", 200).priceWithTax()).toBe(220);
  expect(new Food("パン", 200).priceWithTax()).toBe(216);
});

test("境界と組み合わせ", () => {
  expect(new Product("紙", 99).label()).toBe("紙：108円");
  expect(new Food("米", 99).label()).toBe("米：106円");
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Food").parent).toBe("Product");
});
