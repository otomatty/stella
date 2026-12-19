// このファイルは書き換えないでください
import source from "../src/q04-05-article-summary.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type ArticleSummary } from "../src/q04-05-article-summary";
test("問5 ArticleSummary", () => {
  expectTypeOf<ArticleSummary>().toEqualTypeOf<{ id: number; title: string }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsArticleSummary = typeOperators(source, "ArticleSummary");
  expect(tagsArticleSummary, "ArticleSummary").toContain("Pick");
});
