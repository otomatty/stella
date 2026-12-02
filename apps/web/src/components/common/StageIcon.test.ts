import { describe, expect, it } from "vitest";

import { mapNodeIconSource, pickStageIconUrl } from "./StageIcon";

const urls = new Map([["a", "blob:a"]]);

describe("pickStageIconUrl", () => {
  it("取得済みのアイコンを ID で引く (詳細・検索は星のデータを持たない)", () => {
    expect(pickStageIconUrl(urls, { id: "a" })).toBe("blob:a");
    expect(pickStageIconUrl(urls, { id: "b" })).toBeNull();
  });

  it("霧の先には出さない", () => {
    expect(pickStageIconUrl(urls, { id: "a", visibility: "edge" })).toBeNull();
  });

  it("has_icon の無くなった星には、取得済みのアイコンがあっても出さない", () => {
    // 開発者表示を切ったあとのロック中の星・前提の免除を外されて再びロックされた星。
    expect(pickStageIconUrl(urls, mapNodeIconSource({ id: "a", visibility: "full" }))).toBeNull();
    expect(
      pickStageIconUrl(urls, mapNodeIconSource({ id: "a", visibility: "full", has_icon: true })),
    ).toBe("blob:a");
  });
});
