// このファイルは書き換えないでください
import source from "../src/q04-18-to-public-article.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import {
  toPublicArticle,
  type Article,
  type PublicArticle,
  publicBy,
} from "../src/q04-18-to-public-article";
test("問18 toPublicArticle", () => {
  const at = new Date(0);
  expect(
    toPublicArticle({ id: 1, title: "a", body: "x", author: "山田", publishedAt: at }),
  ).toStrictEqual({
    id: 1,
    title: "a",
    author: "山田",
    publishedAt: at,
  });
  expectTypeOf(toPublicArticle).parameters.toEqualTypeOf<[Article]>();
  expectTypeOf(toPublicArticle).returns.toEqualTypeOf<PublicArticle>();
});

test("publicBy の確認", () => {
  expectTypeOf(publicBy).toEqualTypeOf<
    (articles: readonly Article[], author?: string) => PublicArticle[]
  >();
  const input = Object.freeze([
    { id: 1, title: "A", body: "01234567890", author: "甲", publishedAt: new Date(0) },
    { id: 2, title: "B", body: "b", author: "乙", publishedAt: new Date(20) },
    { id: 3, title: "C", body: "1234567890", author: "甲", publishedAt: new Date(0) },
  ]);
  expect(publicBy(input).map((a) => a.id)).toStrictEqual([2, 1, 3]);
  expect(publicBy(input, "乙")).toStrictEqual([
    { id: 2, title: "B", author: "乙", publishedAt: new Date(20) },
  ]);
  expect(publicBy(input, "")).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsPublicArticle = typeOperators(source, "PublicArticle");
  expect(tagsPublicArticle, "PublicArticle").toContain("Omit");
});
