// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { topName, bestTeam } from "../src/q01-15-top-name";
test("問15 topName", () => {
  expect(
    topName(
      new Map([
        ["山田", 80],
        ["佐藤", 95],
        ["鈴木", 95],
      ]),
    ),
  ).toBe("佐藤");
  expect(topName(new Map())).toBeUndefined();
  expectTypeOf(topName).parameters.toEqualTypeOf<[Map<string, number>]>();
  expectTypeOf(topName).returns.toEqualTypeOf<string | undefined>();
});

test("bestTeam の確認", () => {
  expect(
    bestTeam([
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
    ]),
  ).toStrictEqual(["a", "c"]);
  expect(
    bestTeam([
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
      new Map<string, number>([
        ["a", 3],
        ["b", -2],
        ["x", 0],
      ]),
    ]),
  ).toStrictEqual(["a"]);
  expect(
    bestTeam([
      new Map([
        ["", -1],
        ["a", -2],
      ]),
    ]),
  ).toStrictEqual([""]);
  expect(bestTeam([])).toStrictEqual([]);
  expectTypeOf(bestTeam).toEqualTypeOf<
    (rounds: readonly ReadonlyMap<string, number>[]) => string[]
  >();
});
