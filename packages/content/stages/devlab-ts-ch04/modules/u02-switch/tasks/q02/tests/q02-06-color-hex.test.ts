// このファイルは書き換えないでください
import source from "../src/q02-06-color-hex.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { colorHex, colorBadge } from "../src/q02-06-color-hex";
test("問6 colorHex", () => {
  expect(colorHex("red")).toBe("#ff0000");
  expect(colorHex("green")).toBe("#00ff00");
  expect(colorHex("blue")).toBe("#0000ff");
  expectTypeOf(colorHex).parameters.toEqualTypeOf<["red" | "green" | "blue"]>();
  expectTypeOf(colorHex).returns.toEqualTypeOf<string>();
});

test("colorBadge の確認", () => {
  expect(colorBadge("red", true)).toBe("✓#FF0000");
  expect(colorBadge("blue", false)).toBe("#0000FF");
  expect(colorBadge("green", true)).toBe("✓#00FF00");
  expectTypeOf(colorBadge).toEqualTypeOf<
    (color: "red" | "green" | "blue", selected: boolean) => string
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["colorHex"]) {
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
