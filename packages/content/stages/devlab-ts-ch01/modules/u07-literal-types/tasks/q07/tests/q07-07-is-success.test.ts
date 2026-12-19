// このファイルは書き換えないでください
import source from "../src/q07-07-is-success.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isSuccess, requestLabel } from "../src/q07-07-is-success";
test("問7 isSuccess", () => {
  expect(isSuccess(200)).toBe(true);
  expect(isSuccess(404)).toBe(false);
  expectTypeOf(isSuccess).parameters.toEqualTypeOf<[200 | 404 | 500]>();
  expectTypeOf(isSuccess).returns.toEqualTypeOf<boolean>();
});

test("requestLabel の確認", () => {
  expect(requestLabel(500, true)).toBe("再試行");
  expect(requestLabel(404, true)).toBe("終了");
  expect(requestLabel(500, false)).toBe("終了");
  expect(requestLabel(200, false)).toBe("表示");
  expectTypeOf(requestLabel).toEqualTypeOf<
    (code: 200 | 404 | 500, retry: boolean) => "表示" | "再試行" | "終了"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["isSuccess", "requestLabel"]) {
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
