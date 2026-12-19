// このファイルは書き換えないでください
import source from "../src/q07-16-season-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { seasonOf, ticketType } from "../src/q07-16-season-of";
test("問16 seasonOf", () => {
  expect(seasonOf(4)).toBe("春");
  expect(seasonOf(8)).toBe("夏");
  expect(seasonOf(11)).toBe("秋");
  expect(seasonOf(1)).toBe("冬");
  expect(seasonOf(12)).toBe("冬");
  expectTypeOf(seasonOf).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(seasonOf).returns.toEqualTypeOf<"春" | "夏" | "秋" | "冬">();
});

test("境界と組み合わせ", () => {
  expect(seasonOf(3)).toBe("春");
  expect(seasonOf(5)).toBe("春");
  expect(seasonOf(6)).toBe("夏");

  expect(seasonOf(9)).toBe("秋");
});

test("ticketType の確認", () => {
  expect(ticketType(6, 6)).toBe("繁忙期");
  expect(ticketType(2, 0)).toBe("繁忙期");
  expect(ticketType(6, 1)).toBe("通常");
  expect(ticketType(3, 6)).toBe("通常");
  expect(ticketType(13, 6)).toBe("無効");
  expect(ticketType(2, 7)).toBe("無効");
  expectTypeOf(ticketType).toEqualTypeOf<
    (month: number, day: number) => "通常" | "繁忙期" | "無効"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["seasonOf", "ticketType"]) {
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
