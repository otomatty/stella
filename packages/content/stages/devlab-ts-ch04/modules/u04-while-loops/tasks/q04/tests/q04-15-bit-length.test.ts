// このファイルは書き換えないでください
import source from "../src/q04-15-bit-length.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { bitLength, bitClass } from "../src/q04-15-bit-length";
test("問15 bitLength", () => {
  expect(bitLength(10)).toBe(4);
  expect(bitLength(1)).toBe(1);
  expect(bitLength(0)).toBe(1);
  expectTypeOf(bitLength).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(bitLength).returns.toEqualTypeOf<number>();
});

test("bitClass の確認", () => {
  expect(bitClass(0, 1)).toBe("上限");
  expect(bitClass(7, 4)).toBe("余裕");
  expect(bitClass(16, 4)).toBe("超過");
  expectTypeOf(bitClass).toEqualTypeOf<
    (value: number, limit: number) => "余裕" | "上限" | "超過"
  >();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "bitLength").body, "DoWhileStatement").length,
    "bitLength",
  ).toBeGreaterThan(0);
});
