// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { addressText, deliveryLabel } from "../src/q02-13-address-text";
test("問13 addressText", () => {
  expect(addressText({ city: "渋谷区", building: "渋谷ビル" })).toBe("渋谷区 渋谷ビル");
  expect(addressText({ city: "新宿区" })).toBe("新宿区");
  expectTypeOf(addressText).parameters.toEqualTypeOf<[{ city: string; building?: string }]>();
  expectTypeOf(addressText).returns.toEqualTypeOf<string>();
});

test("deliveryLabel の確認", () => {
  expect(deliveryLabel({ city: "京都", building: "A棟" }, " 空 ")).toBe("空宛 京都 A棟");
  expect(deliveryLabel({ city: "京都" })).toBe("ご担当者宛 京都");
  expect(deliveryLabel({ city: "大阪" }, " ")).toBe("ご担当者宛 大阪");
  expectTypeOf(deliveryLabel).toEqualTypeOf<
    (address: { city: string; building?: string }, contact?: string) => string
  >();
});
