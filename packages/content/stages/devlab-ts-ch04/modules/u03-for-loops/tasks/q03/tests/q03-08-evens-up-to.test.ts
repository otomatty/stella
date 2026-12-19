// このファイルは書き換えないでください
import source from "../src/q03-08-evens-up-to.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { evensUpTo } from "../src/q03-08-evens-up-to";
test("問8 evensUpTo", () => {
  expect(evensUpTo(7)).toEqual([0, 2, 4, 6]);
  expect(evensUpTo(0)).toEqual([0]);
  expectTypeOf(evensUpTo).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(evensUpTo).returns.toEqualTypeOf<number[]>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["evensUpTo"]) {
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
