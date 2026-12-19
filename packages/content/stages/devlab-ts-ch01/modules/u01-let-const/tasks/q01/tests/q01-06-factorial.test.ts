// このファイルは書き換えないでください
import source from "../src/q01-06-factorial.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { factorial } from "../src/q01-06-factorial";
test("問6 factorial", () => {
  expect(factorial(5)).toBe(120);
  expect(factorial(1)).toBe(1);
  expect(factorial(0)).toBe(1);
});

test("同じ値の繰り返しではなく1から順に掛ける", () => {
  expect(factorial(2)).toBe(2);
  expect(factorial(7)).toBe(5040);
});

test("指定された変数と処理を factorial で使う", () => {
  const body = declaration(source, "factorial").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(
    ["ForStatement", "ForOfStatement", "WhileStatement", "DoWhileStatement"].some(
      (kind) => nodes(body, kind).length > 0,
    ),
  ).toBe(true);
});
