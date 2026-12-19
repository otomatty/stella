// このファイルは書き換えないでください
import source from "../src/q07-02-fruit-price.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fruitPrice, type Fruit } from "../src/q07-02-fruit-price";
test("問2 fruitPrice", () => {
  expect(fruitPrice("apple")).toBe(150);
  expect(fruitPrice("banana")).toBe(100);
  expect(fruitPrice("cherry")).toBe(500);
  expectTypeOf(fruitPrice).parameters.toEqualTypeOf<[Fruit]>();
  expectTypeOf(fruitPrice).returns.toEqualTypeOf<number>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["fruitPrice"]) {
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
