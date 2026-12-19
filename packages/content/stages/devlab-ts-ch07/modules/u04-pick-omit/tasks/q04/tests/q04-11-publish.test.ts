// このファイルは書き換えないでください
import source from "../src/q04-11-publish.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { publish, type Article, publishBatch } from "../src/q04-11-publish";
test("問11 publish", () => {
  const at = new Date("2026-12-01T09:00:00Z");
  expect(publish({ title: "t", body: "b", author: "a" }, 1, at)).toEqual({
    id: 1,
    title: "t",
    body: "b",
    author: "a",
    publishedAt: at,
  });
  expectTypeOf(publish).parameters.toEqualTypeOf<
    [Omit<Article, "id" | "publishedAt">, number, Date]
  >();
  expectTypeOf(publish).returns.toEqualTypeOf<Article>();
});

test("publishBatch の確認", () => {
  expectTypeOf(publishBatch).toEqualTypeOf<
    (drafts: readonly Omit<Article, "id" | "publishedAt">[], start: number, at: Date) => Article[]
  >();
  const draft = Object.freeze({ title: "a", body: "x", author: "山" });
  const at = new Date(10);
  expect(publishBatch([draft, draft], 0, at)).toStrictEqual([
    { ...draft, id: 0, publishedAt: at },
    { ...draft, id: 1, publishedAt: at },
  ]);
  expect(publishBatch([], 1, at)).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagspublish = typeOperators(source, "publish");
  expect(tagspublish, "publish").toContain("Omit");
});
