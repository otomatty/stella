// このファイルは書き換えないでください
import source from "../src/q04-07-is-prime.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isPrime } from "../src/q04-07-is-prime";
test("問7 isPrime", () => {
  expect(isPrime(2)).toBe(true);
  expect(isPrime(13)).toBe(true);
  expect(isPrime(15)).toBe(false);
  expect(isPrime(1)).toBe(false);
  expectTypeOf(isPrime).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isPrime).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isPrime(49)).toBe(false);
  expect(isPrime(97)).toBe(true);
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "isPrime").body, "WhileStatement").length,
    "isPrime",
  ).toBeGreaterThan(0);
});
