// このファイルは書き換えないでください
import source from "../src/q01-01-abs-value.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { absValue } from "../src/q01-01-abs-value";
test("問1 absValue", () => {
  expect(absValue(-5)).toBe(5);
  expect(absValue(3)).toBe(3);

  expectTypeOf(absValue).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(absValue).returns.toEqualTypeOf<number>();
});

test("0と小数の絶対値", () => {
  expect(absValue(0)).toBe(0);
  expect(absValue(-0.5)).toBe(0.5);
});

test("条件を自分で比較する", () => {
  const body = declaration(source, "absValue").body;
  expect(nodes(body, "IfStatement").length).toBeGreaterThan(0);
  expect(
    nodes(body, "MemberExpression").some((m) =>
      nodes(m.property, "Identifier").some((i) => i.name === "abs"),
    ),
  ).toBe(false);
});
