// このファイルは書き換えないでください
import source from "../src/q03-06-play-all.ts?raw";
import { contract, concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Instrument, Bell, Drum, playAll } from "../src/q03-06-play-all";

test("問6 playAll", () => {
  expect(playAll([new Bell(), new Drum()])).toEqual(["チリン", "ドン"]);
  const instrument: Instrument = new Drum();
  expect(instrument.play()).toBe("ドン");
  expectTypeOf(playAll).parameters.toEqualTypeOf<[readonly Instrument[]]>();
  expectTypeOf(playAll).returns.toEqualTypeOf<string[]>();
});

test("境界と組み合わせ", () => {
  expect(playAll([new Drum(), { play: () => "音" }, new Drum()])).toStrictEqual([
    "ドン",
    "音",
    "ドン",
  ]);
  expect(playAll([])).toStrictEqual([]);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Instrument")).toBe(true);
  expect(concrete(source, "Bell").interfaces).toContain("Instrument");
  expect(concrete(source, "Drum").interfaces).toContain("Instrument");
});
