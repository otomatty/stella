// このファイルは書き換えないでください
import source from "../src/q04-02-square.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Shape, Square } from "../src/q04-02-square";

test("問2 Square", () => {
  expect(new Shape().area()).toBe(0);
  expect(new Square(3).area()).toBe(9);
  const shape: Shape = new Square(2);
  expect(shape.area()).toBe(4);
});

test("境界と組み合わせ", () => {
  expect(new Square(0).area()).toBe(0);
  expect(new Square(1.5).area()).toBe(2.25);
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Square").parent).toBe("Shape");
});
