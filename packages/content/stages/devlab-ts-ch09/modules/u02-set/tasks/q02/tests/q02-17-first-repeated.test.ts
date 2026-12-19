// このファイルは書き換えないでください
import source from "../src/q02-17-first-repeated.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstRepeated, repeatInfo } from "../src/q02-17-first-repeated";
test("問17 firstRepeated", () => {
  expect(firstRepeated(["a", "b", "c", "b", "a"])).toBe("b");
  expect(firstRepeated(["a", "b"])).toBeUndefined();
  expectTypeOf(firstRepeated).parameters.toEqualTypeOf<[string[]]>();
  expectTypeOf(firstRepeated).returns.toEqualTypeOf<string | undefined>();
});

test("repeatInfo の確認", () => {
  expect(repeatInfo(["a", "b", "b", "a", "b"])).toStrictEqual({
    value: "b",
    first: 1,
    second: 2,
    count: 3,
  });
  expect(repeatInfo(["", "", "x"])).toStrictEqual({ value: "", first: 0, second: 1, count: 2 });
  expect(repeatInfo(["x", "y"])).toBeUndefined();
  expectTypeOf(repeatInfo).toEqualTypeOf<
    (items: string[]) => { value: string; first: number; second: number; count: number } | undefined
  >();
});

test("Set を使った重複・所属の確認", () => {
  expect(
    nodes(declaration(source, "firstRepeated").body, "NewExpression").some((x) =>
      nodes(x.callee, "Identifier").some((i) => i.name === "Set"),
    ),
  ).toBe(true);
});
