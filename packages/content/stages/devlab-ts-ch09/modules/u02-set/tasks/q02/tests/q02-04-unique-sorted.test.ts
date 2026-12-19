// このファイルは書き換えないでください
import source from "../src/q02-04-unique-sorted.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { uniqueSorted } from "../src/q02-04-unique-sorted";
test("問4 uniqueSorted", () => {
  const items = [3, 1, 10, 3, 2];
  expect(uniqueSorted(items)).toEqual([1, 2, 3, 10]);
  expect(items).toEqual([3, 1, 10, 3, 2]);
  expectTypeOf(uniqueSorted).parameters.toEqualTypeOf<[number[]]>();
  expectTypeOf(uniqueSorted).returns.toEqualTypeOf<number[]>();
});

test("境界と組み合わせ", () => {
  expect(uniqueSorted([10, -1, 2, -1, 2])).toStrictEqual([-1, 2, 10]);
  expect(uniqueSorted([])).toStrictEqual([]);
});

test("Set を使った重複・所属の確認", () => {
  expect(
    nodes(declaration(source, "uniqueSorted").body, "NewExpression").some((x) =>
      nodes(x.callee, "Identifier").some((i) => i.name === "Set"),
    ),
  ).toBe(true);
});
