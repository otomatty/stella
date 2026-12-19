import { describe, expect, expectTypeOf, test } from "vitest";
import { type Book, createBook, describeBook, bookOffer } from "../src/q01-object-type";

test("Book の型", () => {
  expectTypeOf<Book>().toEqualTypeOf<{ title: string; author: string; price: number }>();
});

describe("describeBook", () => {
  test("『タイトル』著者（価格）の形にする", () => {
    expect(describeBook({ title: "TypeScript入門", author: "山田", price: 1200 })).toBe(
      "『TypeScript入門』山田（1,200円）",
    );
    expect(describeBook({ title: "React", author: "佐藤", price: 980 })).toBe(
      "『React』佐藤（980円）",
    );
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(describeBook).parameters.toEqualTypeOf<[Book]>();
    expectTypeOf(describeBook).returns.toEqualTypeOf<string>();
  });
});

describe("createBook", () => {
  test("引数から Book を作る", () => {
    expect(createBook("TypeScript入門", "山田", 1200)).toEqual({
      title: "TypeScript入門",
      author: "山田",
      price: 1200,
    });
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(createBook).parameters.toEqualTypeOf<[string, string, number]>();
    expectTypeOf(createBook).returns.toEqualTypeOf<Book>();
  });
});

test("bookOffer の確認", () => {
  expect(bookOffer(" 空 ", " 星 ", 1200, 2, 100)).toBe("『空』星（1,200円） × 2冊 合計2,300円");
  expect(bookOffer("月", "星", 500, 1, 700)).toBe("『月』星（500円） × 1冊 合計0円");
  expect(() => bookOffer(" ", "星", 100, 1, 0)).toThrow(Error);
  expect(() => bookOffer("月", "", 100, 1, 0)).toThrow(Error);
  expect(() => bookOffer("月", "星", 100, 0, 0)).toThrow(Error);
  expect(() => bookOffer("月", "星", 100, 1.5, 0)).toThrow(Error);
  expectTypeOf(bookOffer).toEqualTypeOf<
    (title: string, author: string, price: number, quantity: number, coupon: number) => string
  >();
});
