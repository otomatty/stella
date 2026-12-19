// このファイルは書き換えないでください
import source from "../src/q06-19-name-with.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { nameWith, memberCard } from "../src/q06-19-name-with";
test("問19 nameWith", () => {
  expect(nameWith({ first: "太郎", last: "山田" })).toBe("山田 太郎");
  expect(nameWith({ first: "太郎", last: "山田" }, "・")).toBe("山田・太郎");
  expectTypeOf(nameWith).parameters.toEqualTypeOf<[{ first: string; last: string }, string?]>();
  expectTypeOf(nameWith).returns.toEqualTypeOf<string>();
});

test("memberCard の確認", () => {
  expect(memberCard({ first: " 空 ", last: " 山 ", separator: "", role: "係" })).toBe("[係] 山空");
  expect(memberCard({ first: "A", last: "B" })).toBe("B A");
  expect(memberCard({ first: "A", last: "B", role: "" })).toBe("[] B A");

  expectTypeOf(memberCard).toEqualTypeOf<
    (input: { first: string; last: string; separator?: string; role?: string }) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "nameWith").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
