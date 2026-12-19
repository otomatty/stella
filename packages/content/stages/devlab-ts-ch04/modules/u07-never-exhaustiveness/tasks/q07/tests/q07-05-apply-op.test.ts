// このファイルは書き換えないでください
import source from "../src/q07-05-apply-op.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { applyOp, type Op } from "../src/q07-05-apply-op";
test("問5 applyOp", () => {
  expect(applyOp("add", 3, 4)).toBe(7);
  expect(applyOp("sub", 3, 4)).toBe(-1);
  expect(applyOp("mul", 3, 4)).toBe(12);
  expectTypeOf(applyOp).parameters.toEqualTypeOf<[Op, number, number]>();
  expectTypeOf(applyOp).returns.toEqualTypeOf<number>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["applyOp"]) {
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
