// このファイルは書き換えないでください
import source from "../src/q01-18-gcd.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { gcd, ratio } from "../src/q01-18-gcd";
test("問18 gcd", () => {
  expect(gcd(12, 18)).toBe(6);
  expect(gcd(7, 5)).toBe(1);
  expect(gcd(100, 25)).toBe(25);
});

test("境界と組み合わせ", () => {
  expect(gcd(21, 21)).toBe(21);
  expect(gcd(48, 18)).toBe(6);
  expect(gcd(18, 48)).toBe(6);
});

test("ratio の確認", () => {
  expect(ratio(12, 18)).toBe("2:3");
  expect(ratio(20, 5)).toBe("4:1");
  expect(ratio(7, 7)).toBe("1:1");
  expect(ratio(5, 7)).toBe("5:7");
  expectTypeOf(ratio).toEqualTypeOf<(a: number, b: number) => string>();
});

test("指定された変数と処理を gcd で使う", () => {
  const body = declaration(source, "gcd").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(2);
  expect(
    nodes(body, "BinaryExpression").some((b) => b.operator === "%") ||
      nodes(body, "AssignmentExpression").some((a) => a.operator === "%="),
  ).toBe(true);
});
