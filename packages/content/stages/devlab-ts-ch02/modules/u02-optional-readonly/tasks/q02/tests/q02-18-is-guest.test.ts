// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isGuest, access } from "../src/q02-18-is-guest";
test("問18 isGuest", () => {
  expect(isGuest({ name: "山田" })).toBe(true);
  expect(isGuest({ name: "佐藤", memberId: 0 })).toBe(false);
  expectTypeOf(isGuest).parameters.toEqualTypeOf<[{ name: string; memberId?: number }]>();
  expectTypeOf(isGuest).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isGuest({ name: "a", memberId: 0 })).toBe(false);
});

test("access の確認", () => {
  expect(access({ name: "空" })).toBe("ゲスト");
  expect(access({ name: "空", memberId: 0 })).toBe("会員");
  expect(access({ name: "空", memberId: 0, enabled: false })).toBe("停止");
  expect(access({ name: " ", enabled: true })).toBe("停止");
  expectTypeOf(access).toEqualTypeOf<
    (user: {
      name: string;
      readonly memberId?: number;
      enabled?: boolean;
    }) => "ゲスト" | "会員" | "停止"
  >();
});
