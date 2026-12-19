// このファイルは書き換えないでください
import source from "../src/q05-14-chat-room.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { ChatRoom } from "../src/q05-14-chat-room";

test("問14 ChatRoom", () => {
  const room = new ChatRoom();
  room.join("山田");
  room.post("山田", "こんにちは");
  expect(room.messages()).toEqual(["山田: こんにちは"]);
  room.leave("山田");
  expect(() => {
    room.post("山田", "まだいる？");
  }).toThrow("参加していません: 山田");
});

test("状態の変化と境界", () => {
  const r = new ChatRoom();
  r.join("a");
  r.join("a: b");
  r.post("a: b", "X");
  r.post("a", "b: X");
  r.post("a", "");
  r.leave("a");
  expect(r.postsBy("a", (s) => s !== "")).toStrictEqual(["b: X"]);
  expect(r.postsBy("a: b", () => true)).toStrictEqual(["X"]);
  expect(r.postsBy("Z", () => true)).toStrictEqual([]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "ChatRoom").privateFields).toBeGreaterThan(0);
});
