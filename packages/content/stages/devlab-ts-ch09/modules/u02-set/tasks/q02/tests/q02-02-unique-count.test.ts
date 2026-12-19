// このファイルは書き換えないでください
import source from "../src/q02-02-unique-count.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { uniqueCount } from "../src/q02-02-unique-count";
test("問2 uniqueCount", () => {
  expect(uniqueCount(["a", "b", "a"])).toBe(2);
  expect(uniqueCount([])).toBe(0);
  expectTypeOf(uniqueCount).parameters.toEqualTypeOf<[string[]]>();
  expectTypeOf(uniqueCount).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(uniqueCount(["", "1", "", "1"])).toBe(2);
});

test("Set を使った重複・所属の確認", () => {
  expect(
    nodes(declaration(source, "uniqueCount").body, "NewExpression").some((x) =>
      nodes(x.callee, "Identifier").some((i) => i.name === "Set"),
    ),
  ).toBe(true);
});
