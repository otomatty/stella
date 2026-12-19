// このファイルは書き換えないでください
import source from "../src/q06-03-with-id.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withId, type Named, type Identified } from "../src/q06-03-with-id";
test("問3 withId", () => {
  expect(withId({ name: "山田" }, 3)).toEqual({ name: "山田", id: 3 });
  expectTypeOf(withId).parameters.toEqualTypeOf<[Named, number]>();
  expectTypeOf(withId).returns.toEqualTypeOf<Named & Identified>();
});

test("元の情報を壊さず番号0を追加する", () => {
  expect(withId(Object.freeze({ name: "机" }), 0)).toStrictEqual({ name: "机", id: 0 });
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "withId");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
