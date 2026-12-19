// このファイルは書き換えないでください
import source from "../src/q03-12-digit-total.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { digitTotal, digitLeader } from "../src/q03-12-digit-total";
test("問12 digitTotal", () => {
  expect(digitTotal("a1b2c3")).toBe(6);
  expect(digitTotal("abc")).toBe(0);
  expectTypeOf(digitTotal).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(digitTotal).returns.toEqualTypeOf<number>();
});

test("digitLeader の確認", () => {
  expect(digitLeader(["a", "b45", "9c"])).toBe(1);
  expect(digitLeader(["A", "B"])).toBe(0);
  expect(digitLeader([])).toBeUndefined();
  expectTypeOf(digitLeader).toEqualTypeOf<(items: readonly string[]) => number | undefined>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["digitTotal"]) {
    const body = declaration(source, name).body;
    expect(
      ["ForStatement", "ForOfStatement"].some((kind) => nodes(body, kind).length > 0),
      name,
    ).toBe(true);
    const shortcuts = nodes(body, "MemberExpression").some((x) =>
      nodes(x.property, "Identifier").some((p) =>
        ["map", "filter", "reduce", "forEach"].includes(String(p.name)),
      ),
    );
    expect(shortcuts, name).toBe(false);
  }
});
