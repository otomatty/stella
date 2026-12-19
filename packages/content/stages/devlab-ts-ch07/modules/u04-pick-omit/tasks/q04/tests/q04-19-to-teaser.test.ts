// このファイルは書き換えないでください
import source from "../src/q04-19-to-teaser.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toTeaser, type Article, type Teaser, teasers } from "../src/q04-19-to-teaser";
test("問19 toTeaser", () => {
  const base: Article = {
    id: 1,
    title: "入門",
    body: "TypeScriptを始めよう",
    author: "山田",
    publishedAt: new Date(0),
  };
  expect(toTeaser(base)).toStrictEqual({ title: "入門", excerpt: "TypeScript…" });
  expect(toTeaser({ ...base, body: "短い" }).excerpt).toBe("短い");
  expectTypeOf(toTeaser).parameters.toEqualTypeOf<[Article]>();
  expectTypeOf(toTeaser).returns.toEqualTypeOf<Teaser>();
});

test("teasers の確認", () => {
  expectTypeOf(teasers).toEqualTypeOf<
    (
      articles: readonly Article[],
      accept: (summary: Pick<Article, "id" | "title">) => boolean,
    ) => (Teaser & Pick<Article, "id">)[]
  >();
  const seen: unknown[] = [];
  expect(
    teasers(
      Object.freeze([
        { id: 1, title: "A", body: "01234567890", author: "甲", publishedAt: new Date(0) },
        { id: 2, title: "B", body: "b", author: "乙", publishedAt: new Date(20) },
        { id: 3, title: "C", body: "1234567890", author: "甲", publishedAt: new Date(0) },
      ]),
      (row) => {
        seen.push(row);
        return row.id !== 2;
      },
    ),
  ).toStrictEqual([
    { id: 1, title: "A", excerpt: "0123456789…" },
    { id: 3, title: "C", excerpt: "1234567890" },
  ]);
  expect(seen).toStrictEqual([
    { id: 1, title: "A" },
    { id: 2, title: "B" },
    { id: 3, title: "C" },
  ]);
  expect(
    toTeaser({
      ...{ id: 1, title: "A", body: "01234567890", author: "甲", publishedAt: new Date(0) },
      body: "🌸123456789!",
    }).excerpt,
  ).toBe("🌸123456789…");
  expect(teasers([], () => true)).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsTeaser = typeOperators(source, "Teaser");
  expect(tagsTeaser, "Teaser").toContain("Pick");
});
