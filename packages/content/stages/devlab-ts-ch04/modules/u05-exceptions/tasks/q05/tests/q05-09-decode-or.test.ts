// このファイルは書き換えないでください
import source from "../src/q05-09-decode-or.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { decodeOr, decodePath } from "../src/q05-09-decode-or";
test("問9 decodeOr", () => {
  expect(decodeOr("%E3%81%82", "?")).toBe("あ");
  expect(decodeOr("%", "?")).toBe("?");
  expectTypeOf(decodeOr).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(decodeOr).returns.toEqualTypeOf<string>();
});

test("decodePath の確認", () => {
  expect(decodePath(["a", "", "%", "b%20c"])).toBe("a/?/b c");
  expect(decodePath([])).toBe("");
  expectTypeOf(decodePath).toEqualTypeOf<(parts: readonly string[]) => string>();
});

test("例外が起きる処理を try で囲む", () => {
  const body = declaration(source, "decodeOr").body;
  expect(
    nodes(body, "TryStatement").some(
      (t) =>
        t.handler !== null &&
        nodes(t.block, "CallExpression").some((c) =>
          nodes(c.callee, "Identifier").some((i) => i.name === "decodeURIComponent"),
        ),
    ),
  ).toBe(true);
});
