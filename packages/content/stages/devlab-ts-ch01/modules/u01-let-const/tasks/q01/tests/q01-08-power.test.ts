// このファイルは書き換えないでください
import source from "../src/q01-08-power.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { power } from "../src/q01-08-power";
test("問8 power", () => {
  expect(power(2, 10)).toBe(1024);
  expect(power(5, 0)).toBe(1);
  expect(power(3, 3)).toBe(27);
});

test("負の底と指数0", () => {
  expect(power(-2, 3)).toBe(-8);
  expect(power(-2, 4)).toBe(16);
  expect(power(0, 0)).toBe(1);
});

test("指定された変数と処理を power で使う", () => {
  const body = declaration(source, "power").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(nodes(body, "ForStatement").length).toBeGreaterThan(0);
  expect(nodes(body, "BinaryExpression").some((b) => b.operator === "**")).toBe(false);
  expect(
    nodes(body, "MemberExpression").some((m) =>
      nodes(m.property, "Identifier").some((id) => id.name === "pow"),
    ),
  ).toBe(false);
});
