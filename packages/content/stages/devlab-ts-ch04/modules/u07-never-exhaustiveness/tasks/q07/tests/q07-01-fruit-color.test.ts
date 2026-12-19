// このファイルは書き換えないでください
import source from "../src/q07-01-fruit-color.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fruitColor, type Fruit } from "../src/q07-01-fruit-color";
test("問1 fruitColor", () => {
  expect(fruitColor("apple")).toBe("赤");
  expect(fruitColor("banana")).toBe("黄");
  expect(fruitColor("cherry")).toBe("赤");
  expectTypeOf(fruitColor).parameters.toEqualTypeOf<[Fruit]>();
  expectTypeOf(fruitColor).returns.toEqualTypeOf<string>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["fruitColor"]) {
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
