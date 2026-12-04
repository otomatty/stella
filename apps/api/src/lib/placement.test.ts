import { describe, expect, it } from "vitest";
import { placementAllowed, placementAvailability } from "./placement.js";

describe("placementAvailability", () => {
  const finishedAt = new Date("2026-12-04T09:15:00.000Z");
  const now = finishedAt.getTime();

  it("未受験なら受験できる", () => {
    expect(placementAvailability(null, now)).toEqual({ available: true });
  });

  it("コード問題に進んでいれば受験中と分かる", () => {
    expect(placementAvailability({ status: "code", finishedAt: null }, now)).toEqual({
      available: true,
      in_progress: true,
    });
  });

  it("合格済みなら再受験できない", () => {
    expect(placementAvailability({ status: "passed", finishedAt }, now)).toEqual({
      available: false,
    });
  });

  it("不合格から24時間の直前まで再受験時刻を返す", () => {
    const justBeforeRetry = Date.parse("2026-12-05T09:14:59.999Z");
    expect(placementAvailability({ status: "failed", finishedAt }, justBeforeRetry)).toEqual({
      available: false,
      retry_at: "2026-12-05T09:15:00.000Z",
    });
  });

  it.each(["2026-12-05T09:15:00.000Z", "2026-12-05T09:15:00.001Z"])(
    "不合格から24時間が経過したら再受験できる (%s)",
    (retry) => {
      expect(placementAvailability({ status: "failed", finishedAt }, Date.parse(retry))).toEqual({
        available: true,
      });
    },
  );
});

describe("placementAllowed", () => {
  it("開発ラボGは飛び級テストの対象にできない", () => {
    expect(placementAllowed("開発ラボG")).toBe(false);
  });

  it.each(["フロントエンド", "Python"])("通常のカテゴリでは利用できる (%s)", (category) => {
    expect(placementAllowed(category)).toBe(true);
  });
});
