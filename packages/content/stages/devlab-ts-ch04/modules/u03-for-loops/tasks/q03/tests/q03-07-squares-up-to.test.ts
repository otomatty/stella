// このファイルは書き換えないでください
import source from "../src/q03-07-squares-up-to.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { squaresUpTo } from "../src/q03-07-squares-up-to";
test("問7 squaresUpTo", () => {
  expect(squaresUpTo(4)).toEqual([1, 4, 9, 16]);
  expect(squaresUpTo(0)).toEqual([]);
  expectTypeOf(squaresUpTo).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(squaresUpTo).returns.toEqualTypeOf<number[]>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["squaresUpTo"]) {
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
