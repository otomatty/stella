// このファイルは書き換えないでください
import source from "../src/q01-13-compound.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { compound } from "../src/q01-13-compound";
test("問13 compound", () => {
  expect(compound(10000, 10, 2)).toBe(12100);
  expect(compound(10000, 5, 3)).toBe(11576);
  expect(compound(10000, 5, 0)).toBe(10000);
});

test("毎年の端数を次の年に引き継ぐ", () => {
  expect(compound(1, 40, 2)).toBe(2);
  expect(compound(14, 10, 2)).toBe(17);
  expect(compound(0, 5, 5)).toBe(0);
});

test("指定された変数と処理を compound で使う", () => {
  const body = declaration(source, "compound").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(
    ["ForStatement", "ForOfStatement", "WhileStatement", "DoWhileStatement"].some(
      (kind) => nodes(body, kind).length > 0,
    ),
  ).toBe(true);
});
