// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { upperAll, teamLabels } from "../src/q04-15-upper-all";
test("問15 upperAll", () => {
  expect(upperAll(["a", "Bc"])).toEqual(["A", "BC"]);
  expectTypeOf(upperAll).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(upperAll).returns.toEqualTypeOf<string[]>();
});

test("teamLabels の確認", () => {
  expect(
    teamLabels([
      { name: "Ada" },
      { name: "U", alias: " b " },
      { name: "A", alias: "" },
      { name: " ada " },
    ]),
  ).toStrictEqual(["ADA", "B", "ADA"]);
  expect(teamLabels([])).toStrictEqual([]);
  expect(teamLabels([{ name: " A ", alias: "  " }])).toStrictEqual([]);
  expectTypeOf(teamLabels).toEqualTypeOf<
    (users: readonly { name: string; alias?: string }[]) => string[]
  >();
});
