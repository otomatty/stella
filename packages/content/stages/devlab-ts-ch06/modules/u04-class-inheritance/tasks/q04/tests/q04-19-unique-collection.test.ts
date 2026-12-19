// このファイルは書き換えないでください
import source from "../src/q04-19-unique-collection.ts?raw";
import { concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Collection, UniqueCollection, appendItems } from "../src/q04-19-unique-collection";

test("問19 UniqueCollection", () => {
  const c = new Collection();
  c.add("a");
  c.add("a");
  expect(c.items).toEqual(["a", "a"]);
  const u = new UniqueCollection();
  u.add("a");
  u.add("a");
  u.add("b");
  expect(u.items).toEqual(["a", "b"]);
});

test("appendItems の確認", () => {
  expectTypeOf(appendItems).toEqualTypeOf<
    (target: Collection, accept: (s: string) => boolean, ...values: string[]) => string[]
  >();
  const a = new Collection();
  const b = new UniqueCollection();
  b.add("空");
  expect(appendItems(a, () => true, " 空 ", "", "空")).toStrictEqual(["空", "空"]);
  const out = appendItems(b, (s) => s !== "海", "空", " 山", "海", "山");
  expect(out).toStrictEqual(["山"]);
  out.pop();
  expect(b.items).toStrictEqual(["空", "山"]);
  expect(appendItems(b, () => true)).toStrictEqual([]);
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "UniqueCollection").parent).toBe("Collection");
});
