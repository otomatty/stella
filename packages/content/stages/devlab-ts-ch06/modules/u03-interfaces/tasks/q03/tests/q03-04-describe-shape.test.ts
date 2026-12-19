// このファイルは書き換えないでください
import source from "../src/q03-04-describe-shape.ts?raw";
import { contract } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Figure, describeShape } from "../src/q03-04-describe-shape";

test("問4 describeShape", () => {
  expect(describeShape({ name: "正方形", area: () => 9 })).toBe("正方形（面積 9）");
  expectTypeOf(describeShape).parameters.toEqualTypeOf<[Figure]>();
  expectTypeOf(describeShape).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(describeShape({ name: "点", area: () => 0 })).toBe("点（面積 0）");
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Figure")).toBe(true);
});
