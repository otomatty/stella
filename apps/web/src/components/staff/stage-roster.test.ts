import { describe, expect, it } from "vitest";

import {
  composeRosterRows,
  formatRosterChangeSummary,
  formatStageGrantSavedMessage,
  rosterChangeCount,
  rosterDiff,
  setRosterAssigned,
  stageGrantRoleLabel,
  stageGrantDescendantSaveState,
  toggleVisibleAssignments,
  visibleAssignmentState,
  type RosterLocalFilter,
  type StageRosterPending,
  type StageRosterRow,
} from "./stage-roster";

function row(partial: Partial<StageRosterRow> & Pick<StageRosterRow, "id">): StageRosterRow {
  return {
    display_name: partial.id,
    email: null,
    selectable: true,
    assigned: false,
    sources: { manual: partial.assigned ?? false, groups: [] },
    unlocked_by_skill_check: false,
    prerequisites_cleared: false,
    prerequisite_status: "none",
    ...partial,
  };
}

const openFilter: RosterLocalFilter = {
  q: "",
  status: "all",
  prereq: "all",
};

describe("割り当ての差分", () => {
  it("追加を取り消すと未保存の変更が消える", () => {
    const ada = row({ id: "ada" });
    const added = setRosterAssigned(new Map(), ada, true);
    const cancelled = setRosterAssigned(added, ada, false);
    expect(cancelled.size).toBe(0);
    expect(formatRosterChangeSummary(rosterDiff(cancelled))).toBe("変更はありません");
  });

  it("割り当てを外してから元の状態に戻せる", () => {
    const ada = row({ id: "ada", assigned: true });
    const pending = setRosterAssigned(new Map(), ada, false);
    expect(rosterDiff(pending)).toEqual({ add: [], remove: ["ada"] });
    const again = setRosterAssigned(pending, ada, true);
    expect(again.size).toBe(0);
  });

  it("新しい割り当ては追加の差分になる", () => {
    const ken = row({ id: "ken", display_name: "佐藤" });
    const pending = setRosterAssigned(new Map(), ken, true);
    expect(rosterDiff(pending)).toEqual({
      add: ["ken"],
      remove: [],
    });
    const diff = rosterDiff(pending);
    expect(rosterChangeCount(diff)).toBe(1);
    expect(formatRosterChangeSummary(diff)).toBe("変更 1 件: 追加 1 人");
    expect(setRosterAssigned(pending, ken, false).size).toBe(0);
  });

  it("2 人を追加して 1 人を外すと変更は 3 件", () => {
    const added = row({ id: "added", display_name: "追加" });
    const also = row({ id: "also", display_name: "もう一人" });
    const removed = row({ id: "removed", display_name: "外す", assigned: true });
    let pending = setRosterAssigned(new Map(), added, true);
    pending = setRosterAssigned(pending, also, true);
    pending = setRosterAssigned(pending, removed, false);
    const diff = rosterDiff(pending);
    expect(diff).toEqual({
      add: ["added", "also"],
      remove: ["removed"],
    });
    expect(rosterChangeCount(diff)).toBe(3);
    expect(formatRosterChangeSummary(diff)).toBe("変更 3 件: 追加 2 人 · 外す 1 人");
  });

  it("無効で未割り当ての人は割り当てられず、割り当て済みなら外せる", () => {
    const disabled = row({ id: "old", selectable: false });
    expect(setRosterAssigned(new Map(), disabled, true).size).toBe(0);
    const assigned = row({ id: "old", selectable: false, assigned: true });
    expect(rosterDiff(setRosterAssigned(new Map(), assigned, false)).remove).toEqual(["old"]);
  });

  it.each([{ prerequisites_cleared: true }, { unlocked_by_skill_check: true }])(
    "前提と腕試しの状態 %j にかかわらず割り当てを変えられる",
    (progress) => {
      const learner = row({ id: "ada", ...progress });
      const pending = setRosterAssigned(new Map(), learner, true);
      expect(rosterDiff(pending)).toEqual({ add: ["ada"], remove: [] });
      expect(pending.get("ada")?.row).toEqual(learner);
    },
  );
});

