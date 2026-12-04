/**
 * ユーザーの割り当て一覧で、サーバーの行に未保存の変更を重ねる。
 *
 * ページを移動しても変更は残す。
 */

import type { StageGrantLearnerDetail } from "@/lib/stage-grants-api";

export type StageRosterRow = StageGrantLearnerDetail;

export interface StageRosterChange {
  manual?: boolean;
}

/** 未保存の変更と、変更した時点のサーバー上の行。 */
export interface StageRosterPendingEntry {
  row: StageRosterRow;
  change: StageRosterChange;
}

export type StageRosterPending = Map<string, StageRosterPendingEntry>;

export type RosterMark = "追加" | "外す";

export interface StageRosterView {
  id: string;
  /** 差分の基準になる、サーバー上の行。 */
  baseline: StageRosterRow;
  assigned: boolean;
  assignmentChecked: boolean;
  marks: RosterMark[];
  canAssign: boolean;
}

export interface StageRosterDiff {
  add: string[];
  remove: string[];
}

export interface RosterLocalFilter {
  q: string;
  status: "all" | "assigned" | "unassigned";
  prereq: "all" | "done" | "doing" | "none" | "not_done";
}

export function prerequisiteStatusLabel(
  status: StageRosterRow["prerequisite_status"],
): "完了" | "受講中" | "未着手" {
  if (status === "done") return "完了";
  if (status === "doing") return "受講中";
  return "未着手";
}

/** サーバーの行に未保存の変更を重ねる。 */
export function effectiveRoster(row: StageRosterRow, change: StageRosterChange | undefined) {
  const manual = change?.manual ?? row.sources.manual;
  const grouped = row.sources.groups.length > 0;
  const assigned = manual || grouped;
  return {
    assigned,
    assignmentChecked: manual || (grouped && !row.sources.manual),
  };
}

export function rosterMarks(change: StageRosterChange | undefined): RosterMark[] {
  const marks: RosterMark[] = [];
  if (change?.manual === true) marks.push("追加");
  if (change?.manual === false) marks.push("外す");
  return marks;
}

/** 無効なユーザーは、いま割り当て済みなら外すことだけできる。 */
export function canToggleAssignment(row: StageRosterRow, checked: boolean): boolean {
  if (row.sources.groups.length > 0 && !row.sources.manual) return false;
  return row.selectable || checked;
}

function normalizeChange(row: StageRosterRow, change: StageRosterChange): StageRosterChange | null {
  const next: StageRosterChange = {};
  if (change.manual !== undefined && change.manual !== row.sources.manual) {
    next.manual = change.manual;
  }
  if (next.manual === undefined) return null;
  return next;
}

function writePending(
  pending: StageRosterPending,
  baseline: StageRosterRow,
  change: StageRosterChange | null,
): StageRosterPending {
  const next = new Map(pending);
  if (change === null) {
    next.delete(baseline.id);
    return next;
  }
  const stored = pending.get(baseline.id)?.row ?? baseline;
  next.set(baseline.id, { row: stored, change });
  return next;
}

export function setRosterAssigned(
  pending: StageRosterPending,
  baseline: StageRosterRow,
  assigned: boolean,
): StageRosterPending {
  const stored = pending.get(baseline.id)?.row ?? baseline;
  const current = pending.get(baseline.id)?.change;
  if (!canToggleAssignment(stored, effectiveRoster(stored, current).assignmentChecked)) {
    return pending;
  }
  return writePending(pending, stored, normalizeChange(stored, { ...current, manual: assigned }));
}

export function visibleAssignmentState(
  rows: readonly StageRosterRow[],
  pending: StageRosterPending,
): { checked: boolean; disabled: boolean; visibleCount: number; pressableCount: number } {
  let pressableCount = 0;
  let assignedCount = 0;
  for (const row of rows) {
    const stored = pending.get(row.id)?.row ?? row;
    const effective = effectiveRoster(stored, pending.get(row.id)?.change);
    if (!canToggleAssignment(stored, effective.assignmentChecked)) continue;
    pressableCount += 1;
    if (effective.assignmentChecked) assignedCount += 1;
  }
  return {
    checked: pressableCount > 0 && assignedCount === pressableCount,
    disabled: pressableCount === 0,
    visibleCount: rows.length,
    pressableCount,
  };
}

/**
 * 表示中の押せる行がすべて割り当て済みなら外し、そうでなければ割り当てる。
 * 押せない行（グループのみ、または無効で未割り当て）は変えない。
 */
export function toggleVisibleAssignments(
  pending: StageRosterPending,
  rows: readonly StageRosterRow[],
): StageRosterPending {
  const state = visibleAssignmentState(rows, pending);
  if (state.pressableCount === 0) return pending;
  const assign = !state.checked;
  let next = pending;
  for (const row of rows) {
    const stored = next.get(row.id)?.row ?? row;
    const effective = effectiveRoster(stored, next.get(row.id)?.change);
    if (!canToggleAssignment(stored, effective.assignmentChecked)) continue;
    if (effective.assignmentChecked === assign) continue;
    next = setRosterAssigned(next, stored, assign);
  }
  return next;
}

export function rosterDiff(pending: StageRosterPending): StageRosterDiff {
  const add: string[] = [];
  const remove: string[] = [];
  const entries = [...pending.values()].sort((a, b) => a.row.id.localeCompare(b.row.id));
  for (const entry of entries) {
    const marks = rosterMarks(entry.change);
    if (marks.includes("追加")) add.push(entry.row.id);
    if (marks.includes("外す")) remove.push(entry.row.id);
  }
  return { add, remove };
}

