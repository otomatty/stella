// このファイルは書き換えないでください
import source from "../src/q02-20-priority-weight.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priorityWeight, nextJob } from "../src/q02-20-priority-weight";
test("問20 priorityWeight", () => {
  expect(priorityWeight("high")).toBe(3);
  expect(priorityWeight("middle")).toBe(2);
  expect(priorityWeight("low")).toBe(1);
  expectTypeOf(priorityWeight).parameters.toEqualTypeOf<["high" | "middle" | "low"]>();
  expectTypeOf(priorityWeight).returns.toEqualTypeOf<number>();
});

test("nextJob の確認", () => {
  expect(
    nextJob(
      [
        { title: "A", priority: "high", dueHour: 10, done: false },
        { title: "B", priority: "low", dueHour: 9, done: false },
      ],
      10,
    ),
  ).toBe("B");
  expect(
    nextJob(
      [
        { title: "A", priority: "high", dueHour: 12, done: false },
        { title: "B", priority: "middle", dueHour: 10, done: false },
      ],
      10,
    ),
  ).toBe("A");
  expect(
    nextJob(
      [
        { title: "済", priority: "high", dueHour: 1, done: true },
        { title: "先", priority: "low", dueHour: 20, done: false },
        { title: "後", priority: "low", dueHour: 20, done: false },
      ],
      12,
    ),
  ).toBe("先");
  expect(nextJob([], 9)).toBe(null);
  expectTypeOf(nextJob).toEqualTypeOf<
    (
      jobs: readonly {
        title: string;
        priority: "high" | "middle" | "low";
        dueHour: number;
        done: boolean;
      }[],
      now: number,
    ) => string | null
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["priorityWeight"]) {
    const fn = declaration(source, name);
    const params = nodes(fn.params, "Identifier").map((id) => id.name);
    const switches = nodes(fn.body, "SwitchStatement");
    expect(
      switches.some(
        (s) =>
          nodes(s.discriminant, "Identifier").some((id) => params.includes(id.name)) &&
          nodes(s.cases, "SwitchCase").filter((c) => c.test !== null).length >= 2,
      ),
      name,
    ).toBe(true);
  }
});
