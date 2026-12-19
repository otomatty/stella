// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { dim, type Light, dimBy } from "../src/q08-08-dim";
test("問8 dim", () => {
  expect(dim({ state: "on", brightness: 80 }, 30)).toEqual({ state: "on", brightness: 50 });
  expect(dim({ state: "on", brightness: 20 }, 30)).toEqual({ state: "off" });
  expect(dim({ state: "off" }, 30)).toEqual({ state: "off" });
  expectTypeOf(dim).parameters.toEqualTypeOf<[Light, number]>();
  expectTypeOf(dim).returns.toEqualTypeOf<Light>();
});

test("dimBy の確認", () => {
  expect(dimBy({ state: "on", brightness: 60 }, [10, 20])).toStrictEqual({
    state: "on",
    brightness: 30,
  });
  expect(dimBy({ state: "on", brightness: 40 }, [10, 30, 1])).toStrictEqual({ state: "off" });
  expect(dimBy({ state: "off" }, [0])).toStrictEqual({ state: "off" });
  expectTypeOf(dimBy).toEqualTypeOf<(light: Light, amounts: readonly number[]) => Light>();
});
