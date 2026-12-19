// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseVersion, releaseLabels } from "../src/q08-13-parse-version";
test("問13 parseVersion", () => {
  expect(parseVersion("1.12.0")).toEqual([1, 12, 0]);
  expect(() => parseVersion("1.2")).toThrow("バージョンではありません: 1.2");
  expectTypeOf(parseVersion).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseVersion).returns.toEqualTypeOf<[number, number, number]>();
});

test("releaseLabels の確認", () => {
  expect(releaseLabels(["01.2.3", "1.2.9", "x", "2.12.0"])).toStrictEqual(["1.2", "2.12"]);
  expect(releaseLabels(["1..3", "1.a.0"])).toStrictEqual([]);
  expect(releaseLabels([])).toStrictEqual([]);
  expectTypeOf(releaseLabels).toEqualTypeOf<(versions: readonly string[]) => string[]>();
});
