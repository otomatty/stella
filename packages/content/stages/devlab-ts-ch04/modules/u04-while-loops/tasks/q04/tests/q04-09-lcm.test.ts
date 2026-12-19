// このファイルは書き換えないでください
import source from "../src/q04-09-lcm.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { lcm, nextMeeting } from "../src/q04-09-lcm";
test("問9 lcm", () => {
  expect(lcm(4, 6)).toBe(12);
  expect(lcm(3, 5)).toBe(15);
  expect(lcm(6, 3)).toBe(6);
  expectTypeOf(lcm).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(lcm).returns.toEqualTypeOf<number>();
});

test("nextMeeting の確認", () => {
  expect(nextMeeting(2, 3, 6)).toBe(12);
  expect(nextMeeting(4, 6, 11)).toBe(12);
  expect(nextMeeting(4, 4, 0)).toBe(4);
  expectTypeOf(nextMeeting).toEqualTypeOf<(a: number, b: number, after: number) => number>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(nodes(declaration(source, "lcm").body, "WhileStatement").length, "lcm").toBeGreaterThan(0);
});
