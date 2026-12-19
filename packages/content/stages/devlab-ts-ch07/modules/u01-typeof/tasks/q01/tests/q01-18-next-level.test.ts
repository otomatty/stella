// このファイルは書き換えないでください
import source from "../src/q01-18-next-level.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { nextLevel, levelHistory, LEVELS } from "../src/q01-18-next-level";
test("問18 nextLevel", () => {
  expect(nextLevel(1)).toBe(2);
  expect(nextLevel(3)).toBe(3);
  expectTypeOf(nextLevel).parameters.toEqualTypeOf<[1 | 2 | 3]>();
  expectTypeOf(nextLevel).returns.toEqualTypeOf<1 | 2 | 3>();
});

test("levelHistory の確認", () => {
  expect(levelHistory(2, "up", "up", "reset", "stay")).toStrictEqual([3, 3, 2, 2]);
  expect(levelHistory(1, "stay", "up", "up", "reset")).toStrictEqual([1, 2, 3, 1]);
  expect(levelHistory(3)).toStrictEqual([]);
  expectTypeOf(levelHistory).toEqualTypeOf<
    (
      start: (typeof LEVELS)[number],
      ...steps: ("up" | "reset" | "stay")[]
    ) => (typeof LEVELS)[number][]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsnextLevel = typeOperators(source, "nextLevel");
  expect(tagsnextLevel, "nextLevel").toContain("typeof LEVELS");
});
