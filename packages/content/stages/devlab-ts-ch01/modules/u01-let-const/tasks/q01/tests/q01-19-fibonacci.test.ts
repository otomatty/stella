// このファイルは書き換えないでください
import source from "../src/q01-19-fibonacci.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { fibonacci, evenFibSum } from "../src/q01-19-fibonacci";
test("問19 fibonacci", () => {
  expect(fibonacci(10)).toBe(55);
  expect(fibonacci(0)).toBe(0);
  expect(fibonacci(1)).toBe(1);
  expect(fibonacci(2)).toBe(1);
});

test("境界と組み合わせ", () => {
  expect(fibonacci(12)).toBe(144);
  expect(fibonacci(3)).toBe(2);
});

test("evenFibSum の確認", () => {
  expect(evenFibSum(6)).toBe(10);
  expect(evenFibSum(0)).toBe(0);
  expect(evenFibSum(2)).toBe(0);
  expect(evenFibSum(3)).toBe(2);
  expect(evenFibSum(9)).toBe(44);
  expectTypeOf(evenFibSum).toEqualTypeOf<(n: number) => number>();
});

test("指定された変数と処理を fibonacci で使う", () => {
  const body = declaration(source, "fibonacci").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(2);
  expect(
    ["ForStatement", "ForOfStatement", "WhileStatement", "DoWhileStatement"].some(
      (kind) => nodes(body, kind).length > 0,
    ),
  ).toBe(true);
});
