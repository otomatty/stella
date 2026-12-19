// このファイルは書き換えないでください
import source from "../src/q04-05-max-count-within.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { maxCountWithin } from "../src/q04-05-max-count-within";
test("問5 maxCountWithin", () => {
  expect(maxCountWithin(10)).toBe(4);
  expect(maxCountWithin(9)).toBe(3);
  expect(maxCountWithin(0)).toBe(0);
  expectTypeOf(maxCountWithin).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(maxCountWithin).returns.toEqualTypeOf<number>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "maxCountWithin").body, "WhileStatement").length,
    "maxCountWithin",
  ).toBeGreaterThan(0);
});
