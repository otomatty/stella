// このファイルは書き換えないでください
import source from "../src/q03-02-square.ts?raw";
import { contract, concrete } from "./syntax";
import { expect, test } from "vitest";
import { type HasArea, Square } from "../src/q03-02-square";

test("問2 HasArea", () => {
  const shape: HasArea = new Square(3);
  expect(shape.area()).toBe(9);
});

test("境界と組み合わせ", () => {
  expect(new Square(1.5).area()).toBe(2.25);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "HasArea")).toBe(true);
  expect(concrete(source, "Square").interfaces).toContain("HasArea");
});
