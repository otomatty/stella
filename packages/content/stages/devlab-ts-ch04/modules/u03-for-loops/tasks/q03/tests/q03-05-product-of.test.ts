// このファイルは書き換えないでください
import source from "../src/q03-05-product-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { productOf } from "../src/q03-05-product-of";
test("問5 productOf", () => {
  expect(productOf([2, 3, 4])).toBe(24);
  expect(productOf([])).toBe(1);
  expectTypeOf(productOf).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(productOf).returns.toEqualTypeOf<number>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["productOf"]) {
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
