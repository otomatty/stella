// このファイルは書き換えないでください
import source from "../src/q02-20-same-members.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sameMembers, teamChanges } from "../src/q02-20-same-members";
test("問20 sameMembers", () => {
  expect(sameMembers(["a", "b", "a"], ["b", "a"])).toBe(true);
  expect(sameMembers(["a", "b"], ["a", "c"])).toBe(false);
  expect(sameMembers(["a"], ["a", "b"])).toBe(false);
  expectTypeOf(sameMembers).parameters.toEqualTypeOf<[string[], string[]]>();
  expectTypeOf(sameMembers).returns.toEqualTypeOf<boolean>();
});

test("teamChanges の確認", () => {
  expectTypeOf(teamChanges).toEqualTypeOf<
    (
      before: ReadonlyMap<string, string[]>,
      after: ReadonlyMap<string, string[]>,
    ) => Map<string, { added: string[]; removed: string[] }>
  >();
  const left = new Map([
    ["b", ["A", "A", "B"]],
    ["a", ["x", "y"]],
    ["old", ["z"]],
  ]);
  const right = new Map([
    ["new", ["a", "a"]],
    ["a", ["y", "x", "y"]],
    ["b", ["B", "C"]],
  ]);
  expect([...teamChanges(left, right)]).toStrictEqual([
    ["b", { added: ["C"], removed: ["A"] }],
    ["old", { added: [], removed: ["z"] }],
    ["new", { added: ["a"], removed: [] }],
  ]);
  expect(left.get("b")).toStrictEqual(["A", "A", "B"]);
  expect(teamChanges(new Map(), new Map([["e", []]])).size).toBe(0);
  expect(sameMembers(["a", "a"], ["a", "b"])).toBe(false);
  expect(sameMembers([], [])).toBe(true);
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "sameMembers", "has")).toBe(true);
});
