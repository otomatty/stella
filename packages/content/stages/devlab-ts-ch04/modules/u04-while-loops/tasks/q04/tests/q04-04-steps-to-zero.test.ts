// このファイルは書き換えないでください
import source from "../src/q04-04-steps-to-zero.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { stepsToZero } from "../src/q04-04-steps-to-zero";
test("問4 stepsToZero", () => {
  expect(stepsToZero(14)).toBe(6);
  expect(stepsToZero(1)).toBe(1);
  expect(stepsToZero(0)).toBe(0);
  expectTypeOf(stepsToZero).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(stepsToZero).returns.toEqualTypeOf<number>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "stepsToZero").body, "WhileStatement").length,
    "stepsToZero",
  ).toBeGreaterThan(0);
});
