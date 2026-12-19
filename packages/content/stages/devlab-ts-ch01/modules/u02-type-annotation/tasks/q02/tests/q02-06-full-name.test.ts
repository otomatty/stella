// このファイルは書き換えないでください
import source from "../src/q02-06-full-name.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fullName } from "../src/q02-06-full-name";
test("問6 fullName", () => {
  expect(fullName("山田", "太郎")).toBe("山田 太郎");
  expectTypeOf(fullName).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(fullName).returns.toEqualTypeOf<string>();
});

test("名前の長さが違っても半角スペースは1つ", () => {
  expect(fullName("東", "さくら")).toBe("東 さくら");
  expect(fullName("Taylor", "Jo")).toBe("Taylor Jo");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["fullName"]) {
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
