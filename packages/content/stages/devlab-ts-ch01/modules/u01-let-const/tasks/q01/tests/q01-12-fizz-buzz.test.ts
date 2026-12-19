// このファイルは書き換えないでください
import source from "../src/q01-12-fizz-buzz.ts?raw";
import { declaration, nodes } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { fizzBuzz, fizzCount } from "../src/q01-12-fizz-buzz";
test("問12 fizzBuzz", () => {
  expect(fizzBuzz(15)).toBe("FizzBuzz");
  expect(fizzBuzz(9)).toBe("Fizz");
  expect(fizzBuzz(10)).toBe("Buzz");
  expect(fizzBuzz(7)).toBe("7");
});

test("0 と負の整数", () => {
  expect(fizzBuzz(0)).toBe("FizzBuzz");
  expect(fizzBuzz(-5)).toBe("Buzz");
  expect(fizzBuzz(-4)).toBe("-4");
});

test("fizzCount の確認", () => {
  expect(fizzCount(15)).toBe(4);
  expect(fizzCount(0)).toBe(0);
  expect(fizzCount(3)).toBe(1);
  expect(fizzCount(31)).toBe(8);
  expectTypeOf(fizzCount).toEqualTypeOf<(n: number) => number>();
});

test("指定された変数と処理を fizzBuzz で使う", () => {
  const body = declaration(source, "fizzBuzz").body;
  expect(nodes(body, "IfStatement").length).toBeGreaterThan(0);
  expect(
    nodes(body, "BinaryExpression").some((b) => b.operator === "%") ||
      nodes(body, "AssignmentExpression").some((a) => a.operator === "%="),
  ).toBe(true);
});
