// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { validateUsername, nameIssues } from "../src/q05-13-validate-username";
test("問13 validateUsername", () => {
  expect(() => {
    validateUsername("");
  }).toThrow("名前を入力してください");
  expect(() => {
    validateUsername("a".repeat(21));
  }).toThrow("20文字以内にしてください");
  expect(() => {
    validateUsername("yamada taro");
  }).toThrow("空白は使えません");
  expect(() => {
    validateUsername("yamada");
  }).not.toThrow();
  expectTypeOf(validateUsername).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(validateUsername).returns.toBeVoid();
});

test("境界と組み合わせ", () => {
  expect(() => {
    validateUsername("");
  }).toThrow("名前を入力してください");
  expect(() => {
    validateUsername("123456789012345678901");
  }).toThrow("20文字以内にしてください");
});

test("長さと空白の組み合わせ", () => {
  expect(() => {
    validateUsername("a".repeat(20));
  }).not.toThrow();
  expect(() => {
    validateUsername(`${"a".repeat(20)} `);
  }).toThrow("20文字以内にしてください");
  expect(() => {
    validateUsername("A\tB");
  }).toThrow("空白は使えません");
  expect(() => {
    validateUsername("A　B");
  }).toThrow("空白は使えません");
});

test("nameIssues の確認", () => {
  expect(nameIssues(["春", "", "夏", "A B"])).toStrictEqual([
    "2 名前を入力してください",
    "4 空白は使えません",
  ]);
  expect(nameIssues(["OK"])).toStrictEqual([]);
  expect(nameIssues([])).toStrictEqual([]);
  expectTypeOf(nameIssues).toEqualTypeOf<(names: readonly string[]) => string[]>();
});
