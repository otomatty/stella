// このファイルは書き換えないでください
import source from "../src/q02-18-unique-by-id.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { uniqueById, type User, aliases } from "../src/q02-18-unique-by-id";
test("問18 uniqueById", () => {
  const users: User[] = [
    { id: 1, name: "山田" },
    { id: 2, name: "佐藤" },
    { id: 1, name: "山田（重複）" },
  ];
  expect(uniqueById(users).map((u) => u.name)).toEqual(["山田", "佐藤"]);
  expectTypeOf(uniqueById).parameters.toEqualTypeOf<[User[]]>();
  expectTypeOf(uniqueById).returns.toEqualTypeOf<User[]>();
});

test("aliases の確認", () => {
  expectTypeOf(aliases).toEqualTypeOf<(users: User[]) => Map<number, string[]>>();
  const people = [
    { id: 2, name: "山" },
    { id: 1, name: "山" },
    { id: 2, name: "海" },
    { id: 2, name: "山" },
  ];
  expect([...aliases(people)]).toStrictEqual([
    [2, ["山", "海"]],
    [1, ["山"]],
  ]);
  expect(people).toHaveLength(4);
  expect(aliases([]).size).toBe(0);
  expect(uniqueById(people)[0]).toBe(people[0]);
});

test("Set を使った重複・所属の確認", () => {
  expect(
    nodes(declaration(source, "uniqueById").body, "NewExpression").some((x) =>
      nodes(x.callee, "Identifier").some((i) => i.name === "Set"),
    ),
  ).toBe(true);
});
