// このファイルは書き換えないでください
import source from "../src/q02-15-label-with-count.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { labelWithCount, remainingLabel } from "../src/q02-15-label-with-count";
test("問15 labelWithCount", () => {
  expect(labelWithCount("メッセージ", 3)).toBe("メッセージ（3件）");
  expect(labelWithCount("通知", 0)).toBe("通知（0件）");
  expectTypeOf(labelWithCount).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(labelWithCount).returns.toEqualTypeOf<string>();
});

test("1件と4桁の件数", () => {
  expect(labelWithCount("質問", 1)).toBe("質問（1件）");
  expect(labelWithCount("回答", 1024)).toBe("回答（1024件）");
});

test("remainingLabel の確認", () => {
  expect(remainingLabel("課題", 12, 7)).toBe("課題（5件）");
  expect(remainingLabel("提出", 2, 2)).toBe("提出（0件）・完了");
  expect(remainingLabel("提出", 1, 3)).toBe("提出（0件）・完了");
  expectTypeOf(remainingLabel).toEqualTypeOf<
    (label: string, total: number, done: number) => string
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["labelWithCount", "remainingLabel"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
});
