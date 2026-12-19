// このファイルは書き換えないでください
import source from "../src/q02-03-has-duplicates.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { hasDuplicates } from "../src/q02-03-has-duplicates";
test("問3 hasDuplicates", () => {
  expect(hasDuplicates([1, 2, 1])).toBe(true);
  expect(hasDuplicates([1, 2, 3])).toBe(false);
  expectTypeOf(hasDuplicates).parameters.toEqualTypeOf<[number[]]>();
  expectTypeOf(hasDuplicates).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(hasDuplicates([NaN, 0, NaN])).toBe(true);
  expect(hasDuplicates([])).toBe(false);
});

test("Set を使った重複・所属の確認", () => {
  expect(
    nodes(declaration(source, "hasDuplicates").body, "NewExpression").some((x) =>
      nodes(x.callee, "Identifier").some((i) => i.name === "Set"),
    ),
  ).toBe(true);
});
