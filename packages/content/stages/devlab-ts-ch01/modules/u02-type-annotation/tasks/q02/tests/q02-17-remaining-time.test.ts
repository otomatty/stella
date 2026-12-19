// このファイルは書き換えないでください
import source from "../src/q02-17-remaining-time.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { remainingTime } from "../src/q02-17-remaining-time";
test("問17 remainingTime", () => {
  expect(remainingTime(130, 5)).toBe("2分05秒");
  expect(remainingTime(60, 0)).toBe("1分00秒");
  expect(remainingTime(10, 10)).toBe("終了");
  expect(remainingTime(20, 21)).toBe("終了");
  expect(remainingTime(60, 1)).toBe("0分59秒");
  expectTypeOf(remainingTime).toEqualTypeOf<(limit: number, used: number) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["remainingTime"]) {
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
