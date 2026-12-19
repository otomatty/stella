// このファイルは書き換えないでください
import source from "../src/q04-11-parse-int-or-zero.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { parseIntOrZero, evenStock } from "../src/q04-11-parse-int-or-zero";
test("問11 parseIntOrZero", () => {
  expect(parseIntOrZero("42px")).toBe(42);
  expect(parseIntOrZero("abc")).toBe(0);
  expect(parseIntOrZero("-7")).toBe(-7);
  expectTypeOf(parseIntOrZero).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseIntOrZero).returns.toEqualTypeOf<number>();
});

test("10進数として読めるところまで読む", () => {
  expect(parseIntOrZero("0x20")).toBe(0);
  expect(parseIntOrZero("  +26.8")).toBe(26);
  expect(parseIntOrZero("")).toBe(0);
});

test("evenStock の確認", () => {
  expect(evenStock("7個")).toBe(6);
  expect(evenStock("-1")).toBe(0);
  expect(evenStock("110")).toBe(100);
  expect(evenStock("4")).toBe(4);
  expect(evenStock("?")).toBe(0);
  expectTypeOf(evenStock).toEqualTypeOf<(text: string) => number>();
});

test("指定したメソッドを使う", () => {
  const calls = nodes(declaration(source, "parseIntOrZero").body, "CallExpression");
  for (const method of ["parseInt", "isNaN"]) {
    expect(
      calls.some((c) => nodes(c.callee, "Identifier").some((i) => i.name === method)),
      method,
    ).toBe(true);
  }
});
