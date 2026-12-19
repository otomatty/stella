// このファイルは書き換えないでください
import source from "../src/q06-09-point-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pointText } from "../src/q06-09-point-text";
test("問9 pointText", () => {
  expect(pointText([1, 2])).toBe("(1, 2)");
  expectTypeOf(pointText).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(pointText).returns.toEqualTypeOf<string>();
});

test("座標の順番を区別する", () => {
  expect(pointText([0, -1])).toBe("(0, -1)");
  expect(pointText([-2.5, 3])).toBe("(-2.5, 3)");
});

test("引数の位置でタプルを分割する", () => {
  expect(nodes(declaration(source, "pointText").params, "ArrayPattern").length).toBeGreaterThan(0);
});
