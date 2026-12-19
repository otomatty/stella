// このファイルは書き換えないでください
import source from "../src/q05-05-is-valid-json.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isValidJson } from "../src/q05-05-is-valid-json";
test("問5 isValidJson", () => {
  expect(isValidJson('{"a":1}')).toBe(true);
  expect(isValidJson("[1, 2]")).toBe(true);
  expect(isValidJson("{a:1}")).toBe(false);
  expectTypeOf(isValidJson).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isValidJson).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isValidJson("null")).toBe(true);
  expect(isValidJson("false")).toBe(true);
  expect(isValidJson("")).toBe(false);
});

test("例外を捕まえる処理", () => {
  const body = declaration(source, "isValidJson").body;
  expect(nodes(body, "TryStatement").some((node) => node.handler !== null)).toBe(true);
});
