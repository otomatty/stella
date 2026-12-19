// このファイルは書き換えないでください
import source from "../src/q05-06-scoreboard.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Scoreboard } from "../src/q05-06-scoreboard";

test("問6 Scoreboard", () => {
  const board = new Scoreboard();
  board.record("山田", 70);
  board.record("佐藤", 90);
  board.record("山田", 95);
  board.record("佐藤", 10);
  expect(board.best("山田")).toBe(95);
  expect(board.best("鈴木")).toBeUndefined();
  expect(board.top(1)).toEqual(["山田"]);
  expect(board.top(5)).toEqual(["山田", "佐藤"]);
});

test("境界と組み合わせ", () => {
  const b = new Scoreboard();
  b.record("10", 0);
  b.record("2", 2);
  expect(b.top(0)).toStrictEqual([]);
  expect(b.top(1)).toStrictEqual(["2"]);
  b.record("10", 2);
  expect(b.top(2)).toStrictEqual(["10", "2"]);
  expect(b.best("10")).toBe(2);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "Scoreboard").privateFields).toBeGreaterThan(0);
});
