import { describe, expect, it } from "vitest";

import type { SkillMapStageNode } from "@/lib/skill-map-api";

import { describeStar, hasStarActions, labelOf } from "./star-detail";

const node = (over: Partial<SkillMapStageNode> = {}): SkillMapStageNode => ({
  id: "s1",
  state: "unlocked",
  visibility: "full",
  title: "SQL 入門",
  ...over,
});

describe("飛び級テストのボタン", () => {
  it("表示範囲内のロック中のステージで挑戦できる", () => {
    const actions = describe1({ state: "locked", placement: { available: true } }).actions;
    expect(actions.placement).toEqual({ label: "飛び級テストに挑戦", disabled: false });
    expect(hasStarActions(actions)).toBe(true);
  });

  it("クイズに合格済みなら続きから受けられる", () => {
    const { actions } = describe1({
      state: "locked",
      placement: { available: true, in_progress: true },
    });
    expect(actions.placement).toEqual({ label: "飛び級テストの続き", disabled: false });
  });

  it("待ち時間中は再受験時刻を表示して押せない", () => {
    const { actions } = describe1({
      state: "locked",
      placement: { available: false, retry_at: "2026-12-04T23:04:00Z" },
    });
    expect(actions.placement).toEqual({ label: "12月5日 8:04 から再受験できます", disabled: true });
    expect(hasStarActions(actions)).toBe(true);
  });

  it("対象外のステージでは飛び級テストを表示しない", () => {
    const placement = { available: true };
    expect(describe1({ state: "locked" }).actions.placement).toBeUndefined();
    expect(
      describe1({ state: "locked", placement: { available: false } }).actions.placement,
    ).toBeUndefined();
    expect(describe1({ state: "unlocked", placement }).actions.placement).toBeUndefined();
    for (const visibility of ["fog", "edge", "hidden"] as const) {
      expect(
        describe1({ visibility, state: "locked", placement }, { revealDev: true }).actions
          .placement,
      ).toBeUndefined();
    }
  });
});

const describe1 = (
  over: Partial<SkillMapStageNode> = {},
  opts: { isActive?: boolean; revealDev?: boolean } = {},
) =>
  describeStar({
    node: node(over),
    isActive: opts.isActive ?? false,
    revealDev: opts.revealDev ?? false,
  });

describe("labelOf", () => {
  it("タイトル → テーマ名 → 伏せ字 の順に落ちる", () => {
    expect(labelOf(node())).toBe("SQL 入門");
    expect(labelOf(node({ title: undefined, theme: "サーバーとデータの基盤" }))).toBe(
      "サーバーとデータの基盤",
    );
    expect(labelOf(node({ title: undefined, theme: undefined }))).toBe("？？？");
  });
});

describe("describeStar の状態語", () => {
  it("霧の星は「まだ見えない」、開発者モードでは開発者表示に変わる", () => {
    expect(describe1({ visibility: "fog", state: "locked" }).stateText).toBe("まだ見えない");
    expect(describe1({ visibility: "fog", state: "locked" }, { revealDev: true }).stateText).toBe(
      "まだ先（開発者表示）",
    );
  });

  it("クリア / 進行中 / 未解放 / 解放済みを言い分ける", () => {
    expect(describe1({ state: "cleared" }).stateText).toBe("完了済み");
    expect(describe1({}, { isActive: true }).stateText).toBe("進行中");
    expect(describe1({ state: "locked" }).stateText).toBe("未解放");
    expect(describe1({}).stateText).toBe("解放済み");
  });

  it("ぼかしは霧とロックの星 (開発者モードでは外れる)", () => {
    expect(describe1({ visibility: "fog" }).obscured).toBe(true);
    expect(describe1({ visibility: "fog" }, { revealDev: true }).obscured).toBe(false);
    expect(describe1({}).obscured).toBe(false);
    expect(describe1({ state: "locked" }).obscured).toBe(true);
    expect(describe1({ state: "locked" }, { revealDev: true }).obscured).toBe(false);
  });
});

describe("describeStar の本文", () => {
  it("霧の星は中身を語らない (can_do があっても予告だけ)", () => {
    expect(describe1({ visibility: "fog", can_do: "SQL が書ける" }).body).toEqual({ kind: "fog" });
  });

  it("ロック星には解放条件だけを出す", () => {
    expect(describe1({ state: "locked", lock_reasons: ["ITのきほん", "Git 入門"] }).body).toEqual({
      kind: "lock",
      reasons: ["ITのきほん", "Git 入門"],
      text: "ITのきほん / Git 入門 を完了すると開きます",
    });
  });

  it("解放条件の名前が無ければ一般文に落ちる", () => {
    expect(describe1({ state: "locked" }).body).toEqual({
      kind: "lock",
      reasons: [],
      text: "前提のステージを完了すると開きます",
    });
  });

  it("解放済みは到達説明、無ければ本文なし", () => {
    expect(describe1({ can_do: "SQL が書ける" }).body).toEqual({
      kind: "can-do",
      text: "SQL が書ける",
    });
    expect(describe1({}).body).toEqual({ kind: "none" });
  });
});

describe("describeStar のボタン", () => {
  it("霧の星には何も出さない", () => {
    expect(describe1({ visibility: "fog", enrolled: true }).actions).toEqual({
      resume: false,
      start: false,
      openStage: false,
      clearedNote: false,
    });
  });

  it("霧より先の段にも何も出さない", () => {
    for (const visibility of ["edge", "hidden"] as const) {
      expect(describe1({ visibility, enrolled: true }).actions).toEqual({
        resume: false,
        start: false,
        openStage: false,
        clearedNote: false,
      });
    }
  });

  it("ロック星にはボタンを出さない", () => {
    expect(describe1({ state: "locked", enrolled: true }).actions).toEqual({
      resume: false,
      start: false,
      openStage: false,
      clearedNote: false,
    });
  });

  it("受講済みで現在地でない星には「続きから」とレッスン一覧を出す", () => {
    expect(describe1({ enrolled: true }).actions).toEqual({
      resume: true,
      start: false,
      openStage: true,
      clearedNote: false,
    });
    expect(describe1({ enrolled: false }).actions).toEqual({
      resume: false,
      start: true,
      openStage: false,
      clearedNote: false,
    });
  });

  it("進行中の星は着手の代わりに「続きから」を出す", () => {
    const active = describe1({ enrolled: true }, { isActive: true }).actions;
    expect(active.resume).toBe(true);
    expect(active.start).toBe(false);
    expect(active.openStage).toBe(true);
  });

  it("修了済みには着手の導線を出さず、読み返しのレッスン一覧だけ残す", () => {
    const cleared = describe1({ state: "cleared", enrolled: true }).actions;
    expect(cleared).toEqual({
      resume: false,
      start: false,
      openStage: true,
      clearedNote: true,
    });
  });
});
