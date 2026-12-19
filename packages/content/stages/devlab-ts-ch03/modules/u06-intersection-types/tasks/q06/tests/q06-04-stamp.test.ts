// このファイルは書き換えないでください
import source from "../src/q06-04-stamp.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { stamp, type Named, type Timestamped } from "../src/q06-04-stamp";
test("問4 stamp", () => {
  const at = new Date("2026-12-01T09:00:00Z");
  expect(stamp({ name: "メモ" }, at)).toEqual({ name: "メモ", createdAt: at });
  expectTypeOf(stamp).parameters.toEqualTypeOf<[Named, Date]>();
  expectTypeOf(stamp).returns.toEqualTypeOf<Named & Timestamped>();
});

test("渡した日時を記録する", () => {
  expect(stamp(Object.freeze({ name: "朝" }), new Date(0))).toStrictEqual({
    name: "朝",
    createdAt: new Date(0),
  });
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "stamp");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
