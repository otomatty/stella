// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { place, type Place, type Named, registerPlace } from "../src/q06-20-place";
test("問20 place", () => {
  expectTypeOf<Place>().toEqualTypeOf<Named & { lat: number; lng: number }>();
  expect(place("東京駅", 35.68, 139.76)).toEqual({ name: "東京駅", lat: 35.68, lng: 139.76 });
  expectTypeOf(place).parameters.toEqualTypeOf<[string, number, number]>();
  expectTypeOf(place).returns.toEqualTypeOf<Place>();
});

test("registerPlace の確認", () => {
  expect(registerPlace(0, " 岬 ", -90, 180)).toStrictEqual({
    ok: true,
    value: { id: "0", name: "岬", lat: -90, lng: 180 },
  });
  expect(registerPlace(" A ", "山", 0, 0)).toStrictEqual({
    ok: true,
    value: { id: "A", name: "山", lat: 0, lng: 0 },
  });
  expect(registerPlace(" ", "山", null, 0)).toStrictEqual({ ok: false, error: "空欄" });
  expect(registerPlace(1, "山", null, 200)).toStrictEqual({ ok: false, error: "未測定" });
  expect(registerPlace(1, "山", 91, 0)).toStrictEqual({ ok: false, error: "範囲外" });
  expect(registerPlace(1, "山", 0, -181)).toStrictEqual({ ok: false, error: "範囲外" });
  expect(registerPlace(1, "山", NaN, 0)).toStrictEqual({ ok: false, error: "範囲外" });
  expectTypeOf(registerPlace).toEqualTypeOf<
    (
      id: string | number,
      name: string,
      lat: number | null,
      lng: number | null,
    ) =>
      | { ok: true; value: Place & { id: string } }
      | { ok: false; error: "空欄" | "未測定" | "範囲外" }
  >();
});
