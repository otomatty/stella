// このファイルは書き換えないでください
import source from "../src/q07-04-can-cross.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { canCross, type Signal } from "../src/q07-04-can-cross";
test("問4 canCross", () => {
  expect(canCross("green")).toBe(true);
  expect(canCross("yellow")).toBe(false);
  expect(canCross("red")).toBe(false);
  expectTypeOf(canCross).parameters.toEqualTypeOf<[Signal]>();
  expectTypeOf(canCross).returns.toEqualTypeOf<boolean>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["canCross"]) {
    const fn = declaration(source, name);
    const choices = nodes(fn.body, "SwitchStatement");
    const exhaustive = choices.some((s) => {
      const targets = nodes(s.discriminant, "Identifier").map((i) => i.name);
      return nodes(s.cases, "SwitchCase").some(
        (c) =>
          c.test === null &&
          nodes(c.consequent, "CallExpression").some((call) => {
            const args: readonly unknown[] = Array.isArray(call.arguments) ? call.arguments : [];
            const arg = args[0];
            return (
              nodes(call.callee, "Identifier").some(
                (callee) => callee === call.callee && callee.name === "assertNever",
              ) &&
              args.length === 1 &&
              nodes(arg, "Identifier").some((id) => id === arg && targets.includes(id.name))
            );
          }),
      );
    });
    expect(exhaustive, name).toBe(true);
  }
});
