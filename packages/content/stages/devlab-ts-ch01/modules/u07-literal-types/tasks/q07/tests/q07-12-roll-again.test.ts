// このファイルは書き換えないでください
import source from "../src/q07-12-roll-again.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { rollAgain, turn } from "../src/q07-12-roll-again";
test("問12 rollAgain", () => {
  expect(rollAgain(6)).toBe(true);
  expect(rollAgain(1)).toBe(false);
  expectTypeOf(rollAgain).parameters.toEqualTypeOf<[1 | 2 | 3 | 4 | 5 | 6]>();
  expectTypeOf(rollAgain).returns.toEqualTypeOf<boolean>();
});

test("turn の確認", () => {
  expect(turn(6, 2)).toBe("続行");
  expect(turn(6, 3)).toBe("交代");
  expect(turn(1, 1)).toBe("交代");
  expectTypeOf(turn).toEqualTypeOf<
    (face: 1 | 2 | 3 | 4 | 5 | 6, rolls: number) => "続行" | "交代"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["rollAgain", "turn"]) {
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
