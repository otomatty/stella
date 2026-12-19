// このファイルは書き換えないでください
import source from "../src/q03-20-json-user.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { type Serializable, JsonUser, TextNote, exportRows } from "../src/q03-20-json-user";

test("問20 JsonUser", () => {
  const s: Serializable = new JsonUser("山田", 30);
  expect(s.serialize()).toBe('{"name":"山田","age":30}');
});

test("exportRows の確認", () => {
  expectTypeOf(exportRows).toEqualTypeOf<
    (rows: readonly Serializable[], allow: (text: string) => boolean) => string[]
  >();
  const user = new JsonUser("太郎", 0);
  const checked: string[] = [];
  let calls = 0;
  const extra: Serializable = {
    serialize() {
      calls++;
      return "他";
    },
  };
  expect(
    exportRows(
      Object.freeze([
        new TextNote(" "),
        new TextNote(" a "),
        user,
        new TextNote("a"),
        new TextNote("x"),
        extra,
      ]),
      (s) => {
        checked.push(s);
        return s !== "x";
      },
    ),
  ).toStrictEqual(["1: a", `2: {"name":"太郎","age":0}`, "3: 他"]);
  expect(calls).toBe(1);
  expect(checked).toStrictEqual(["a", `{"name":"太郎","age":0}`, "x", "他"]);
  expect(exportRows([user], () => false)).toStrictEqual([]);
  expect(exportRows([], () => true)).toStrictEqual([]);
  expect(new TextNote(" 文章 ").serialize()).toBe("文章");
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Serializable")).toBe(true);
  expect(concrete(source, "JsonUser").interfaces).toContain("Serializable");
  expect(concrete(source, "TextNote").interfaces).toContain("Serializable");
});
