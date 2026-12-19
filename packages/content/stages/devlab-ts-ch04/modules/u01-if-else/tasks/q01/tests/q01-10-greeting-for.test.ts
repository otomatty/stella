// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { greetingFor, welcomeAt } from "../src/q01-10-greeting-for";
test("問10 greetingFor", () => {
  expect(greetingFor(5)).toBe("おはよう");
  expect(greetingFor(11)).toBe("こんにちは");
  expect(greetingFor(18)).toBe("こんばんは");
  expect(greetingFor(2)).toBe("こんばんは");
  expectTypeOf(greetingFor).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(greetingFor).returns.toEqualTypeOf<"おはよう" | "こんにちは" | "こんばんは">();
});

test("welcomeAt の確認", () => {
  expect(welcomeAt(5, " 空 ")).toBe("おはよう、空さん");
  expect(welcomeAt(11, " ")).toBe("こんにちは");
  expect(welcomeAt(18, "海")).toBe("こんばんは、海さん");
  expect(() => welcomeAt(24, "月")).toThrow(Error);
  expect(() => welcomeAt(12.5, "月")).toThrow(Error);
  expectTypeOf(welcomeAt).toEqualTypeOf<(hour: number, name: string) => string>();
});
