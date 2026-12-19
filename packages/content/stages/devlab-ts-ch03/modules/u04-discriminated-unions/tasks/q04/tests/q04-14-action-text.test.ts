// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { actionText, type UserAction, lastClick } from "../src/q04-14-action-text";
test("問14 actionText", () => {
  expectTypeOf<UserAction>().toEqualTypeOf<
    { kind: "click"; x: number; y: number } | { kind: "key"; key: string }
  >();
  expect(actionText({ kind: "click", x: 10, y: 20 })).toBe("click(10, 20)");
  expect(actionText({ kind: "key", key: "Enter" })).toBe("key(Enter)");
  expectTypeOf(actionText).parameters.toEqualTypeOf<[UserAction]>();
  expectTypeOf(actionText).returns.toEqualTypeOf<string>();
});

test("lastClick の確認", () => {
  expect(
    lastClick([
      { kind: "click", x: 1, y: 2 },
      { kind: "click", x: 0, y: -3 },
      { kind: "key", key: "a" },
    ]),
  ).toBe("click(0, -3)");
  expect(lastClick([{ kind: "key", key: "x" }])).toBeUndefined();
  expect(lastClick([])).toBeUndefined();
  expectTypeOf(lastClick).toEqualTypeOf<(events: readonly UserAction[]) => string | undefined>();
});
