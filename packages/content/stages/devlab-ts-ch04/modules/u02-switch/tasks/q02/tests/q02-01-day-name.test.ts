// このファイルは書き換えないでください
import source from "../src/q02-01-day-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { dayName } from "../src/q02-01-day-name";
test("問1 dayName", () => {
  expect(dayName(0)).toBe("日");
  expect(dayName(1)).toBe("月");
  expect(dayName(6)).toBe("土");
  expect(dayName(7)).toBe("?");
  expectTypeOf(dayName).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(dayName).returns.toEqualTypeOf<string>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["dayName"]) {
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
