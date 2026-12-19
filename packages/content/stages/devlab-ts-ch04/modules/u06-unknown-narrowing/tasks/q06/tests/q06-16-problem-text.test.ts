// このファイルは書き換えないでください
import source from "../src/q06-16-problem-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { problemText, errorLines } from "../src/q06-16-problem-text";
test("問16 problemText", () => {
  expect(problemText(new Error("失敗"))).toBe("失敗");
  expect(problemText("だめ")).toBe("だめ");
  expect(problemText(1)).toBe("エラー");
  expect(problemText(200)).toBe("OK");
  expect(problemText(201)).toBe("Created");
  expect(problemText(404)).toBe("Not Found");
  expect(problemText(500)).toBe("Internal Server Error");
  expect(problemText("404")).toBe("404");
  expect(problemText(403)).toBe("エラー");
  expect(problemText({ message: "偽" })).toBe("エラー");
  expectTypeOf(problemText).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(problemText).returns.toEqualTypeOf<string>();
});

test("4つのステータスと既定の処理を switch で分ける", () => {
  const body = declaration(source, "problemText").body;
  expect(
    nodes(body, "SwitchStatement").some((choice) => {
      const cases = nodes(choice.cases, "SwitchCase");
      const codes = cases.flatMap((c) => nodes(c.test, "Literal").map((test) => test.value));
      return (
        cases.some((c) => c.test === null) &&
        [200, 201, 404, 500].every((code) => codes.includes(code))
      );
    }),
  ).toBe(true);
});

test("errorLines の確認", () => {
  expect(errorLines([null, new TypeError("型"), "入力", 42])).toStrictEqual([
    "2: 型",
    "3: 入力",
    "4: エラー",
  ]);
  expect(errorLines([undefined, ""])).toStrictEqual(["2: "]);
  expect(errorLines([])).toStrictEqual([]);
  expect(errorLines([404, null, "404", 201, 401])).toStrictEqual([
    "1: Not Found",
    "3: 404",
    "4: Created",
    "5: エラー",
  ]);
  expectTypeOf(errorLines).toEqualTypeOf<(values: readonly unknown[]) => string[]>();
});
