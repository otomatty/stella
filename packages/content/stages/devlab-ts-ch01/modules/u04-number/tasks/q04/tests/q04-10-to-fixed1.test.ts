// このファイルは書き換えないでください
import source from "../src/q04-10-to-fixed1.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toFixed1, reading } from "../src/q04-10-to-fixed1";
test("問10 toFixed1", () => {
  expect(toFixed1(3.14159)).toBe("3.1");
  expect(toFixed1(2)).toBe("2.0");
  expectTypeOf(toFixed1).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(toFixed1).returns.toEqualTypeOf<string>();
});

test("小数第1位にそろえたときの桁上がり", () => {
  expect(toFixed1(1.99)).toBe("2.0");
  expect(toFixed1(-3.02)).toBe("-3.0");
});

test("reading の確認", () => {
  expect(reading(28.54, 0.2)).toBe("28.7度");
  expect(reading(99, 2)).toBe("100.0度");
  expect(reading(2, -8)).toBe("0.0度");
  expectTypeOf(reading).toEqualTypeOf<(n: number, offset: number) => string>();
});

test("指定したメソッドを使う", () => {
  const calls = nodes(declaration(source, "toFixed1").body, "CallExpression");
  for (const method of ["toFixed"]) {
    expect(
      calls.some((c) => nodes(c.callee, "Identifier").some((i) => i.name === method)),
      method,
    ).toBe(true);
  }
});
