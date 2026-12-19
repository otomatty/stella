// このファイルは書き換えないでください
import source from "../src/q02-17-signal-action.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { signalAction, firstStop } from "../src/q02-17-signal-action";
test("問17 signalAction", () => {
  expect(signalAction("red")).toBe("止まれ");
  expect(signalAction("yellow")).toBe("注意");
  expect(signalAction("green")).toBe("進め");
  expectTypeOf(signalAction).parameters.toEqualTypeOf<["red" | "yellow" | "green"]>();
  expectTypeOf(signalAction).returns.toEqualTypeOf<"止まれ" | "注意" | "進め">();
});

test("firstStop の確認", () => {
  expect(firstStop(["green", "yellow", "red"], true)).toBe(1);
  expect(firstStop(["yellow", "red"], false)).toBe(1);
  expect(firstStop(["red"], false)).toBe(0);
  expect(firstStop(["yellow"], false)).toBe(null);
  expect(firstStop([], true)).toBe(null);
  expectTypeOf(firstStop).toEqualTypeOf<
    (lights: readonly ("red" | "yellow" | "green")[], careful: boolean) => number | null
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["signalAction"]) {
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
