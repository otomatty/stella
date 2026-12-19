// このファイルは書き換えないでください
import source from "../src/q01-13-click-handler.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type ClickHandler, labels, handleClick } from "../src/q01-13-click-handler";
test("問13 ClickHandler", () => {
  expectTypeOf<ClickHandler>().toEqualTypeOf<(x: number, y: number) => string>();
});

test("labels の確認", () => {
  expect(
    labels(
      [
        [1, 2],
        [3, 0],
      ],
      handleClick,
    ),
  ).toStrictEqual(["1,2", "3,0"]);
  expect(labels([[3, 4]], (x, y) => String(x * y))).toStrictEqual(["12"]);
  expect(labels([], handleClick)).toStrictEqual([]);
  expectTypeOf(labels).toEqualTypeOf<
    (points: readonly [number, number][], handle: ClickHandler) => string[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsClickHandler = typeOperators(source, "ClickHandler");
  expect(tagsClickHandler, "ClickHandler").toContain("typeof handleClick");
});
