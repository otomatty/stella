// このファイルは書き換えないでください
import source from "../src/q04-15-author-info.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { authorInfo, type Article, type AuthorInfo, authors } from "../src/q04-15-author-info";
test("問15 authorInfo", () => {
  const articles: Article[] = [
    { id: 1, title: "a", body: "x", author: "山田", publishedAt: new Date(0) },
    { id: 2, title: "b", body: "y", author: "佐藤", publishedAt: new Date(0) },
    { id: 3, title: "c", body: "z", author: "山田", publishedAt: new Date(0) },
  ];
  expect(authorInfo(articles, "山田")).toEqual({ author: "山田", articleCount: 2 });
  expectTypeOf<AuthorInfo>().toEqualTypeOf<{ author: string } & { articleCount: number }>();
  expectTypeOf(authorInfo).parameters.toEqualTypeOf<[readonly Article[], string]>();
  expectTypeOf(authorInfo).returns.toEqualTypeOf<AuthorInfo>();
});

test("authors の確認", () => {
  expect(
    authors(
      Object.freeze([
        { id: 1, title: "A", body: "01234567890", author: "甲", publishedAt: new Date(0) },
        { id: 2, title: "B", body: "b", author: "乙", publishedAt: new Date(20) },
        { id: 3, title: "C", body: "1234567890", author: "甲", publishedAt: new Date(0) },
      ]),
      2,
    ),
  ).toStrictEqual([{ author: "甲", articleCount: 2 }]);
  expect(
    authors(
      Object.freeze([
        { id: 1, title: "A", body: "01234567890", author: "甲", publishedAt: new Date(0) },
        { id: 2, title: "B", body: "b", author: "乙", publishedAt: new Date(20) },
        { id: 3, title: "C", body: "1234567890", author: "甲", publishedAt: new Date(0) },
      ]),
      1,
    ),
  ).toStrictEqual([
    { author: "甲", articleCount: 2 },
    { author: "乙", articleCount: 1 },
  ]);
  expect(authors([], 1)).toStrictEqual([]);
  expectTypeOf(authors).toEqualTypeOf<
    (articles: readonly Article[], min: number) => AuthorInfo[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsAuthorInfo = typeOperators(source, "AuthorInfo");
  expect(tagsAuthorInfo, "AuthorInfo").toContain("Pick");
});
