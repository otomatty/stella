// このファイルは書き換えないでください
import source from "../src/q01-02-max-of2.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { maxOf2 } from "../src/q01-02-max-of2";
test("問2 maxOf2", () => {
  expect(maxOf2(3, 8)).toBe(8);
  expect(maxOf2(9, 2)).toBe(9);
  expectTypeOf(maxOf2).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(maxOf2).returns.toEqualTypeOf<number>();
});

test("同じ値と負の数", () => {
  expect(maxOf2(-5, -5)).toBe(-5);
  expect(maxOf2(-10, -3)).toBe(-3);
  expect(maxOf2(0, -2)).toBe(0);
});

test("条件を自分で比較する", () => {
  const body = declaration(source, "maxOf2").body;
  expect(
    nodes(body, "IfStatement").length + nodes(body, "ConditionalExpression").length,
  ).toBeGreaterThan(0);
  expect(
    nodes(body, "MemberExpression").some((m) =>
      nodes(m.property, "Identifier").some((i) => i.name === "max"),
    ),
  ).toBe(false);
});
