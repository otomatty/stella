// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countByStatus, type Status, progress } from "../src/q07-19-count-by-status";
test("問19 countByStatus", () => {
  expect(countByStatus(["todo", "done", "done"])).toEqual({ todo: 1, doing: 0, done: 2 });
  expect(countByStatus([])).toEqual({ todo: 0, doing: 0, done: 0 });
  expectTypeOf(countByStatus).parameters.toEqualTypeOf<[readonly Status[]]>();
  expectTypeOf(countByStatus).returns.toEqualTypeOf<{
    todo: number;
    doing: number;
    done: number;
  }>();
});

test("progress の確認", () => {
  expect(
    progress([
      { ok: true, value: "done" },
      { ok: false, error: "e" },
      { ok: true, value: "doing" },
      { ok: true, value: "done" },
    ]),
  ).toStrictEqual({ completed: 67, errors: ["e"] });
  expect(
    progress([
      { ok: false, error: "最初" },
      { ok: false, error: "次" },
    ]),
  ).toStrictEqual({ completed: 0, errors: ["最初", "次"] });
  expect(progress([])).toStrictEqual({ completed: 0, errors: [] });
  expectTypeOf(progress).toEqualTypeOf<
    (items: readonly ({ ok: true; value: Status } | { ok: false; error: string })[]) => {
      completed: number;
      errors: string[];
    }
  >();
});
