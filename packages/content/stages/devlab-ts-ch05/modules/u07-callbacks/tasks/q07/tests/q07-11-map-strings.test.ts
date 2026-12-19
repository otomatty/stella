// このファイルは書き換えないでください
import source from "../src/q07-11-map-strings.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mapStrings, formatWords } from "../src/q07-11-map-strings";
test("問11 mapStrings", () => {
  expect(mapStrings(["a", "b"], (s) => s.toUpperCase())).toEqual(["A", "B"]);
  expectTypeOf(mapStrings).parameters.toEqualTypeOf<[readonly string[], (s: string) => string]>();
  expectTypeOf(mapStrings).returns.toEqualTypeOf<string[]>();
});

test("formatWords の確認", () => {
  expect(formatWords([" a ", " ", "b"], (s) => s.trim(), "/")).toBe("a/b");
  expect(formatWords(["", "a"], (s) => `(${s})`, "")).toBe("()(a)");
  expectTypeOf(formatWords).toEqualTypeOf<
    (words: readonly string[], fn: (word: string) => string, separator: string) => string
  >();
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "mapStrings");
  const params = fn.params.flatMap((p) => (p.type === "Identifier" ? [p.name] : []));
  const loops = [...nodes(fn.body, "ForStatement"), ...nodes(fn.body, "ForOfStatement")];
  expect(
    loops.some((loop) =>
      nodes(loop.body, "CallExpression").some((call) =>
        nodes(call.callee, "Identifier").some(
          (id) => id === call.callee && params.some((name) => name === id.name),
        ),
      ),
    ),
  ).toBe(true);
  const methods = nodes(fn.body, "MemberExpression")
    .flatMap((m) => nodes(m.property, "Identifier"))
    .map((i) => String(i.name));
  expect(
    methods.filter((key) =>
      ["map", "filter", "find", "some", "every", "reduce", "forEach"].includes(key),
    ),
  ).toEqual([]);
});
