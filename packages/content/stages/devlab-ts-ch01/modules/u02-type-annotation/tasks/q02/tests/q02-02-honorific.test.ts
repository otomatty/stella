// このファイルは書き換えないでください
import source from "../src/q02-02-honorific.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { honorific } from "../src/q02-02-honorific";
test("問2 honorific", () => {
  expect(honorific("山田")).toBe("山田さん");
  expect(honorific("Taro")).toBe("Taroさん");
  expectTypeOf(honorific).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(honorific).returns.toEqualTypeOf<string>();
});

test("空の名前でも敬称を付ける", () => {
  expect(honorific("")).toBe("さん");
  expect(honorific("あおい")).toBe("あおいさん");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["honorific"]) {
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
