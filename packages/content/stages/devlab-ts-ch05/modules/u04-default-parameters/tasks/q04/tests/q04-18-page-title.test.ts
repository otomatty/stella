// このファイルは書き換えないでください
import source from "../src/q04-18-page-title.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pageTitle, shortTitle } from "../src/q04-18-page-title";
test("問18 pageTitle", () => {
  expect(pageTitle("設定")).toBe("設定 | Agora");
  expect(pageTitle("設定", "Lab")).toBe("設定 | Lab");
  expectTypeOf(pageTitle).parameters.toEqualTypeOf<[string, string?]>();
  expectTypeOf(pageTitle).returns.toEqualTypeOf<string>();
});

test("shortTitle の確認", () => {
  expect(shortTitle(" abcde ", 3)).toBe("abc… | Agora");
  expect(shortTitle(" ", undefined, "Lab")).toBe("無題 | Lab");
  expect(shortTitle("ABC", 3, "")).toBe("ABC | ");

  expectTypeOf(shortTitle).toEqualTypeOf<(title: string, max?: number, site?: string) => string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "pageTitle").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
