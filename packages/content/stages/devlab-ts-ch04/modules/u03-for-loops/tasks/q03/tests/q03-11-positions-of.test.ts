// このファイルは書き換えないでください
import source from "../src/q03-11-positions-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { positionsOf } from "../src/q03-11-positions-of";
test("問11 positionsOf", () => {
  expect(positionsOf("banana", "a")).toEqual([1, 3, 5]);
  expect(positionsOf("banana", "z")).toEqual([]);
  expectTypeOf(positionsOf).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(positionsOf).returns.toEqualTypeOf<number[]>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["positionsOf"]) {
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
