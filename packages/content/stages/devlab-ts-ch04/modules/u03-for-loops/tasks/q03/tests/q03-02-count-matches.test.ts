// このファイルは書き換えないでください
import source from "../src/q03-02-count-matches.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countMatches } from "../src/q03-02-count-matches";
test("問2 countMatches", () => {
  expect(countMatches(["a", "b", "a"], "a")).toBe(2);
  expect(countMatches([], "a")).toBe(0);
  expectTypeOf(countMatches).parameters.toEqualTypeOf<[readonly string[], string]>();
  expectTypeOf(countMatches).returns.toEqualTypeOf<number>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["countMatches"]) {
    const body = declaration(source, name).body;
    expect(
      ["ForStatement", "ForOfStatement"].some((kind) => nodes(body, kind).length > 0),
      name,
    ).toBe(true);
    const shortcuts = nodes(body, "MemberExpression").some((x) =>
      nodes(x.property, "Identifier").some((p) =>
        ["map", "filter", "reduce", "forEach"].includes(String(p.name)),
      ),
    );
    expect(shortcuts, name).toBe(false);
  }
});
