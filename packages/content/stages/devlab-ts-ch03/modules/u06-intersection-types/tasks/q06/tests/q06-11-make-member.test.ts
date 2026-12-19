// このファイルは書き換えないでください
import source from "../src/q06-11-make-member.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import {
  makeMember,
  type Named,
  type Aged,
  type Identified,
  memberFrom,
} from "../src/q06-11-make-member";
test("問11 makeMember", () => {
  expect(makeMember("山田", 30, 1)).toEqual({ name: "山田", age: 30, id: 1 });
  expectTypeOf(makeMember).parameters.toEqualTypeOf<[string, number, number]>();
  expectTypeOf(makeMember).returns.toEqualTypeOf<Named & Aged & Identified>();
});

test("番号と年齢を区別する", () => {
  expect(makeMember("小林", 0, 32)).toStrictEqual({ name: "小林", age: 0, id: 32 });
  expect(makeMember("寿", 99, 0)).toStrictEqual({ name: "寿", age: 99, id: 0 });
});

test("memberFrom の確認", () => {
  expect(memberFrom({ name: " 雪 ", age: 18 }, 8)).toStrictEqual({ name: "雪", age: 18, id: 8 });
  expect(memberFrom({ name: " ", age: 24 }, 1)).toBeUndefined();
  expect(memberFrom({ name: "冬", age: 17 }, 1)).toBeUndefined();
  expectTypeOf(memberFrom).toEqualTypeOf<
    (x: Named & Aged, id: number) => (Named & Aged & Identified) | undefined
  >();
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "makeMember");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
