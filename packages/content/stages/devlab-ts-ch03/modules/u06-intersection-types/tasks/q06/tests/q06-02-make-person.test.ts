// このファイルは書き換えないでください
import source from "../src/q06-02-make-person.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { makePerson, type Named, type Aged } from "../src/q06-02-make-person";
test("問2 makePerson", () => {
  expect(makePerson("山田", 30)).toEqual({ name: "山田", age: 30 });
  expectTypeOf(makePerson).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(makePerson).returns.toEqualTypeOf<Named & Aged>();
});

test("0歳と空の名前も保持する", () => {
  expect(makePerson("", 0)).toStrictEqual({ name: "", age: 0 });
  expect(makePerson("あお", 4)).toStrictEqual({ name: "あお", age: 4 });
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "makePerson");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
