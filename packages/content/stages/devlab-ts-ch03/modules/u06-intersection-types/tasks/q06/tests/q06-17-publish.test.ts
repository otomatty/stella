// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { publish, type Published, type Draft, publishReady } from "../src/q06-17-publish";
test("問17 publish", () => {
  expectTypeOf<Published>().toEqualTypeOf<Draft & { publishedAt: Date }>();
  const at = new Date("2026-12-01T09:00:00Z");
  expect(publish({ title: "お知らせ" }, at)).toEqual({ title: "お知らせ", publishedAt: at });
  expectTypeOf(publish).parameters.toEqualTypeOf<[Draft, Date]>();
  expectTypeOf(publish).returns.toEqualTypeOf<Published>();
});

test("publishReady の確認", () => {
  expect(
    publishReady([null, { title: " 月 " }, { title: " " }, { title: "海" }], new Date(5)),
  ).toStrictEqual([
    { title: "月", publishedAt: new Date(5) },
    { title: "海", publishedAt: new Date(5) },
  ]);
  expect(publishReady([], new Date(1))).toStrictEqual([]);
  expect(publishReady(Object.freeze([Object.freeze({ title: "x" })]), new Date(0))).toStrictEqual([
    { title: "x", publishedAt: new Date(0) },
  ]);
  expectTypeOf(publishReady).toEqualTypeOf<
    (drafts: readonly (Draft | null)[], at: Date) => Published[]
  >();
});
