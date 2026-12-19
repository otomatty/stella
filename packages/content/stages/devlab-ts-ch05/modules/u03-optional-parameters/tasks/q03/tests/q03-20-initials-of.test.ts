// このファイルは書き換えないでください
import source from "../src/q03-20-initials-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { initialsOf, issueBadge } from "../src/q03-20-initials-of";
test("問20 initialsOf", () => {
  expect(initialsOf("Taro", "Yamada")).toBe("T.Y");
  expect(initialsOf("Taro")).toBe("T");
  expectTypeOf(initialsOf).parameters.toEqualTypeOf<[string, string?]>();
  expectTypeOf(initialsOf).returns.toEqualTypeOf<string>();
});

test("issueBadge の確認", () => {
  expect(issueBadge([], "Taro", "Yamada", 0)).toBe("T.Y-000");
  expect(issueBadge([], " sora ", undefined, 12)).toBe("S-012");
  expect(issueBadge(["A"], "ada", "  ")).toBeUndefined();
  expect(issueBadge([], " ", "Y")).toBeUndefined();
  expectTypeOf(issueBadge).toEqualTypeOf<
    (issued: string[], first: string, last?: string, id?: number) => string | undefined
  >();
  const list = ["Z"];
  expect(issueBadge(list, " r ", " s ")).toBe("R.S");
  expect(issueBadge(list, "R", "S")).toBeUndefined();
  expect(list).toStrictEqual(["Z", "R.S"]);
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "initialsOf").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
