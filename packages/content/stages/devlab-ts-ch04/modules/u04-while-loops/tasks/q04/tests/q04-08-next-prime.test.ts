// このファイルは書き換えないでください
import source from "../src/q04-08-next-prime.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { nextPrime } from "../src/q04-08-next-prime";
test("問8 nextPrime", () => {
  expect(nextPrime(13)).toBe(17);
  expect(nextPrime(1)).toBe(2);
  expect(nextPrime(2)).toBe(3);
  expectTypeOf(nextPrime).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(nextPrime).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(nextPrime(24)).toBe(29);
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "nextPrime").body, "WhileStatement").length,
    "nextPrime",
  ).toBeGreaterThan(0);
});
