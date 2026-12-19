// このファイルは書き換えないでください
import source from "../src/q04-05-remainder.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { remainder } from "../src/q04-05-remainder";
test("問5 remainder", () => {
  expect(remainder(10, 3)).toBe(1);
  expect(remainder(9, 3)).toBe(0);
  expectTypeOf(remainder).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(remainder).returns.toEqualTypeOf<number>();
});

test("負の数では割られる数の符号が残る", () => {
  expect(remainder(-8, 3)).toBe(-2);
  expect(remainder(8, -3)).toBe(2);
});

test("指定した演算子を使う", () => {
  expect(
    nodes(declaration(source, "remainder").body, "BinaryExpression").some(
      (e) => e.operator === "%",
    ),
  ).toBe(true);
});
