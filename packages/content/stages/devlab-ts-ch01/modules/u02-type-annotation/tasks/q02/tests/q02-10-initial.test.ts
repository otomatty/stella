// このファイルは書き換えないでください
import source from "../src/q02-10-initial.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { initial, initials } from "../src/q02-10-initial";
test("問10 initial", () => {
  expect(initial("Taro")).toBe("T");
  expect(initial("山田")).toBe("山");
  expectTypeOf(initial).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(initial).returns.toEqualTypeOf<string>();
});

test("1文字の名前と空文字", () => {
  expect(initial("泉")).toBe("泉");
  expect(initial("")).toBe("");
});

test("initials の確認", () => {
  expect(initials("山田", "太郎")).toBe("山.太");
  expect(initials("", "Y")).toBe("");
  expect(initials("S", "")).toBe("");
  expect(initials("Jo", "Erin")).toBe("J.E");
  expectTypeOf(initials).toEqualTypeOf<(last: string, first: string) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["initial", "initials"]) {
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
