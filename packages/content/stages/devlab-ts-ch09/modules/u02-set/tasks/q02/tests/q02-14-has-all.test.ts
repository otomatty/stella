// このファイルは書き換えないでください
import source from "../src/q02-14-has-all.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { hasAll, unmet } from "../src/q02-14-has-all";
test("問14 hasAll", () => {
  const permissions = new Set(["read", "write"]);
  expect(hasAll(permissions, ["read", "write"])).toBe(true);
  expect(hasAll(permissions, ["read", "delete"])).toBe(false);
  expect(hasAll(permissions, [])).toBe(true);
  expectTypeOf(hasAll).parameters.toEqualTypeOf<[Set<string>, string[]]>();
  expectTypeOf(hasAll).returns.toEqualTypeOf<boolean>();
});

test("unmet の確認", () => {
  expectTypeOf(unmet).toEqualTypeOf<
    (groups: ReadonlyMap<string, string[]>, selected: Set<string>) => Map<string, string[]>
  >();
  const groups = new Map([
    ["a", ["m", "n", "m", "o"]],
    ["b", ["n"]],
    ["c", []],
  ]);
  expect([...unmet(groups, new Set(["n"]))]).toStrictEqual([["a", ["m", "o"]]]);
  expect(unmet(new Map(), new Set()).size).toBe(0);
  expect(hasAll(new Set(), [])).toBe(true);
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "hasAll", "has")).toBe(true);
});
