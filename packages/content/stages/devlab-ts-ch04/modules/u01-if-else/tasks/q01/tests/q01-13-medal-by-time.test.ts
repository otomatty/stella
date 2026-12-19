// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { medalByTime, bestMedal } from "../src/q01-13-medal-by-time";
test("問13 medalByTime", () => {
  expect(medalByTime(59)).toBe("金");
  expect(medalByTime(75)).toBe("銀");
  expect(medalByTime(119)).toBe("銅");
  expect(medalByTime(120)).toBe("参加賞");
  expectTypeOf(medalByTime).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(medalByTime).returns.toEqualTypeOf<"金" | "銀" | "銅" | "参加賞">();
});

test("bestMedal の確認", () => {
  expect(bestMedal(60, 59)).toBe("金");
  expect(bestMedal(null, 90)).toBe("銅");
  expect(bestMedal(120, null)).toBe("参加賞");
  expect(bestMedal(null, null)).toBe("記録なし");
  expectTypeOf(bestMedal).toEqualTypeOf<(first: number | null, second: number | null) => string>();
});
