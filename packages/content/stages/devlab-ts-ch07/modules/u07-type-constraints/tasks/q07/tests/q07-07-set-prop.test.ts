// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { setProp } from "../src/q07-07-set-prop";
test("問7 setProp", () => {
  const user = { name: "山田", age: 30 };
  expect(setProp(user, "age", 31)).toEqual({ name: "山田", age: 31 });
  expect(user.age).toBe(30);
  const call = () => {
    // @ts-expect-error age に文字列は入れられない
    setProp(user, "age", "31");
  };
  expect(typeof call).toBe("function");
});

test("境界と組み合わせ", () => {
  const a: Readonly<{ id: number; active: boolean }> = Object.freeze({ id: 1, active: true });
  expect(setProp(a, "active", false)).toStrictEqual({ id: 1, active: false });
  expect(setProp({ name: "海" }, "name", "")).toStrictEqual({ name: "" });
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(setProp).toEqualTypeOf<<T, K extends keyof T>(obj: T, key: K, value: T[K]) => T>();
  expectTypeOf(setProp<{ id: number; name: string }, "name">).returns.toEqualTypeOf<{
    id: number;
    name: string;
  }>();
  expectTypeOf(setProp<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<{
    id: number;
    active: boolean;
  }>();
});
