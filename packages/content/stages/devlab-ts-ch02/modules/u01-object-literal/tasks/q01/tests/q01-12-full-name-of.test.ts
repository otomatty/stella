// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { fullNameOf, nameTag } from "../src/q01-12-full-name-of";
test("問12 fullNameOf", () => {
  expect(fullNameOf({ firstName: "太郎", lastName: "山田" })).toBe("山田 太郎");
  expectTypeOf(fullNameOf).parameters.toEqualTypeOf<[{ firstName: string; lastName: string }]>();
  expectTypeOf(fullNameOf).returns.toEqualTypeOf<string>();
});

test("姓と名の長さが違う場合", () => {
  expect(fullNameOf(Object.freeze({ firstName: "小春", lastName: "東" }))).toBe("東 小春");
});

test("nameTag の確認", () => {
  expect(nameTag({ firstName: " 花 ", lastName: " 森 " }, 7)).toStrictEqual({
    label: "森 花",
    number: 7,
  });
  expect(nameTag(Object.freeze({ firstName: "Ao", lastName: "Yano" }), 0)).toStrictEqual({
    label: "Yano Ao",
    number: 0,
  });
  expectTypeOf(nameTag).toEqualTypeOf<
    (
      person: { firstName: string; lastName: string },
      number: number,
    ) => { label: string; number: number }
  >();
});
