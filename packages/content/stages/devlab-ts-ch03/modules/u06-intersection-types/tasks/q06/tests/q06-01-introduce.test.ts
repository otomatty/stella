// このファイルは書き換えないでください
import source from "../src/q06-01-introduce.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { introduce, type Named, type Aged } from "../src/q06-01-introduce";
test("問1 introduce", () => {
  expect(introduce({ name: "山田", age: 30 })).toBe("山田（30）");
  expectTypeOf(introduce).parameters.toEqualTypeOf<[Named & Aged]>();
  expectTypeOf(introduce).returns.toEqualTypeOf<string>();
});

test("名前と年齢の両方を参照する", () => {
  expect(introduce(Object.freeze({ name: "あお", age: 0 }))).toBe("あお（0）");
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "introduce");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
