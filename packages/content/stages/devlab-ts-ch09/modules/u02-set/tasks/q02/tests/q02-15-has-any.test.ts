// このファイルは書き換えないでください
import source from "../src/q02-15-has-any.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { hasAny, matchingGroups } from "../src/q02-15-has-any";
test("問15 hasAny", () => {
  const permissions = new Set(["read"]);
  expect(hasAny(permissions, ["write", "read"])).toBe(true);
  expect(hasAny(permissions, ["write"])).toBe(false);
  expectTypeOf(hasAny).parameters.toEqualTypeOf<[Set<string>, string[]]>();
  expectTypeOf(hasAny).returns.toEqualTypeOf<boolean>();
});

test("matchingGroups の確認", () => {
  expect(
    matchingGroups(
      new Map([
        ["1", ["x", "!"]],
        ["2", ["x"]],
        ["3", []],
      ]),
      new Set(["x"]),
      new Set(["!"]),
    ),
  ).toStrictEqual(["2"]);
  expect(matchingGroups(new Map(), new Set(), new Set())).toStrictEqual([]);
  expectTypeOf(matchingGroups).toEqualTypeOf<
    (groups: ReadonlyMap<string, string[]>, selected: Set<string>, denied: Set<string>) => string[]
  >();
  expect(hasAny(new Set(["x"]), [])).toBe(false);
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "hasAny", "has")).toBe(true);
});
