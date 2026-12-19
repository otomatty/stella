// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { atPosition, mailUser } from "../src/q05-11-at-position";
test("問11 atPosition", () => {
  expect(atPosition("taro@example.com")).toBe(4);
  expect(atPosition("example.com")).toBe(-1);
  expectTypeOf(atPosition).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(atPosition).returns.toEqualTypeOf<number>();
});

test("最初の @ だけを見る", () => {
  expect(atPosition("a@b@c")).toBe(1);
  expect(atPosition("@abc")).toBe(0);
  expect(atPosition("")).toBe(-1);
});

test("mailUser の確認", () => {
  expect(mailUser(" Dev@abc.jp ")).toBe("dev");
  expect(mailUser("abc")).toBe("");
  expect(mailUser("@abc")).toBe("");
  expect(mailUser("abc@")).toBe("");
  expect(mailUser("a@b@c")).toBe("");
  expectTypeOf(mailUser).toEqualTypeOf<(email: string) => string>();
});
