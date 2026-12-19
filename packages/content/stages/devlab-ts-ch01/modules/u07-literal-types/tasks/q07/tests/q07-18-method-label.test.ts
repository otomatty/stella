// このファイルは書き換えないでください
import source from "../src/q07-18-method-label.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { methodLabel, operation } from "../src/q07-18-method-label";
test("問18 methodLabel", () => {
  expect(methodLabel("GET")).toBe("取得");
  expect(methodLabel("POST")).toBe("作成");
  expect(methodLabel("DELETE")).toBe("削除");
  expectTypeOf(methodLabel).parameters.toEqualTypeOf<["GET" | "POST" | "DELETE"]>();
  expectTypeOf(methodLabel).returns.toEqualTypeOf<"取得" | "作成" | "削除">();
});

test("operation の確認", () => {
  expect(operation("GET", " /docs ", false)).toBe("取得");
  expect(operation("POST", "/", false)).toBe("作成");
  expect(operation("DELETE", "/docs", false)).toBe("拒否");
  expect(operation("DELETE", "/docs", true)).toBe("削除");
  expect(operation("DELETE", " ", false)).toBe("宛先不正");
  expectTypeOf(operation).toEqualTypeOf<
    (
      method: "GET" | "POST" | "DELETE",
      path: string,
      admin: boolean,
    ) => "取得" | "作成" | "削除" | "拒否" | "宛先不正"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["methodLabel", "operation"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
});
