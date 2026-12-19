// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { resultText, type Result, failureLines } from "../src/q05-14-result-text";
test("問14 resultText", () => {
  expect(resultText({ ok: true, value: 3 })).toBe("成功: 3");
  expect(resultText({ ok: false, error: "だめ" })).toBe("失敗: だめ");
  expectTypeOf(resultText).parameters.toEqualTypeOf<[Result]>();
  expectTypeOf(resultText).returns.toEqualTypeOf<string>();
});

test("成功の0と失敗の空文字を表示する", () => {
  expect(resultText({ ok: true, value: 0 })).toBe("成功: 0");
  expect(resultText({ ok: false, error: "" })).toBe("失敗: ");
});

test("failureLines の確認", () => {
  expect(
    failureLines([
      { ok: true, value: 0 },
      { ok: false, error: "再試行" },
    ]),
  ).toStrictEqual(["2 失敗: 再試行"]);
  expect(
    failureLines([
      { ok: false, error: "" },
      { ok: false, error: "後" },
    ]),
  ).toStrictEqual(["1 失敗: ", "2 失敗: 後"]);
  expect(failureLines([])).toStrictEqual([]);
  expectTypeOf(failureLines).toEqualTypeOf<(results: readonly Result[]) => string[]>();
});
