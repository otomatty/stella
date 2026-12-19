// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { invert, reverseGroups } from "../src/q01-13-invert";
test("問13 invert", () => {
  const colors = new Map([
    ["red", "赤"],
    ["blue", "青"],
  ]);
  expect([...invert(colors).entries()]).toEqual([
    ["赤", "red"],
    ["青", "blue"],
  ]);
  expectTypeOf(invert).parameters.toEqualTypeOf<[Map<string, string>]>();
  expectTypeOf(invert).returns.toEqualTypeOf<Map<string, string>>();
});

test("reverseGroups の確認", () => {
  expectTypeOf(reverseGroups).toEqualTypeOf<
    (data: ReadonlyMap<string, string>) => Map<string, string[]>
  >();
  const input = new Map([
    ["A", "p"],
    ["B", "q"],
    ["C", "p"],
  ]);
  expect([...invert(input)]).toStrictEqual([
    ["p", "C"],
    ["q", "B"],
  ]);
  expect([...reverseGroups(input)]).toStrictEqual([
    ["p", ["A", "C"]],
    ["q", ["B"]],
  ]);
  expect(reverseGroups(new Map()).size).toBe(0);
  expect(input.size).toBe(3);
});
