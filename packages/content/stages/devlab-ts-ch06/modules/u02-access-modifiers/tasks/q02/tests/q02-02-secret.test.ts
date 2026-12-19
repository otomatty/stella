// このファイルは書き換えないでください
import source from "../src/q02-02-secret.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Secret } from "../src/q02-02-secret";

test("問2 Secret", () => {
  const secret = new Secret("abc");
  expect(secret.matches("abc")).toBe(true);
  expect(secret.matches("xyz")).toBe(false);
  // @ts-expect-error value は private
  expectTypeOf<Secret>().toHaveProperty("value");
  expectTypeOf<Secret["matches"]>().toEqualTypeOf<(guess: string) => boolean>();
});

test("境界と組み合わせ", () => {
  expect(new Secret("").matches(" ")).toBe(false);
  expect(new Secret("").matches("")).toBe(true);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Secret").privateFields).toBeGreaterThanOrEqual(1);
});
