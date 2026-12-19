// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { joinPresent, uniqueNames } from "../src/q03-19-join-present";
test("問19 joinPresent", () => {
  expect(joinPresent("山田", "太郎")).toBe("山田 太郎");
  expect(joinPresent("山田", null)).toBe("山田");
  expect(joinPresent(null, "太郎")).toBe("太郎");
  expect(joinPresent(null, null)).toBe("");
  expectTypeOf(joinPresent).parameters.toEqualTypeOf<[string | null, string | null]>();
  expectTypeOf(joinPresent).returns.toEqualTypeOf<string>();
});

test("uniqueNames の確認", () => {
  expect(
    uniqueNames([
      { last: "山", first: "空" },
      { last: null, first: "山 空" },
      { last: "星", first: null },
    ]),
  ).toStrictEqual(["山 空", "星"]);
  expect(
    uniqueNames([
      { last: null, first: null },
      { last: "", first: " " },
    ]),
  ).toStrictEqual([]);
  expect(uniqueNames([])).toStrictEqual([]);
  expectTypeOf(uniqueNames).toEqualTypeOf<
    (rows: readonly { first: string | null; last: string | null }[]) => string[]
  >();
});
