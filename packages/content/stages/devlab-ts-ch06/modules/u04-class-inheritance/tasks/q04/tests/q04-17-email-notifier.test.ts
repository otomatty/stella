// このファイルは書き換えないでください
import source from "../src/q04-17-email-notifier.ts?raw";
import { concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Notifier, EmailNotifier, broadcast } from "../src/q04-17-email-notifier";

test("問17 EmailNotifier", () => {
  expect(new Notifier().send("完了")).toBe("通知: 完了");
  expect(new EmailNotifier("a@example.com").send("完了")).toBe("メール(a@example.com): 完了");
});

test("broadcast の確認", () => {
  expectTypeOf(broadcast).toEqualTypeOf<
    (to: readonly Notifier[], text: string, onError: (index: number) => void) => string[]
  >();
  class Fail extends Notifier {
    override send(): string {
      throw new Error("失敗");
    }
  }
  const bad: number[] = [];
  expect(
    broadcast([new Fail(), new Notifier(), new Fail(), new EmailNotifier("A")], "休み", (i) => {
      bad.push(i);
    }),
  ).toStrictEqual(["通知: 休み", "メール(A): 休み"]);
  expect(bad).toStrictEqual([0, 2]);
  expect(
    broadcast([], "", (i) => {
      bad.push(i);
    }),
  ).toStrictEqual([]);
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "EmailNotifier").parent).toBe("Notifier");
});
