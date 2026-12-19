// このファイルは書き換えないでください
import source from "../src/q06-20-lat-lng-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { latLngText, locationLines } from "../src/q06-20-lat-lng-text";
test("問20 latLngText", () => {
  expect(latLngText([35.68, 139.76])).toBe("35.68, 139.76");
  expectTypeOf(latLngText).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(latLngText).returns.toEqualTypeOf<string>();
});

test("locationLines の確認", () => {
  expect(locationLines({}, [" 岬 ", 90, -180], ["海", 91, 1])).toStrictEqual(["岬: 90, -180"]);
  expect(
    locationLines({ prefix: "#", separator: "/" }, ["山", 0, 2], [" ", 1, 2], ["川", 0, 181]),
  ).toStrictEqual(["#山/0, 2"]);
  expect(locationLines({})).toStrictEqual([]);
  expect(locationLines({ separator: "" }, ["A", 0, 0])).toStrictEqual(["A0, 0"]);

  expectTypeOf(locationLines).toEqualTypeOf<
    (
      options: { prefix?: string; separator?: string },
      ...points: [string, number, number][]
    ) => string[]
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "latLngText").params.filter((p) => p.type === "ArrayPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
