// このファイルは書き換えないでください
import source from "../src/q06-04-point-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pointText } from "../src/q06-04-point-text";
test("問4 pointText", () => {
  expect(pointText({ x: 3 })).toBe("(3, 0)");
  expect(pointText({})).toBe("(0, 0)");
  expectTypeOf(pointText).parameters.toEqualTypeOf<[{ x?: number; y?: number }]>();
  expectTypeOf(pointText).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(pointText({ y: 2 })).toBe("(0, 2)");
  expect(pointText({ x: 0, y: -1 })).toBe("(0, -1)");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "pointText").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
