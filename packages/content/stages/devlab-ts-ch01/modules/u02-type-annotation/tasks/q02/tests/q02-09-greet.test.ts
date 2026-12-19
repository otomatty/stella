// このファイルは書き換えないでください
import source from "../src/q02-09-greet.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { greet } from "../src/q02-09-greet";
test("問9 greet", () => {
  expect(greet("山田", 9)).toBe("おはよう、山田さん");
  expect(greet("佐藤", 12)).toBe("こんにちは、佐藤さん");
  expectTypeOf(greet).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(greet).returns.toEqualTypeOf<string>();
});

test("正午を境にあいさつを切り替える", () => {
  expect(greet("A", 11)).toBe("おはよう、Aさん");
  expect(greet("B", 12)).toBe("こんにちは、Bさん");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["greet"]) {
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
