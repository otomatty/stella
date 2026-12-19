// このファイルは書き換えないでください
import source from "../src/q04-14-urgent-message.ts?raw";
import { concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Message, UrgentMessage, inbox } from "../src/q04-14-urgent-message";

test("問14 UrgentMessage", () => {
  expect(new Message("集合").format()).toBe("集合");
  expect(new UrgentMessage("集合").format()).toBe("【至急】集合");
});

test("inbox の確認", () => {
  expect(
    inbox(
      Object.freeze([
        new Message("a"),
        new UrgentMessage("b"),
        new Message("c"),
        new UrgentMessage("d"),
      ]),
    ),
  ).toStrictEqual(["【至急】b", "【至急】d", "a", "c"]);
  expect(inbox([new Message("【至急】x"), new UrgentMessage("y")])).toStrictEqual([
    "【至急】y",
    "【至急】x",
  ]);
  expect(inbox([])).toStrictEqual([]);
  expectTypeOf(inbox).toEqualTypeOf<(items: readonly Message[]) => string[]>();
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "UrgentMessage").parent).toBe("Message");
});
