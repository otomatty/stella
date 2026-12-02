import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { Stage } from "@/data/types";
import { useGuidedStages } from "@/hooks/useGuidedStages";
import { StageDetail } from "./StageDetail";

vi.mock("@/hooks/useGuidedStages", () => ({
  useGuidedStages: vi.fn(() => ({ stages: [], error: null, refetch: () => Promise.resolve() })),
}));
const stage: Stage = {
  id: "root",
  title: "開発環境",
  category: "基礎",
  color: "indigo",
  lessonsCount: 0,
  progress: 0,
  sections: [],
};
const render = (id = "root") =>
  renderToStaticMarkup(
    createElement(StageDetail, {
      stage: { ...stage, id },
      currentUserId: "sample-user",
      setPage: vi.fn(),
      onOpenLesson: vi.fn(),
    }),
  );
describe("ステージ詳細", () => {
  it("現在の利用者IDを案内のフックへ渡す", () => {
    render();
    expect(useGuidedStages).toHaveBeenLastCalledWith("sample-user");
  });
  // 到達リスト (最初の教材を読む・VS Code とつなぐ…) はシラバスと課題の行に重なるので、
  // ステージ詳細には出さない (次にやることはホームのガイドが案内する)。
  it("最初のステージでも到達リストを出さず、シラバスを出す", () => {
    const html = render();
    expect(html).not.toContain("STELLA の使い方");
    expect(html).toContain("シラバス");
  });
});
