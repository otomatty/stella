// このファイルは書き換えないでください
import source from "../src/q05-09-inbox.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Inbox } from "../src/q05-09-inbox";

test("問9 Inbox", () => {
  const inbox = new Inbox();
  inbox.receive("山田", "こんにちは");
  inbox.receive("佐藤", "会議です");
  expect(inbox.unreadCount()).toBe(2);
  expect(inbox.read(0)).toBe("山田: こんにちは");
  expect(inbox.unreadCount()).toBe(1);
  expect(() => inbox.read(5)).toThrow("メッセージがありません");
});

test("境界と組み合わせ", () => {
  const a = new Inbox();
  a.receive("A", "1");
  a.receive("B", "2");
  a.read(0);
  expect(a.read(0)).toBe("A: 1");
  expect(a.unreadCount()).toBe(1);
  expect(() => a.read(-1)).toThrow("メッセージがありません");
  expect(a.unreadCount()).toBe(1);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "Inbox").privateFields).toBeGreaterThan(0);
});
