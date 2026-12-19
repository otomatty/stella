// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { canView, type Visibility, visibleTitles } from "../src/q02-20-can-view";
test("問20 canView", () => {
  expectTypeOf<Visibility>().toEqualTypeOf<"public" | "private">();
  expect(canView("public", false)).toBe(true);
  expect(canView("private", false)).toBe(false);
  expect(canView("private", true)).toBe(true);
  expectTypeOf(canView).parameters.toEqualTypeOf<[Visibility, boolean]>();
  expectTypeOf(canView).returns.toEqualTypeOf<boolean>();
});

test("visibleTitles の確認", () => {
  expect(
    visibleTitles(
      [
        { title: "月", visibility: "private", owner: 1 },
        { title: "星", visibility: "public", owner: 2 },
        { title: " 月 ", visibility: "private", owner: "7" },
      ],
      7,
    ),
  ).toStrictEqual(["星", "月"]);
  expect(
    visibleTitles(
      [
        { title: " A ", visibility: "public", owner: 0 },
        { title: "A", visibility: "public", owner: 0 },
        { title: " ", visibility: "public", owner: 1 },
      ],
      "x",
    ),
  ).toStrictEqual(["A"]);
  expect(visibleTitles([{ title: "隠", visibility: "private", owner: "07" }], 7)).toStrictEqual([]);
  expect(visibleTitles([], 0)).toStrictEqual([]);
  expectTypeOf(visibleTitles).toEqualTypeOf<
    (
      posts: readonly { title: string; visibility: Visibility; owner: number | string }[],
      viewer: number | string,
    ) => string[]
  >();
});
