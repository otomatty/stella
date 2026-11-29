import { describe, expect, it } from "vitest";
import type { SkillMapMine, SkillMapStageNode } from "./skill-map-api";
import { optimisticActiveStage, shouldSaveFocus } from "./skill-map-optimistic";

const map: SkillMapMine = {
  stages: [
    { id: "previous", state: "active", visibility: "full", enrolled: true },
    { id: "next", state: "unlocked", visibility: "full", enrolled: false },
    { id: "locked", state: "locked", visibility: "full" },
  ],
  active_stage_id: "previous",
  active_stage_source: "derived",
  continuation_stage_id: "next",
  next_stage_ids: ["next"],
  cleared_count: 0,
  focus_bonus: { streak_days: 0, multiplier: 1, next_tier_days: null, next_multiplier: null },
  generated_at: "2026-11-29T00:00:00Z",
};

describe("shouldSaveFocus", () => {
  const active: SkillMapStageNode = {
    id: "previous",
    state: "active",
    visibility: "full",
    enrolled: true,
  };
  const focus = { node: active, activeStageId: active.id, activeStageSource: "derived" } as const;

  it("導出された現在地は確定し、保存済みの現在地は保存し直さない", () => {
    expect(shouldSaveFocus(focus)).toBe(true);
    expect(shouldSaveFocus({ ...focus, activeStageSource: "chosen" })).toBe(false);
  });

  it("現在地と別の受講済みステージも保存する", () => {
    const node = { ...active, id: "other", state: "unlocked" } as const;
    expect(shouldSaveFocus({ ...focus, node, activeStageSource: "chosen" })).toBe(true);
  });

  it("表示されていて受講登録のある未クリアのステージに限る", () => {
    for (const node of [
      undefined,
      { ...active, visibility: "fog" } as const,
      { ...active, enrolled: false },
      { ...active, state: "locked" } as const,
      { ...active, state: "cleared" } as const,
    ]) {
      expect(shouldSaveFocus({ ...focus, node })).toBe(false);
    }
  });
});

describe("optimisticActiveStage", () => {
  it("選択先を受講中にし、前の現在地を解放済みに戻す", () => {
    const updated = optimisticActiveStage(map, "next");
    expect(updated).toMatchObject({
      active_stage_id: "next",
      active_stage_source: "chosen",
      continuation_stage_id: null,
      stages: [
        { id: "previous", state: "unlocked", enrolled: true },
        { id: "next", state: "active", enrolled: true },
        { id: "locked", state: "locked" },
      ],
    });
    expect(updated?.stages[2]).toBe(map.stages[2]);
    expect(map.stages[0].state).toBe("active");
    expect(map.stages[1].enrolled).toBe(false);
  });

  it("導出された現在地を確定したら別の続きの案内を外す", () => {
    expect(optimisticActiveStage(map, "previous")).toMatchObject({
      active_stage_id: "previous",
      active_stage_source: "chosen",
      continuation_stage_id: null,
    });
  });

  it("解除しても受講登録は残す", () => {
    expect(optimisticActiveStage(map, null)).toMatchObject({
      active_stage_id: null,
      active_stage_source: "chosen",
      continuation_stage_id: null,
      stages: [
        { id: "previous", state: "unlocked", enrolled: true },
        { id: "next", state: "unlocked", enrolled: false },
        { id: "locked", state: "locked" },
      ],
    });
  });

  it("地図や選択先がなければそのまま返す", () => {
    expect(optimisticActiveStage(null, "next")).toBeNull();
    expect(optimisticActiveStage(map, "missing")).toBe(map);
    expect(optimisticActiveStage(map, "locked")).toBe(map);
  });
});
