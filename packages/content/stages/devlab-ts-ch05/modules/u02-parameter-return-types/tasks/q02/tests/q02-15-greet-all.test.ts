// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { greetAll, appendGreetings } from "../src/q02-15-greet-all";
test("問15 greetAll", () => {
  expect(greetAll(["山田", "佐藤"])).toEqual(["山田さん、こんにちは", "佐藤さん、こんにちは"]);
  expectTypeOf(greetAll).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(greetAll).returns.toEqualTypeOf<string[]>();
});

test("境界と組み合わせ", () => {
  expect(greetAll(Object.freeze(["A", "A"]))).toStrictEqual([
    "Aさん、こんにちは",
    "Aさん、こんにちは",
  ]);
  expect(greetAll([])).toStrictEqual([]);
});

test("appendGreetings の確認", () => {
  expectTypeOf(appendGreetings).toEqualTypeOf<
    (names: readonly string[], lines: string[]) => void
  >();
  const lines = ["開始"];
  appendGreetings(Object.freeze([" A ", "  ", "A"]), lines);
  expect(lines).toEqual(["開始", "Aさん、こんにちは", "Aさん、こんにちは"]);
  appendGreetings([], lines);
  expect(lines).toHaveLength(3);
  const second: string[] = [];
  appendGreetings(["秋"], second);
  expect(second).toEqual(["秋さん、こんにちは"]);
});
