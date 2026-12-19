// このファイルは書き換えないでください
import source from "../src/q04-14-digital-root.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { digitalRoot } from "../src/q04-14-digital-root";
test("問14 digitalRoot", () => {
  expect(digitalRoot(9875)).toBe(2);
  expect(digitalRoot(7)).toBe(7);
  expect(digitalRoot(10)).toBe(1);
  expectTypeOf(digitalRoot).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(digitalRoot).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(digitalRoot(0)).toBe(0);
  expect(digitalRoot(9999)).toBe(9);
  expect(digitalRoot(9876)).toBe(3);
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "digitalRoot").body, "WhileStatement").length,
    "digitalRoot",
  ).toBeGreaterThan(0);
});
