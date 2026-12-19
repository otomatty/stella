// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { cry, type Animal, rollCall } from "../src/q04-12-cry";
test("問12 cry", () => {
  expectTypeOf<Animal>().toEqualTypeOf<
    { kind: "dog"; name: string } | { kind: "cat"; name: string }
  >();
  expect(cry({ kind: "dog", name: "ポチ" })).toBe("ポチ: ワン");
  expect(cry({ kind: "cat", name: "ミケ" })).toBe("ミケ: ニャー");
  expectTypeOf(cry).parameters.toEqualTypeOf<[Animal]>();
  expectTypeOf(cry).returns.toEqualTypeOf<string>();
});

test("rollCall の確認", () => {
  expect(
    rollCall(
      [
        { kind: "dog", name: "茶" },
        { kind: "cat", name: "白" },
        { kind: "dog", name: "黒" },
      ],
      "dog",
    ),
  ).toStrictEqual(["茶: ワン", "黒: ワン"]);
  expect(rollCall([{ kind: "cat", name: "豆" }], "cat")).toStrictEqual(["豆: ニャー"]);
  expect(rollCall([], "dog")).toStrictEqual([]);
  expectTypeOf(rollCall).toEqualTypeOf<
    (animals: readonly Animal[], kind: "dog" | "cat") => string[]
  >();
});
