// このファイルは書き換えないでください
import source from "../src/q05-08-safe-repeat.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { safeRepeat, repeatLines } from "../src/q05-08-safe-repeat";
test("問8 safeRepeat", () => {
  expect(safeRepeat("ab", 2)).toBe("abab");
  expect(safeRepeat("ab", -1)).toBe("");
  expectTypeOf(safeRepeat).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(safeRepeat).returns.toEqualTypeOf<string>();
});

test("繰り返し回数が0や非有限の場合", () => {
  expect(safeRepeat("x", 0)).toBe("");
  expect(safeRepeat("x", Infinity)).toBe("");
  expect(safeRepeat("xy", 2)).toBe("xyxy");
});

test("repeatLines の確認", () => {
  expect(repeatLines("ab", [2, -1, 0, 1])).toStrictEqual(["abab", "空", "空", "ab"]);
  expect(repeatLines("", [3])).toStrictEqual(["空"]);
  expect(repeatLines("x", [])).toStrictEqual([]);
  expectTypeOf(repeatLines).toEqualTypeOf<(text: string, counts: readonly number[]) => string[]>();
});

test("例外が起きる処理を try で囲む", () => {
  const body = declaration(source, "safeRepeat").body;
  expect(
    nodes(body, "TryStatement").some(
      (t) =>
        t.handler !== null &&
        nodes(t.block, "CallExpression").some((c) =>
          nodes(c.callee, "Identifier").some((i) => i.name === "repeat"),
        ),
    ),
  ).toBe(true);
});
