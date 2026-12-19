// このファイルは書き換えないでください
import source from "../src/q01-09-count-char.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { countChar } from "../src/q01-09-count-char";
test("問9 countChar", () => {
  expect(countChar("banana", "a")).toBe(3);
  expect(countChar("banana", "z")).toBe(0);
  expect(countChar("", "a")).toBe(0);
});

test("同じ文字が連続するときも1文字ずつ数える", () => {
  expect(countChar("ああaあ", "あ")).toBe(3);
  expect(countChar("🌱🌱", "🌱")).toBe(2);
});

test("指定された変数と処理を countChar で使う", () => {
  const body = declaration(source, "countChar").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(nodes(body, "ForOfStatement").length).toBeGreaterThan(0);
  expect(
    nodes(body, "ForOfStatement").some((loop) =>
      nodes(loop.left, "VariableDeclaration").some((v) => v.kind === "const"),
    ),
  ).toBe(true);
});
