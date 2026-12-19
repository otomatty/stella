// このファイルは書き換えないでください
import source from "../src/q05-02-playlist.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Playlist } from "../src/q05-02-playlist";

test("問2 Playlist", () => {
  const list = new Playlist();
  expect(list.next()).toBeUndefined();
  list.add("A");
  list.add("B");
  expect([list.next(), list.next(), list.next()]).toEqual(["A", "B", "A"]);
});

test("境界と組み合わせ", () => {
  const p = new Playlist();
  p.add("a");
  p.add("b");
  p.add("c");
  expect([p.next(), p.next(), p.next(), p.next()]).toStrictEqual(["a", "b", "c", "a"]);
  expect(new Playlist().next()).toBeUndefined();
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "Playlist").privateFields).toBeGreaterThan(0);
});
