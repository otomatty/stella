// このファイルは書き換えないでください
import source from "../src/q05-07-library.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Library } from "../src/q05-07-library";

test("問7 Library", () => {
  const lib = new Library();
  lib.addBook("A");
  lib.addBook("B");
  lib.borrow("A");
  expect(lib.available()).toEqual(["B"]);
  expect(() => {
    lib.borrow("A");
  }).toThrow("貸出中です: A");
  expect(() => {
    lib.borrow("C");
  }).toThrow("本がありません: C");
  lib.giveBack("A");
  expect(lib.available()).toEqual(["A", "B"]);
});

test("境界と組み合わせ", () => {
  const l = new Library();
  l.addBook("星");
  l.addBook("海");
  l.borrow("星");
  expect(l.available()).toStrictEqual(["海"]);
  l.giveBack("星");
  expect(l.available()).toStrictEqual(["星", "海"]);
  expect(() => {
    l.borrow("風");
  }).toThrow("本がありません: 風");
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "Library").privateFields).toBeGreaterThan(0);
});
