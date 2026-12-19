// このファイルは書き換えないでください
import source from "../src/q03-04-index-of-max.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { indexOfMax } from "../src/q03-04-index-of-max";
test("問4 indexOfMax", () => {
  expect(indexOfMax([3, 9, 2])).toBe(1);
  expect(indexOfMax([5, 5])).toBe(0);
  expect(indexOfMax([])).toBe(-1);
  expectTypeOf(indexOfMax).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(indexOfMax).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(indexOfMax([-2, -1, -1])).toBe(1);
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["indexOfMax"]) {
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
