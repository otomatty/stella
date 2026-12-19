// このファイルは書き換えないでください
import source from "../src/q02-15-journal.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Journal } from "../src/q02-15-journal";

test("問15 Journal", () => {
  const j = new Journal();
  j.write("a");
  const copied = j.lines();
  copied.push("x");
  expect(j.lines()).toEqual(["a"]);
  // @ts-expect-error 行の配列は private
  expectTypeOf<Journal>().toHaveProperty("entries");
  expectTypeOf<Journal["lines"]>().toEqualTypeOf<() => string[]>();
});

test("状態の変化と境界", () => {
  const j = new Journal();
  j.write("a");
  j.write("bc");
  j.write("ba");
  expect(j.search("a", 1)).toStrictEqual(["a"]);
  expect(j.search("", 0)).toStrictEqual([]);
  j.search("a").pop();
  expect(j.search("a")).toStrictEqual(["a", "ba"]);
  expect(j.lines()).toStrictEqual(["a", "bc", "ba"]);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Journal").privateFields).toBeGreaterThanOrEqual(1);
});
