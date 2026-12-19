import { describe, expect, expectTypeOf, test } from "vitest";
import { type User, displayName, hasNickname, updateProfile } from "../src/q02-optional-readonly";

describe("User", () => {
  test("User の型", () => {
    expectTypeOf<User>().toEqualTypeOf<{ readonly id: number; name: string; nickname?: string }>();
  });

  test("id は書き換えられない", () => {
    const user: User = { id: 1, name: "山田太郎" };
    void (() => {
      // @ts-expect-error id は readonly なので代入できない
      user.id = 2;
    });
    user.name = "山田次郎";
    expect(user.name).toBe("山田次郎");
  });
});

describe("displayName", () => {
  test("nickname があれば nickname を返す", () => {
    expect(displayName({ id: 1, name: "山田太郎", nickname: "たろう" })).toBe("たろう");
  });

  test("nickname がなければ name を返す", () => {
    expect(displayName({ id: 2, name: "佐藤花子" })).toBe("佐藤花子");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(displayName).parameters.toEqualTypeOf<[User]>();
    expectTypeOf(displayName).returns.toEqualTypeOf<string>();
  });
});

describe("hasNickname", () => {
  test("nickname の有無を返す", () => {
    expect(hasNickname({ id: 1, name: "山田太郎", nickname: "たろう" })).toBe(true);
    expect(hasNickname({ id: 2, name: "佐藤花子" })).toBe(false);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(hasNickname).parameters.toEqualTypeOf<[User]>();
    expectTypeOf(hasNickname).returns.toEqualTypeOf<boolean>();
  });
});

test("updateProfile の確認", () => {
  expect(updateProfile({ id: 0, name: "A", nickname: "B" }, { name: " C " })).toStrictEqual({
    id: 0,
    name: "C",
    nickname: "B",
  });
  expect(updateProfile({ id: 2, name: "山", nickname: "川" }, { nickname: " " })).toStrictEqual({
    id: 2,
    name: "山",
  });
  expect(() => updateProfile({ id: 1, name: "空" }, { name: " " })).toThrow(Error);
  expect(updateProfile({ id: 3, name: "月" }, { nickname: " 星 " })).toStrictEqual({
    id: 3,
    name: "月",
    nickname: "星",
  });
  expectTypeOf(updateProfile).toEqualTypeOf<
    (user: User, changes: { name?: string; nickname?: string }) => User
  >();
  const u = Object.freeze({ id: 1, name: "空", nickname: "そら" });
  const same = updateProfile(u, {});
  expect(same).not.toBe(u);
  expect(same).toStrictEqual(u);
  const removed = updateProfile(u, { nickname: "" });
  expect(hasNickname(removed)).toBe(false);
  expect(displayName(removed)).toBe("空");
  expect(displayName({ id: 1, name: "空", nickname: "" })).toBe("");
});
