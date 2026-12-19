// このファイルは書き換えないでください
import source from "../src/q02-03-calc.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { calc } from "../src/q02-03-calc";
test("問3 calc", () => {
  expect(calc(6, "+", 3)).toBe(9);
  expect(calc(6, "-", 3)).toBe(3);
  expect(calc(6, "*", 3)).toBe(18);
  expect(calc(6, "/", 3)).toBe(2);
  expectTypeOf(calc).parameters.toEqualTypeOf<[number, "+" | "-" | "*" | "/", number]>();
  expectTypeOf(calc).returns.toEqualTypeOf<number>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["calc"]) {
    const fn = declaration(source, name);
    const params = nodes(fn.params, "Identifier").map((id) => id.name);
    const switches = nodes(fn.body, "SwitchStatement");
    expect(
      switches.some(
        (s) =>
          nodes(s.discriminant, "Identifier").some((id) => params.includes(id.name)) &&
          nodes(s.cases, "SwitchCase").filter((c) => c.test !== null).length >= 2,
      ),
      name,
    ).toBe(true);
  }
});
