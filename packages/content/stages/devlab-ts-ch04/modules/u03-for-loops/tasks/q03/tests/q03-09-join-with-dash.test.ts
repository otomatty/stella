// このファイルは書き換えないでください
import source from "../src/q03-09-join-with-dash.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { joinWithDash } from "../src/q03-09-join-with-dash";
test("問9 joinWithDash", () => {
  expect(joinWithDash(["a", "b", "c"])).toBe("a-b-c");
  expect(joinWithDash(["a"])).toBe("a");
  expect(joinWithDash([])).toBe("");
  expectTypeOf(joinWithDash).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(joinWithDash).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(joinWithDash(["", "b", ""])).toBe("-b-");
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["joinWithDash"]) {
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
