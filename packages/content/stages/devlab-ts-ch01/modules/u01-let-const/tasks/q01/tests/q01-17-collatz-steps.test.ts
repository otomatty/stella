// このファイルは書き換えないでください
import source from "../src/q01-17-collatz-steps.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { collatzSteps } from "../src/q01-17-collatz-steps";
test("問17 collatzSteps", () => {
  expect(collatzSteps(6)).toBe(8);
  expect(collatzSteps(1)).toBe(0);
  expect(collatzSteps(7)).toBe(16);
});

test("境界と組み合わせ", () => {
  expect(collatzSteps(16)).toBe(4);
});

test("指定された変数と処理を collatzSteps で使う", () => {
  const body = declaration(source, "collatzSteps").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(nodes(body, "WhileStatement").length).toBeGreaterThan(0);
});
