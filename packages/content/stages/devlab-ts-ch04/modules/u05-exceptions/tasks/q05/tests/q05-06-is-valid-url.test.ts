// このファイルは書き換えないでください
import source from "../src/q05-06-is-valid-url.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isValidUrl, selectUrl } from "../src/q05-06-is-valid-url";
test("問6 isValidUrl", () => {
  expect(isValidUrl("https://example.com")).toBe(true);
  expect(isValidUrl("example.com")).toBe(false);
  expectTypeOf(isValidUrl).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isValidUrl).returns.toEqualTypeOf<boolean>();
});

test("selectUrl の確認", () => {
  expect(selectUrl(" https://a.example ", "https://b.example")).toStrictEqual({
    ok: true,
    url: "https://a.example",
  });
  expect(selectUrl("/", " https://b.example ")).toStrictEqual({
    ok: true,
    url: "https://b.example",
  });
  expect(selectUrl("x", "")).toStrictEqual({ ok: false });
  expectTypeOf(selectUrl).toEqualTypeOf<
    (text: string, fallback: string) => { ok: true; url: string } | { ok: false }
  >();
});

test("例外を捕まえる処理", () => {
  const body = declaration(source, "isValidUrl").body;
  expect(nodes(body, "TryStatement").some((node) => node.handler !== null)).toBe(true);
});
