// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { splitName, nameParts } from "../src/q06-12-split-name";
test("問12 splitName", () => {
  expect(splitName("山田 太郎")).toEqual(["山田", "太郎"]);
  expect(splitName("山田")).toEqual(["山田", ""]);
  expectTypeOf(splitName).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(splitName).returns.toEqualTypeOf<[string, string]>();
});

test("名がない場合と空文字列", () => {
  expect(splitName("高橋")).toStrictEqual(["高橋", ""]);
  expect(splitName("")).toStrictEqual(["", ""]);
});

test("nameParts の確認", () => {
  expect(nameParts(" 森 海 ")).toStrictEqual(["海", "森", true]);
  expect(nameParts("小林")).toStrictEqual(["", "小林", false]);
  expect(nameParts("   ")).toStrictEqual(["", "", false]);
  expectTypeOf(nameParts).toEqualTypeOf<(fullName: string) => [string, string, boolean]>();
});
