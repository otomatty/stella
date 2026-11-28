import { describe, expect, it } from "vitest";
import type { AdminUserDetailData } from "@/lib/admin-users-api";
import { sortUserStages } from "./user-stage-list";

const stages: AdminUserDetailData["stages"] = [
  {
    stage_id: "first-completed",
    title: "先に修了",
    status: "completed",
    enrolled_at: "2026-11-04T00:00:00Z",
    completed_at: "2026-11-06T00:00:00Z",
    progress_percent: 100,
  },
  {
    stage_id: "current",
    title: "いまのステージ",
    status: "in_progress",
    enrolled_at: "2026-11-01T00:00:00Z",
    completed_at: null,
    progress_percent: 40,
  },
  {
    stage_id: "unknown-completion",
    title: "修了日なし",
    status: "completed",
    enrolled_at: "2026-11-07T00:00:00Z",
    completed_at: null,
    progress_percent: 100,
  },
  {
    stage_id: "middle",
    title: "先の受講登録",
    status: "in_progress",
    enrolled_at: "2026-11-02T00:00:00Z",
    completed_at: null,
    progress_percent: 20,
  },
  {
    stage_id: "last-completed",
    title: "後に修了",
    status: "completed",
    enrolled_at: "2026-11-01T00:00:00Z",
    completed_at: "2026-11-08T00:00:00Z",
    progress_percent: 100,
  },
  {
    stage_id: "newest",
    title: "最近の受講登録",
    status: "in_progress",
    enrolled_at: "2026-11-03T00:00:00Z",
    completed_at: null,
    progress_percent: 1,
  },
];

describe("sortUserStages", () => {
  const ids = (rows: typeof stages) => rows.map((stage) => stage.stage_id);

  it("いまのステージ、ほかの受講中、修了済みの順に並べ、入力を変更しない", () => {
    const originalOrder = ids(stages);
    expect(ids(sortUserStages(stages, "current"))).toEqual([
      "current",
      "newest",
      "middle",
      "last-completed",
      "first-completed",
      "unknown-completion",
    ]);
    expect(ids(stages)).toEqual(originalOrder);
  });

  it.each([null, "missing", "first-completed"])(
    "いまのステージが受講中にない場合も登録日と修了日の新しい順で並べる (%s)",
    (currentStageId) => {
      expect(ids(sortUserStages(stages, currentStageId))).toEqual([
        "newest",
        "middle",
        "current",
        "last-completed",
        "first-completed",
        "unknown-completion",
      ]);
    },
  );
});
