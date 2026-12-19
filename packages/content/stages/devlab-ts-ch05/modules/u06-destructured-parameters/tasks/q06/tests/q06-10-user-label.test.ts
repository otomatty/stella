// このファイルは書き換えないでください
import source from "../src/q06-10-user-label.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { userLabel, initialLabel } from "../src/q06-10-user-label";
test("問10 userLabel", () => {
  expect(userLabel({ name: "山田", age: 30 })).toBe("山田（30）");
  expect(userLabel({ name: "山田" })).toBe("山田（?）");
  expectTypeOf(userLabel).parameters.toEqualTypeOf<[{ name: string; age?: number }]>();
  expectTypeOf(userLabel).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(userLabel({ name: "月", age: 0 })).toBe("月（0）");
});

test("initialLabel の確認", () => {
  expect(initialLabel({ first: "aya", last: "sato", age: 0 })).toBe("A.S（0）");
  expect(initialLabel({ first: "ko", last: "tani" })).toBe("K.T（?）");

  expectTypeOf(initialLabel).toEqualTypeOf<
    (input: { first: string; last: string; age?: number }) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "userLabel").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
