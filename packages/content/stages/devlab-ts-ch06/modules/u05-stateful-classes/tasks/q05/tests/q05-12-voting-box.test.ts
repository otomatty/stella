// このファイルは書き換えないでください
import source from "../src/q05-12-voting-box.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { VotingBox } from "../src/q05-12-voting-box";

test("問12 VotingBox", () => {
  const box = new VotingBox(["A", "B"]);
  expect(box.winner()).toBeUndefined();
  box.vote("B");
  expect(box.winner()).toBe("B");
  box.vote("A");
  expect(box.winner()).toBe("A");
  expect(() => {
    box.vote("C");
  }).toThrow("選択肢にありません: C");
});

test("境界と組み合わせ", () => {
  const options = ["C", "A", "B"];
  const b = new VotingBox(options);
  options.reverse();
  b.vote("B");
  b.vote("C");
  expect(b.winner()).toBe("C");
  b.vote("B");
  expect(b.winner()).toBe("B");
  expect(new VotingBox([]).winner()).toBeUndefined();
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "VotingBox").privateFields).toBeGreaterThan(0);
});
