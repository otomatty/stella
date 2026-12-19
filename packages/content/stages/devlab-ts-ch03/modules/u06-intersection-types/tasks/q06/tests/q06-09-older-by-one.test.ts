// このファイルは書き換えないでください
import source from "../src/q06-09-older-by-one.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { olderByOne, type Named, type Aged, nextYear } from "../src/q06-09-older-by-one";
test("問9 olderByOne", () => {
  const person = { name: "山田", age: 30 };
  expect(olderByOne(person)).toEqual({ name: "山田", age: 31 });
  expect(person.age).toBe(30);
  expectTypeOf(olderByOne).parameters.toEqualTypeOf<[Named & Aged]>();
  expectTypeOf(olderByOne).returns.toEqualTypeOf<Named & Aged>();
});

test("nextYear の確認", () => {
  expect(nextYear(Object.freeze({ name: "佐藤", age: 17 }))).toStrictEqual({
    name: "佐藤",
    age: 18,
    adult: true,
  });
  expect(nextYear({ name: "空", age: 16 })).toStrictEqual({ name: "空", age: 17, adult: false });
  expectTypeOf(nextYear).toEqualTypeOf<
    (person: Named & Aged) => Named & Aged & { adult: boolean }
  >();
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "olderByOne");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
