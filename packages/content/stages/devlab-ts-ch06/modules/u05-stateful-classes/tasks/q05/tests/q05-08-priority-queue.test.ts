// このファイルは書き換えないでください
import source from "../src/q05-08-priority-queue.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { PriorityQueue } from "../src/q05-08-priority-queue";

test("問8 PriorityQueue", () => {
  const q = new PriorityQueue();
  expect(q.dequeue()).toBeUndefined();
  q.enqueue("a", 1);
  q.enqueue("b", 5);
  q.enqueue("c", 5);
  expect(q.dequeue()).toBe("b");
  expect(q.dequeue()).toBe("c");
  expect(q.dequeue()).toBe("a");
});

test("境界と組み合わせ", () => {
  const q = new PriorityQueue();
  q.enqueue("a", -2);
  q.enqueue("b", -1);
  q.enqueue("c", -1);
  expect(q.dequeue()).toBe("b");
  expect(q.dequeue()).toBe("c");
  expect(q.dequeue()).toBe("a");
  expect(q.dequeue()).toBeUndefined();
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "PriorityQueue").privateFields).toBeGreaterThan(0);
});
