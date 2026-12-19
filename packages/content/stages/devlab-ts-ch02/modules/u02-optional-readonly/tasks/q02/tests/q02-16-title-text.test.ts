// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { titleText, bookCard } from "../src/q02-16-title-text";
test("問16 titleText", () => {
  expect(titleText({ title: "入門", subtitle: "TypeScript" })).toBe("入門: TypeScript");
  expect(titleText({ title: "入門" })).toBe("入門");
  expectTypeOf(titleText).parameters.toEqualTypeOf<[{ title: string; subtitle?: string }]>();
  expectTypeOf(titleText).returns.toEqualTypeOf<string>();
});

test("bookCard の確認", () => {
  expect(bookCard({ id: 2, title: " 月 ", subtitle: " 海 " })).toBe("#2 月: 海");
  expect(bookCard({ id: 0, title: "星" })).toBe("#0 星");
  expect(bookCard({ id: 5, title: "空", subtitle: " " })).toBe("#5 空");
  expectTypeOf(bookCard).toEqualTypeOf<
    (book: { readonly id: number; title: string; subtitle?: string }) => string
  >();
  const original = Object.freeze({ id: 1, title: " 夜 ", subtitle: " A " });
  expect(bookCard(original)).toBe("#1 夜: A");
});
