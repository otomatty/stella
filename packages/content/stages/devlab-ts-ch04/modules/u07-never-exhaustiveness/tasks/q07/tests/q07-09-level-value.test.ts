// このファイルは書き換えないでください
import source from "../src/q07-09-level-value.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { levelValue, type LogLevel } from "../src/q07-09-level-value";
test("問9 levelValue", () => {
  expect(levelValue("debug")).toBe(0);
  expect(levelValue("info")).toBe(1);
  expect(levelValue("warn")).toBe(2);
  expect(levelValue("error")).toBe(3);
  expectTypeOf(levelValue).parameters.toEqualTypeOf<[LogLevel]>();
  expectTypeOf(levelValue).returns.toEqualTypeOf<number>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["levelValue"]) {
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
