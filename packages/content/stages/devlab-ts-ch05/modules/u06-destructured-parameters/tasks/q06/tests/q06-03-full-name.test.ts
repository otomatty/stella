// このファイルは書き換えないでください
import source from "../src/q06-03-full-name.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fullName } from "../src/q06-03-full-name";
test("問3 fullName", () => {
  expect(fullName({ first: "太郎", last: "山田" })).toBe("山田 太郎");
  expectTypeOf(fullName).parameters.toEqualTypeOf<[{ first: string; last: string }]>();
  expectTypeOf(fullName).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "fullName").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
