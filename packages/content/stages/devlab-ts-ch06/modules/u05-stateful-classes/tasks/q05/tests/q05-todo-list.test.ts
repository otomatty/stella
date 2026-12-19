import source from "../src/q05-todo-list.ts?raw";
import { contract, concrete } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import {
  type Filter,
  type Todo,
  TodoList,
  type TodoReader,
  LoggedList,
  pendingTitles,
} from "../src/q05-todo-list";

const sample = (): TodoList => {
  const list = new TodoList();
  list.add("買い物");
  list.add("掃除");
  list.add("洗濯");
  list.complete(2);
  return list;
};

describe("TodoList", () => {
  test("add は id を順に振る", () => {
    const list = new TodoList();
    expect(list.add(" 買い物 ")).toEqual({ id: 1, title: "買い物", done: false });
    expect(list.add("掃除")).toEqual({ id: 2, title: "掃除", done: false });
  });

  test("空のタイトルは Error", () => {
    expect(() => new TodoList().add("   ")).toThrow("タイトルを入力してください");
  });

  test("complete と絞り込み", () => {
    const list = sample();
    expect(list.list().map((t) => t.title)).toEqual(["買い物", "掃除", "洗濯"]);
    expect(list.list("active").map((t) => t.id)).toEqual([1, 3]);
    expect(list.list("done").map((t) => t.id)).toEqual([2]);
  });

  test("remove", () => {
    const list = sample();
    list.remove(1);
    expect(list.list().map((t) => t.id)).toEqual([2, 3]);
    expect(list.add("料理").id).toBe(4);
  });

  test("見つからなければ Error", () => {
    const list = sample();
    expect(() => {
      list.complete(99);
    }).toThrow("ToDo がありません: 99");
    expect(() => {
      list.remove(99);
    }).toThrow("ToDo がありません: 99");
  });

  test("count", () => {
    expect(sample().count()).toEqual({ all: 3, active: 2, done: 1 });
    expect(new TodoList().count()).toEqual({ all: 0, active: 0, done: 0 });
  });

  test("list はコピーを返す", () => {
    const list = sample();
    const copied = list.list();
    copied.pop();
    const first = copied[0];
    if (first !== undefined) {
      first.done = true;
    }
    expect(list.count()).toEqual({ all: 3, active: 2, done: 1 });
  });

  test("ToDo の配列は外から見えない", () => {
    // @ts-expect-error ToDo の配列は private
    expectTypeOf<TodoList>().toHaveProperty("todos");
  });

  test("型", () => {
    expectTypeOf<TodoList["add"]>().toEqualTypeOf<(title: string) => Todo>();
    expectTypeOf<TodoList["complete"]>().toEqualTypeOf<(id: number) => void>();
    expectTypeOf<TodoList["remove"]>().toEqualTypeOf<(id: number) => void>();
    expectTypeOf<TodoList["list"]>().toEqualTypeOf<(filter?: Filter) => Todo[]>();
    expectTypeOf<TodoList["count"]>().toEqualTypeOf<
      () => { all: number; active: number; done: number }
    >();
  });
});

test("pendingTitles の確認", () => {
  expectTypeOf(pendingTitles).toEqualTypeOf<
    (reader: TodoReader, accept: (s: string) => boolean) => string[]
  >();
  const log = new LoggedList();
  expect(log).toBeInstanceOf(TodoList);
  const first = log.add(" A ");
  first.title = "X";
  log.add("B");
  log.add("C");
  log.complete(2);
  log.complete(2);
  expect(() => {
    log.complete(99);
  }).toThrow("ToDo がありません: 99");
  expect(pendingTitles(log, (s) => s !== "C")).toStrictEqual(["A"]);
  log.remove(2);
  log.history().push(42);
  log.complete(1);
  expect(log.history()).toStrictEqual([2, 1]);
  expect(log.add("D").id).toBe(4);
  expect(
    pendingTitles(
      { list: (f) => (f === "active" ? [{ id: 7, title: "独自", done: false }] : []) },
      () => true,
    ),
  ).toStrictEqual(["独自"]);
  expect(new LoggedList().history()).toStrictEqual([]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "TodoList").privateFields).toBeGreaterThan(0);
  expect(contract(source, "TodoReader")).toBe(true);
  expect(concrete(source, "TodoList").interfaces).toContain("TodoReader");
  expect(concrete(source, "LoggedList").parent).toBe("TodoList");
});
