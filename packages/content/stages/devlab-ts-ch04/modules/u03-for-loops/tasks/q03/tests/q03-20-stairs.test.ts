// このファイルは書き換えないでください
import source from "../src/q03-20-stairs.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { stairs, progressBars } from "../src/q03-20-stairs";
test("問20 stairs", () => {
  expect(stairs(3)).toEqual(["*", "**", "***"]);
  expect(stairs(0)).toEqual([]);
  expectTypeOf(stairs).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(stairs).returns.toEqualTypeOf<string[]>();
});

test("progressBars の確認", () => {
  expect(progressBars([["high", "low"], [], ["middle"]])).toStrictEqual(["****", "", "**"]);
  expect(progressBars([["high", "high", "high", "high"], ["low"]])).toStrictEqual([
    "**********",
    "*",
  ]);
  expect(progressBars([])).toStrictEqual([]);
  expectTypeOf(progressBars).toEqualTypeOf<
    (groups: readonly (readonly ("high" | "middle" | "low")[])[]) => string[]
  >();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["stairs"]) {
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
