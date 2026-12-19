// このファイルは書き換えないでください
import source from "../src/q04-06-reverse-number.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { reverseNumber } from "../src/q04-06-reverse-number";
test("問6 reverseNumber", () => {
  expect(reverseNumber(123)).toBe(321);
  expect(reverseNumber(1230)).toBe(321);
  expect(reverseNumber(0)).toBe(0);
  expectTypeOf(reverseNumber).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(reverseNumber).returns.toEqualTypeOf<number>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "reverseNumber").body, "WhileStatement").length,
    "reverseNumber",
  ).toBeGreaterThan(0);
});
