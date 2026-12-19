import { describe, expect, expectTypeOf, test } from "vitest";
import { getProperty, longest, pluck, withId, labelRows } from "../src/q07-constraints";

const user = { name: "山田", age: 30 };

describe("getProperty", () => {
  test("プロパティの値を返す", () => {
    expect(getProperty(user, "age")).toBe(30);
    expect(getProperty(user, "name")).toBe("山田");
  });

  test("戻り値の型はそのプロパティの型", () => {
    expectTypeOf(getProperty(user, "age")).toEqualTypeOf<number>();
    expectTypeOf(getProperty(user, "name")).toEqualTypeOf<string>();
  });

  test("ないプロパティ名は渡せない", () => {
    const call = () => {
      // @ts-expect-error email は user のプロパティではない
      getProperty(user, "email");
    };
    expect(typeof call).toBe("function");
  });
});

describe("longest", () => {
  test("長い方を返す", () => {
    expect(longest("abc", "de")).toBe("abc");
    expect(longest([1, 2], [3])).toEqual([1, 2]);
    expect(longest("ab", "cd")).toBe("ab");
  });

  test("戻り値の型は渡した型", () => {
    const a = user.name;
    expectTypeOf(longest(a, a)).toEqualTypeOf<string>();
    const list = [1, 2];
    expectTypeOf(longest(list, list)).toEqualTypeOf<number[]>();
  });

  test("length のない値は渡せない", () => {
    const call = () => {
      // @ts-expect-error 数値には length がない
      longest(1, 2);
    };
    expect(typeof call).toBe("function");
  });
});

describe("pluck", () => {
  test("key の値を並べる", () => {
    expect(pluck([{ id: 1 }, { id: 2 }], "id")).toEqual([1, 2]);
    expect(pluck([user], "name")).toEqual(["山田"]);
  });

  test("戻り値の型", () => {
    expectTypeOf(pluck([user], "age")).toEqualTypeOf<number[]>();
    expectTypeOf(pluck([user], "name")).toEqualTypeOf<string[]>();
  });
});

describe("withId", () => {
  test("id を足した新しいオブジェクト", () => {
    const result = withId(user, 7);
    expect(result).toEqual({ name: "山田", age: 30, id: 7 });
    expect(result).not.toBe(user);
  });

  test("戻り値の型", () => {
    expectTypeOf(withId(user, 7)).toEqualTypeOf<{ name: string; age: number } & { id: number }>();
  });

  test("オブジェクト以外は渡せない", () => {
    const call = () => {
      // @ts-expect-error 文字列はオブジェクトではない
      withId("山田", 7);
    };
    expect(typeof call).toBe("function");
  });
});

test("labelRows の確認", () => {
  expect(
    labelRows(Object.freeze([{ n: 1 }, { n: 0 }, { n: 3 }]), "n", 8, (x) => x > 0),
  ).toStrictEqual({
    rows: [
      { n: 1, id: 8 },
      { n: 3, id: 9 },
    ],
    values: [1, 3],
  });
  expect(labelRows([{ s: "" }], "s", 0, (s) => s === "")).toStrictEqual({
    rows: [{ s: "", id: 0 }],
    values: [""],
  });
  expect(labelRows([{ ok: true }], "ok", 2, (x) => !x)).toStrictEqual({ rows: [], values: [] });
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(getProperty).toEqualTypeOf<<T, K extends keyof T>(obj: T, key: K) => T[K]>();
  expectTypeOf(getProperty<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    { id: number; name: string }["name"]
  >();
  expectTypeOf(getProperty<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    { id: number; active: boolean }["active"]
  >();
  expectTypeOf(longest).toEqualTypeOf<<T extends { length: number }>(a: T, b: T) => T>();
  expectTypeOf(longest<string>).returns.toEqualTypeOf<string>();
  expectTypeOf(longest<{ length: number; id: number }>).returns.toEqualTypeOf<{
    length: number;
    id: number;
  }>();
  expectTypeOf(pluck).toEqualTypeOf<
    <T, K extends keyof T>(items: readonly T[], key: K) => T[K][]
  >();
  expectTypeOf(pluck<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    { id: number; name: string }["name"][]
  >();
  expectTypeOf(pluck<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    { id: number; active: boolean }["active"][]
  >();
  expectTypeOf(withId).toEqualTypeOf<
    <T extends object>(value: T, id: number) => T & { id: number }
  >();
  expectTypeOf(withId<{ label: string }>).returns.toEqualTypeOf<
    { label: string } & { id: number }
  >();
  expectTypeOf(withId<{ ok: boolean }>).returns.toEqualTypeOf<{ ok: boolean } & { id: number }>();
  expectTypeOf(labelRows).toEqualTypeOf<
    <T extends object, K extends keyof T>(
      rows: readonly T[],
      key: K,
      start: number,
      select: (value: T[K]) => boolean,
    ) => { rows: (T & { id: number })[]; values: T[K][] }
  >();
  expectTypeOf(labelRows<{ name: string }, "name">).returns.toEqualTypeOf<{
    rows: ({ name: string } & { id: number })[];
    values: { name: string }["name"][];
  }>();
  expectTypeOf(labelRows<{ ok: boolean }, "ok">).returns.toEqualTypeOf<{
    rows: ({ ok: boolean } & { id: number })[];
    values: { ok: boolean }["ok"][];
  }>();
});
