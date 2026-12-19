// このファイルは書き換えないでください
import source from "../src/q07-06-op-symbol.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { opSymbol, type Op, formula } from "../src/q07-06-op-symbol";
test("問6 opSymbol", () => {
  expect(opSymbol("add")).toBe("+");
  expect(opSymbol("sub")).toBe("-");
  expect(opSymbol("mul")).toBe("×");
  expectTypeOf(opSymbol).parameters.toEqualTypeOf<[Op]>();
  expectTypeOf(opSymbol).returns.toEqualTypeOf<"+" | "-" | "×">();
});

test("formula の確認", () => {
  expect(formula(1, "add", 2)).toBe("1 + 2 = 3");
  expect(formula(1, "sub", 3)).toBe("1 - 3 = -2");
  expect(formula(2, "mul", 3)).toBe("2 × 3 = 6");
  expectTypeOf(formula).toEqualTypeOf<(a: number, op: Op, b: number) => string>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["opSymbol"]) {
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
