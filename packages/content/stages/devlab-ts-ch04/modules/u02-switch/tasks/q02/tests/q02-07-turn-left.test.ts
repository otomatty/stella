// このファイルは書き換えないでください
import source from "../src/q02-07-turn-left.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { turnLeft, turn } from "../src/q02-07-turn-left";
test("問7 turnLeft", () => {
  expect(turnLeft("N")).toBe("W");
  expect(turnLeft("W")).toBe("S");
  expect(turnLeft("S")).toBe("E");
  expect(turnLeft("E")).toBe("N");
  expectTypeOf(turnLeft).parameters.toEqualTypeOf<["N" | "E" | "S" | "W"]>();
  expectTypeOf(turnLeft).returns.toEqualTypeOf<"N" | "E" | "S" | "W">();
});

test("turn の確認", () => {
  expect(turn("W", 2)).toBe("E");
  expect(turn("S", 5)).toBe("E");
  expect(turn("N", 0)).toBe("N");
  expectTypeOf(turn).toEqualTypeOf<
    (direction: "N" | "E" | "S" | "W", times: number) => "N" | "E" | "S" | "W"
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["turnLeft"]) {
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
