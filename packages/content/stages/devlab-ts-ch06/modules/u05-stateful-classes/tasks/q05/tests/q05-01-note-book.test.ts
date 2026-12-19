// このファイルは書き換えないでください
import source from "../src/q05-01-note-book.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { NoteBook } from "../src/q05-01-note-book";

test("問1 NoteBook", () => {
  const book = new NoteBook();
  expect(book.add("買い物")).toBe(1);
  expect(book.add("掃除")).toBe(2);
  expect(book.get(1)).toBe("買い物");
  expect(book.get(3)).toBeUndefined();
  expect(book.count()).toBe(2);
});

test("境界と組み合わせ", () => {
  const b = new NoteBook();
  expect(b.add("")).toBe(1);
  expect(b.get(0)).toBeUndefined();
  expect(b.get(1)).toBe("");
  expect(new NoteBook().count()).toBe(0);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "NoteBook").privateFields).toBeGreaterThan(0);
});
