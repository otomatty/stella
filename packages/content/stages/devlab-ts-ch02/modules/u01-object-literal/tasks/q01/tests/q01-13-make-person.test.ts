// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makePerson, registerPerson } from "../src/q01-13-make-person";
test("問13 makePerson", () => {
  expect(makePerson("太郎", "山田")).toEqual({ firstName: "太郎", lastName: "山田" });
  expectTypeOf(makePerson).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(makePerson).returns.toEqualTypeOf<{ firstName: string; lastName: string }>();
});

test("registerPerson の確認", () => {
  expect(registerPerson(" 空 ", " 木下 ")).toStrictEqual({ firstName: "空", lastName: "木下" });
  expect(() => registerPerson(" ", "木下")).toThrow(Error);
  expect(() => registerPerson("空", "")).toThrow(Error);
  expectTypeOf(registerPerson).toEqualTypeOf<
    (first: string, last: string) => { firstName: string; lastName: string }
  >();
});
