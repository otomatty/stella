// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toggle, toggleMany } from "../src/q02-08-toggle";
test("問8 toggle", () => {
  const set = new Set(["a"]);
  expect(toggle(set, "a").size).toBe(0);
  expect([...toggle(set, "b")]).toEqual(["a", "b"]);
  expect(set.size).toBe(1);
  expectTypeOf(toggle).parameters.toEqualTypeOf<[Set<string>, string]>();
  expectTypeOf(toggle).returns.toEqualTypeOf<Set<string>>();
});

test("toggleMany の確認", () => {
  expectTypeOf(toggleMany).toEqualTypeOf<
    (start: Set<string>, values: readonly string[]) => Set<string>
  >();
  const start = new Set(["a", "b"]);
  expect([...toggleMany(start, ["a", "c", "a"])]).toStrictEqual(["b", "c", "a"]);
  expect(toggleMany(start, [])).not.toBe(start);
  expect([...start]).toStrictEqual(["a", "b"]);
});
