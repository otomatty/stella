// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { canGo, type Signal, travel } from "../src/q02-18-can-go";
test("問18 canGo", () => {
  expectTypeOf<Signal>().toEqualTypeOf<"red" | "yellow" | "green">();
  expect(canGo("green")).toBe(true);
  expect(canGo("yellow")).toBe(false);
  expectTypeOf(canGo).parameters.toEqualTypeOf<[Signal]>();
  expectTypeOf(canGo).returns.toEqualTypeOf<boolean>();
});

test("travel の確認", () => {
  expect(travel(["green", "red"], 1)).toBe("到着");
  expect(travel(["green", "yellow"], 2)).toBe("停止");
  expect(travel(["red", "green"], 1)).toBe("停止");
  expect(travel(["green"], 2)).toBe("移動中");
  expect(travel([], 0)).toBe("到着");
  expectTypeOf(travel).toEqualTypeOf<
    (signals: readonly Signal[], target: number) => "到着" | "停止" | "移動中"
  >();
});