/** 保存で送る追加・削除の件数。 */
export function rosterChangeCount(diff: StageRosterDiff): number {
  return diff.add.length + diff.remove.length;
}

/** 0 件の内訳は出さない。変更が無ければ「変更はありません」。 */
export function formatRosterChangeSummary(diff: StageRosterDiff): string {
  const parts: string[] = [];
  if (diff.add.length > 0) parts.push(`追加 ${diff.add.length} 人`);
  if (diff.remove.length > 0) parts.push(`外す ${diff.remove.length} 人`);
  const count = rosterChangeCount(diff);
  if (count === 0) return "変更はありません";
  return `変更 ${count} 件: ${parts.join(" · ")}`;
}

/** 続きの取得失敗時は、このステージだけ保存できるようにする。 */
export function stageGrantDescendantSaveState(
  descendantCount: number | null,
  failed: boolean,
  includeDescendants: boolean,
): { saveDisabled: boolean; descendants: boolean } {
  return {
    saveDisabled: descendantCount === null && !failed,
    descendants: !failed && includeDescendants && (descendantCount ?? 0) > 0,
  };
}

export function formatStageGrantSavedMessage(
  stageTitle: string,
  ancestorGrants: readonly { stage_id: string; profile_ids: readonly string[] }[],
  stageTitleOf?: (stageId: string) => string | undefined,
  descendantGrants: readonly { stage_id: string; profile_ids: readonly string[] }[] = [],
  descendantRemovals: readonly { stage_id: string; profile_ids: readonly string[] }[] = [],
): string {
  const head = `「${stageTitle}」の割り当てを保存しました。`;
  const idsByStage = new Map<string, Set<string>>();
  const order: string[] = [];
  for (const grant of ancestorGrants) {
    let ids = idsByStage.get(grant.stage_id);
    if (!ids) {
      ids = new Set();
      idsByStage.set(grant.stage_id, ids);
      order.push(grant.stage_id);
    }
    for (const id of grant.profile_ids) ids.add(id);
  }
  const extras: string[] = [];
  for (const stageId of order) {
    const count = idsByStage.get(stageId)?.size ?? 0;
    if (count === 0) continue;
    const name = stageTitleOf?.(stageId) ?? "前の Extra ステージ";
    extras.push(`前のステージ「${name}」にも ${count} 人を割り当てました。`);
  }
  const addedStages = new Set(
    descendantGrants.filter((row) => row.profile_ids.length > 0).map((row) => row.stage_id),
  );
  const removedStages = new Set(
    descendantRemovals.filter((row) => row.profile_ids.length > 0).map((row) => row.stage_id),
  );
  if (addedStages.size > 0) extras.push(`続きの ${addedStages.size} ステージにも割り当てました。`);
  if (removedStages.size > 0)
    extras.push(`続きの ${removedStages.size} ステージからも割り当てを外しました。`);
  if (extras.length === 0) return head;
  return `${head}${extras.join("")}`;
}

function normalizeRosterSearch(value: string): string {
  return value.normalize("NFKC").trim().toLowerCase();
}

function matchesQuery(row: StageRosterRow, rawNeedle: string): boolean {
  const needle = normalizeRosterSearch(rawNeedle);
  if (needle === "") return true;
  if (row.display_name.normalize("NFKC").toLowerCase().includes(needle)) return true;
  return row.email?.normalize("NFKC").toLowerCase().includes(needle) ?? false;
}

function matchesLocal(
  row: StageRosterRow,
  view: { assigned: boolean },
  filter: RosterLocalFilter,
): boolean {
  if (!matchesQuery(row, filter.q)) return false;
  if (filter.status === "assigned" && !view.assigned) return false;
  if (filter.status === "unassigned" && view.assigned) return false;
  if (filter.prereq === "not_done") {
    if (row.prerequisite_status === "done") return false;
  } else if (filter.prereq !== "all" && row.prerequisite_status !== filter.prereq) {
    return false;
  }
  return true;
}

function viewOf(baseline: StageRosterRow, pending: StageRosterPending): StageRosterView {
  const change = pending.get(baseline.id)?.change;
  const stored = pending.get(baseline.id)?.row ?? baseline;
  const effective = effectiveRoster(stored, change);
  return {
    id: stored.id,
    baseline: stored,
    assigned: effective.assigned,
    assignmentChecked: effective.assignmentChecked,
    marks: rosterMarks(change),
    canAssign: canToggleAssignment(stored, effective.assignmentChecked),
  };
}

function compareViews(a: StageRosterView, b: StageRosterView): number {
  const byName = a.baseline.display_name.localeCompare(b.baseline.display_name, "ja");
  if (byName !== 0) return byName;
  return a.id.localeCompare(b.id);
}

/**
 * 画面に出す行。
 * `changesOnly` は手元の変更だけ（サーバーには聞かない）。
 */
export function composeRosterRows(args: {
  loaded: readonly StageRosterRow[];
  pending: StageRosterPending;
  changesOnly: boolean;
  filter: RosterLocalFilter;
}): StageRosterView[] {
  const { loaded, pending, changesOnly, filter } = args;

  if (changesOnly) {
    const views: StageRosterView[] = [];
    for (const entry of pending.values()) {
      const view = viewOf(entry.row, pending);
      if (matchesLocal(entry.row, view, filter)) views.push(view);
    }
    return views.sort(compareViews);
  }

  return loaded.map((row) => viewOf(row, pending));
}

/** 割り当て一覧で表示するロールのバッジ。 */
export function stageGrantRoleLabel(role: string | undefined): string | null {
  if (role === "admin") return "管理者";
  return null;
}
