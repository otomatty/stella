// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { summaryText, type Student, makeReport } from "../src/q10-20-summary-text";
test("問20 summaryText", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  expect(summaryText(list)).toBe("人数 3、平均 78.3、最高 佐藤（95）");
  expect(summaryText([])).toBe("人数 0");
  expectTypeOf(summaryText).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(summaryText).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(
    summaryText(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
    ),
  ).toBe("人数 3、平均 80.0、最高 海（90）");
  expect(summaryText([{ name: "星", grade: 2, score: 0 }])).toBe("人数 1、平均 0.0、最高 星（0）");
});

test("makeReport の確認", () => {
  expectTypeOf(makeReport).toEqualTypeOf<
    (
      options: { border?: number; grade?: number },
      onInvalid: (x: unknown) => void,
    ) => (...rows: unknown[]) => string
  >();
  const bad: unknown[] = [];
  const report = makeReport({ grade: 1 }, (x) => {
    bad.push(x);
  });
  const all = makeReport({ border: 0 }, (x) => {
    bad.push(x);
  });
  expect(
    report(null, { name: "空", grade: 1, score: 60 }, { name: "海", grade: 2, score: 90 }),
  ).toBe("人数 1、平均 60.0、最高 空（60）");
  expect(report({ name: "山", grade: 1, score: 90 }, { name: "X", grade: 1, score: "99" })).toBe(
    "人数 2、平均 75.0、最高 山（90）",
  );
  expect(all()).toBe("人数 0");
  expect(all({ name: "星", grade: 2, score: 0 })).toBe("人数 1、平均 0.0、最高 星（0）");
  expect(bad).toStrictEqual([null, { name: "X", grade: 1, score: "99" }]);
});
