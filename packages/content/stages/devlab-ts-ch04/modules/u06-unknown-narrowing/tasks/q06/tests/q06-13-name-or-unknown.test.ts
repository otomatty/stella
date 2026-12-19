// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nameOrUnknown, names } from "../src/q06-13-name-or-unknown";
test("問13 nameOrUnknown", () => {
  expect(nameOrUnknown({ name: "山田", age: 30 })).toBe("山田");
  expect(nameOrUnknown({})).toBe("不明");
  expect(nameOrUnknown(undefined)).toBe("不明");
  expectTypeOf(nameOrUnknown).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(nameOrUnknown).returns.toEqualTypeOf<string>();
});

test("names の確認", () => {
  expect(
    names([null, { name: " 山 " }, { name: "" }, { name: "山" }, { name: "川" }]),
  ).toStrictEqual(["山", "川"]);
  expect(names([{ name: 1 }, { name: "不明" }])).toStrictEqual([]);
  expectTypeOf(names).toEqualTypeOf<(values: readonly unknown[]) => string[]>();
});
