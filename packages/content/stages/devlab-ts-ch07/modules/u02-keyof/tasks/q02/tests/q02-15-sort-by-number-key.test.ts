// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sortByNumberKey, type User } from "../src/q02-15-sort-by-number-key";
test("問15 sortByNumberKey", () => {
  const users: User[] = [
    { id: 2, name: "佐藤", email: "s@example.com", age: 41 },
    { id: 1, name: "山田", email: "y@example.com", age: 30 },
  ];
  expect(sortByNumberKey(users, "age").map((u) => u.name)).toEqual(["山田", "佐藤"]);
  expect(sortByNumberKey(users, "id").map((u) => u.id)).toEqual([1, 2]);
  expectTypeOf(sortByNumberKey).parameters.toEqualTypeOf<[readonly User[], "id" | "age"]>();
  expectTypeOf(sortByNumberKey).returns.toEqualTypeOf<User[]>();
});

test("境界と組み合わせ", () => {
  const xs = Object.freeze([
    { id: 6, name: "海", age: 3, email: "b" },
    { id: 7, name: "空", age: 0, email: "a" },
    { id: 5, name: "水", age: 3, email: "b" },
  ]);
  expect(sortByNumberKey(xs, "age").map((x) => x.id)).toStrictEqual([7, 6, 5]);
  expect(sortByNumberKey(xs, "id").map((x) => x.age)).toStrictEqual([3, 3, 0]);
  expect(sortByNumberKey(xs, "age")).not.toBe(xs);
});
