// このファイルは書き換えないでください
import source from "../src/q04-12-summaries.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { summaries, type Article } from "../src/q04-12-summaries";
test("問12 summaries", () => {
  const articles: Article[] = [
    { id: 1, title: "a", body: "x", author: "山田", publishedAt: new Date(0) },
    { id: 2, title: "b", body: "y", author: "佐藤", publishedAt: new Date(0) },
  ];
  expect(summaries(articles)).toStrictEqual([
    { id: 1, title: "a" },
    { id: 2, title: "b" },
  ]);
  expectTypeOf(summaries).parameters.toEqualTypeOf<[readonly Article[]]>();
  expectTypeOf(summaries).returns.toEqualTypeOf<Pick<Article, "id" | "title">[]>();
});

test("境界と組み合わせ", () => {
  expect(summaries([])).toStrictEqual([]);
  expect(
    summaries(
      Object.freeze([
        { id: 1, title: "A", body: "01234567890", author: "甲", publishedAt: new Date(0) },
        { id: 2, title: "B", body: "b", author: "乙", publishedAt: new Date(20) },
        { id: 3, title: "C", body: "1234567890", author: "甲", publishedAt: new Date(0) },
      ]),
    ),
  ).toStrictEqual([
    { id: 1, title: "A" },
    { id: 2, title: "B" },
    { id: 3, title: "C" },
  ]);
});

test("指定された型の作り方を確認する", () => {
  const tagssummaries = typeOperators(source, "summaries");
  expect(tagssummaries, "summaries").toContain("Pick");
});
