// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { TextQueue } from "../src/q01-10-text-queue";

test("問10 TextQueue", () => {
  const q = new TextQueue();
  q.enqueue("a");
  q.enqueue("b");
  expect(q.dequeue()).toBe("a");
  expect(q.dequeue()).toBe("b");
  expect(q.dequeue()).toBeUndefined();
  expectTypeOf<TextQueue["enqueue"]>().toEqualTypeOf<(text: string) => void>();
  expectTypeOf<TextQueue["dequeue"]>().toEqualTypeOf<() => string | undefined>();
});

test("状態の変化と境界", () => {
  const q = new TextQueue();
  q.enqueue("");
  q.enqueue("b");
  q.enqueue("c");
  expect(q.take(0)).toStrictEqual([]);
  expect(q.take(2)).toStrictEqual(["", "b"]);
  expect(q.take(3)).toStrictEqual(["c"]);
});
