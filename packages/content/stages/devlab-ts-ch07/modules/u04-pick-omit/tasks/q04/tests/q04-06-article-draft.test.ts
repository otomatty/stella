// このファイルは書き換えないでください
import source from "../src/q04-06-article-draft.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type ArticleDraft, type DraftFields } from "../src/q04-06-article-draft";
test("問6 ArticleDraft", () => {
  expectTypeOf<ArticleDraft>().toEqualTypeOf<{ title: string; body: string; author: string }>();
});

test("DraftFields の型", () => {
  expectTypeOf<DraftFields>().toEqualTypeOf<"title" | "author" | "body">();
});

test("指定された型の作り方を確認する", () => {
  expect(typeOperators(source, "DraftFields")).toContain("keyof");
  expect(typeOperators(source, "DraftFields")).toContain("ArticleDraft");
  const tagsArticleDraft = typeOperators(source, "ArticleDraft");
  expect(tagsArticleDraft, "ArticleDraft").toContain("Omit");
});
