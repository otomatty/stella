// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Book } from "../src/q01-06-book";

test("問6 Book", () => {
  expect(new Book("入門", 1980).priceWithTax()).toBe(2178);
  expectTypeOf(Book).constructorParameters.toEqualTypeOf<[title: string, price: number]>();
  expectTypeOf<Book["priceWithTax"]>().toEqualTypeOf<() => number>();
});

test("状態の変化と境界", () => {
  expect(new Book("本", 99).label()).toBe("本：108円");
  expect(new Book("辞書", 0).priceWithTax()).toBe(0);
});
