// このファイルは書き換えないでください
import source from "../src/q02-04-password.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Password } from "../src/q02-04-password";

test("問4 Password", () => {
  const pw = new Password("abcd");
  expect(pw.check("abcd")).toBe(true);
  expect(pw.masked()).toBe("****");
  // @ts-expect-error raw は private
  expectTypeOf<Password>().toHaveProperty("raw");
  expectTypeOf<Password["check"]>().toEqualTypeOf<(input: string) => boolean>();
  expectTypeOf<Password["masked"]>().toEqualTypeOf<() => string>();
});

test("境界と組み合わせ", () => {
  expect(new Password("").masked()).toBe("");
  expect(new Password("あい").masked()).toBe("**");
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Password").privateFields).toBeGreaterThanOrEqual(1);
});