describe("グループ経由の割り当て", () => {
  const groups = [{ id: "group-id", name: "グループ" }];
  const grouped = row({ id: "grouped", assigned: true, sources: { manual: false, groups } });
  const mixed = row({ id: "mixed", assigned: true, sources: { manual: true, groups } });

  it("グループのみの行は個別にも一括でも外せず", () => {
    const pending: StageRosterPending = new Map();
    expect(setRosterAssigned(pending, grouped, false)).toBe(pending);
    expect(visibleAssignmentState([grouped], pending).disabled).toBe(true);
    expect(toggleVisibleAssignments(pending, [grouped])).toBe(pending);
  });

  it("手動とグループの両方で割り当てられた人は手動分だけ外せる", () => {
    const removed = setRosterAssigned(new Map(), mixed, false);
    expect(rosterDiff(removed)).toEqual({ add: [], remove: ["mixed"] });
    const [view] = composeRosterRows({
      loaded: [mixed],
      pending: removed,
      changesOnly: false,
      filter: openFilter,
    });
    expect(view).toMatchObject({ assigned: true, assignmentChecked: false, marks: ["外す"] });
  });

  it("一括で手動分だけ外せて、変更は取り消せる", () => {
    const pending = toggleVisibleAssignments(new Map(), [grouped, mixed]);
    expect(rosterDiff(pending)).toEqual({ add: [], remove: ["mixed"] });
    const views = composeRosterRows({
      loaded: [grouped, mixed],
      pending,
      changesOnly: false,
      filter: openFilter,
    });
    expect(views).toMatchObject([
      { assigned: true, assignmentChecked: true, canAssign: false },
      { assigned: true, assignmentChecked: false, canAssign: true, marks: ["外す"] },
    ]);
    expect(toggleVisibleAssignments(pending, [grouped, mixed]).size).toBe(0);
  });
});

describe("表示中の全員", () => {
  const rows = [
    row({ id: "a", display_name: "あ" }),
    row({ id: "b", display_name: "い", assigned: true }),
    row({ id: "c", display_name: "う", selectable: false }),
    row({ id: "d", display_name: "え", selectable: false, assigned: true }),
  ];

  it("押せる行が揃っていなければ割り当て、揃っていれば外す", () => {
    const assigned = toggleVisibleAssignments(new Map(), rows);
    expect(rosterDiff(assigned)).toEqual({
      add: ["a"],
      remove: [],
    });
    expect(visibleAssignmentState(rows, assigned).checked).toBe(true);
    const cleared = toggleVisibleAssignments(assigned, rows);
    expect(rosterDiff(cleared)).toEqual({
      add: [],
      remove: ["b", "d"],
    });
    expect(cleared.has("c")).toBe(false);
  });
});

describe("割り当ての変更表示", () => {
  it("別ページの変更を名前順で並べ、検索は全角半角を無視する", () => {
    const ken = row({ id: "ken", display_name: "Ｋｅｎ", email: "ken@example.com" });
    const sato = row({ id: "sato", display_name: "佐藤", prerequisite_status: "doing" });
    let pending: StageRosterPending = new Map();
    pending = setRosterAssigned(pending, sato, true);
    pending = setRosterAssigned(pending, ken, true);
    const views = composeRosterRows({
      loaded: [],
      pending,
      changesOnly: true,
      filter: { ...openFilter, q: "  ｋｅｎ " },
    });
    expect(views.map((view) => view.id)).toEqual(["ken"]);
    expect(views[0]?.marks).toEqual(["追加"]);
    expect(pending.get("ken")?.row).toEqual(ken);
    expect(pending.get("sato")?.row.display_name).toBe("佐藤");
  });

  it("読み込んだ一覧に未保存の割り当て変更を重ねる", () => {
    const fresh = row({ id: "fresh", display_name: "新規", prerequisite_status: "none" });
    const finished = row({
      id: "finished",
      display_name: "追加修了",
      prerequisite_status: "done",
    });
    const kept = row({
      id: "kept",
      display_name: "継続",
      assigned: true,
      prerequisite_status: "doing",
    });
    const dropped = row({ id: "drop", display_name: "外す", assigned: true });
    let pending: StageRosterPending = new Map();
    pending = setRosterAssigned(pending, fresh, true);
    pending = setRosterAssigned(pending, finished, true);
    pending = setRosterAssigned(pending, dropped, false);
    const views = composeRosterRows({
      loaded: [kept, dropped],
      pending,
      changesOnly: false,
      filter: { ...openFilter, status: "assigned", prereq: "not_done" },
    });
    expect(views.map((view) => view.id)).toEqual(["kept", "drop"]);
    expect(views[1]).toMatchObject({ assigned: false, marks: ["外す"] });
    expect(views[0]?.assigned).toBe(true);
  });

  it("割り当てと前提の絞り込みは、いまの状態で手元の行に当てる", () => {
    const mine = row({
      id: "ada",
      display_name: "山田",
      prerequisite_status: "doing",
    });
    const other = row({
      id: "ken",
      display_name: "佐藤",
      prerequisite_status: "done",
    });
    let pending = setRosterAssigned(new Map(), mine, true);
    pending = setRosterAssigned(pending, other, true);
    const views = composeRosterRows({
      loaded: [],
      pending,
      changesOnly: true,
      filter: { ...openFilter, status: "assigned", prereq: "not_done" },
    });
    expect(views.map((view) => view.id)).toEqual(["ada"]);
    expect(views[0]?.marks).toEqual(["追加"]);
  });
});

