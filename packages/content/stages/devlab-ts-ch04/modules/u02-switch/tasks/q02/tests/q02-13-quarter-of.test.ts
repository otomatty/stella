// このファイルは書き換えないでください
import source from "../src/q02-13-quarter-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { quarterOf, fiscalQuarter } from "../src/q02-13-quarter-of";
test("問13 quarterOf", () => {
  expect(quarterOf(1)).toBe(1);
  expect(quarterOf(5)).toBe(2);
  expect(quarterOf(9)).toBe(3);
  expect(quarterOf(12)).toBe(4);
  expect(() => quarterOf(0)).toThrow(Error);
  expectTypeOf(quarterOf).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(quarterOf).returns.toEqualTypeOf<1 | 2 | 3 | 4>();
});

test("fiscalQuarter の確認", () => {
  expect(fiscalQuarter(4)).toBe(1);
  expect(fiscalQuarter(3)).toBe(4);
  expect(fiscalQuarter(7)).toBe(2);
  expect(fiscalQuarter(12)).toBe(3);
  expect(() => fiscalQuarter(0)).toThrow(Error);
  expect(() => fiscalQuarter(13)).toThrow(Error);
  expectTypeOf(fiscalQuarter).toEqualTypeOf<(month: number) => 1 | 2 | 3 | 4>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["quarterOf"]) {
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
