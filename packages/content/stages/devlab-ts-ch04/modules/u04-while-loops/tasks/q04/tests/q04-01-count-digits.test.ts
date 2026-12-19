// このファイルは書き換えないでください
import source from "../src/q04-01-count-digits.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countDigits } from "../src/q04-01-count-digits";
test("問1 countDigits", () => {
  expect(countDigits(12345)).toBe(5);
  expect(countDigits(9)).toBe(1);
  expect(countDigits(10)).toBe(2);
  expectTypeOf(countDigits).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(countDigits).returns.toEqualTypeOf<number>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "countDigits").body, "WhileStatement").length,
    "countDigits",
  ).toBeGreaterThan(0);
});