describe("保存の文言", () => {
  it("続きへの追加・解除を実際に変更したステージ数で伝える", () => {
    expect(
      formatStageGrantSavedMessage(
        "第0章",
        [],
        undefined,
        [
          { stage_id: "ch1", profile_ids: ["a"] },
          { stage_id: "ch1", profile_ids: ["b"] },
          { stage_id: "empty", profile_ids: [] },
        ],
        [{ stage_id: "ch2", profile_ids: ["c"] }],
      ),
    ).toBe(
      "「第0章」の割り当てを保存しました。続きの 1 ステージにも割り当てました。続きの 1 ステージからも割り当てを外しました。",
    );
    expect(formatStageGrantSavedMessage("第0章", [], undefined, [], [])).toBe(
      "「第0章」の割り当てを保存しました。",
    );
  });
  it("祖先が無ければステージ名だけ、名前が不明なら前の Extra ステージと書く", () => {
    expect(formatStageGrantSavedMessage("DevOps", [])).toBe("「DevOps」の割り当てを保存しました。");
    expect(
      formatStageGrantSavedMessage(
        "Kubernetes",
        [
          { stage_id: "net", profile_ids: ["a", "a", "b"] },
          { stage_id: "missing", profile_ids: [] },
          { stage_id: "py", profile_ids: ["c"] },
        ],
        (id) => (id === "net" ? "ネットワーク" : undefined),
      ),
    ).toBe(
      "「Kubernetes」の割り当てを保存しました。前のステージ「ネットワーク」にも 2 人を割り当てました。前のステージ「前の Extra ステージ」にも 1 人を割り当てました。",
    );
  });
});

describe("stageGrantRoleLabel", () => {
  it.each([
    ["admin", "管理者"],
    ["student", null],
    [undefined, null],
    ["unknown", null],
  ])("%s のバッジは %s", (role, label) => {
    expect(stageGrantRoleLabel(role)).toBe(label);
  });
});

describe("続きの取得状態と保存", () => {
  it("初回と再読み込みで、まだ結果が無い間は保存を止める", () => {
    expect(stageGrantDescendantSaveState(null, false, true)).toEqual({
      saveDisabled: true,
      descendants: false,
    });
  });

  it("404 などで取得に失敗しても、このステージだけ保存できる", () => {
    expect(stageGrantDescendantSaveState(null, true, true)).toEqual({
      saveDisabled: false,
      descendants: false,
    });
  });

  it("失敗時は以前の一覧やチェックが残っていても、続きには保存しない", () => {
    expect(stageGrantDescendantSaveState(3, true, true)).toEqual({
      saveDisabled: false,
      descendants: false,
    });
  });

  it.each([
    { count: 3, checked: true, descendants: true },
    { count: 3, checked: false, descendants: false },
    { count: 0, checked: true, descendants: false },
  ])("取得成功後は件数とチェックに従う: %j", ({ count, checked, descendants }) => {
    expect(stageGrantDescendantSaveState(count, false, checked)).toEqual({
      saveDisabled: false,
      descendants,
    });
  });
});
