// このファイルは書き換えないでください
import source from "../src/q05-10-gradebook.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Gradebook } from "../src/q05-10-gradebook";

test("問10 Gradebook", () => {
  const book = new Gradebook();
  expect(book.average()).toBe(0);
  book.add("山田", 80);
  book.add("佐藤", 50);
  expect(book.average()).toBe(65);
  expect(book.passed(60)).toEqual(["山田"]);
});

test("境界と組み合わせ", () => {
  const g = new Gradebook();
  expect(g.average()).toBe(0);
  g.add("海", 0);
  g.add("星", 72);
  expect(g.average()).toBe(36);
  expect(g.passed(72)).toStrictEqual(["星"]);
  expect(g.passed(0)).toStrictEqual(["海", "星"]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "Gradebook").privateFields).toBeGreaterThan(0);
});
