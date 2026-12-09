/**
 * 特訓の「今日」の計画 (#424)。
 *
 * カードを進めるのは、復習と特訓を合わせて 1 学習日に 1 回まで。今日の分を解いた問題は
 * 「今日は済」、期日が今日までの問題は「今日」、それ以外は期日の日に出す。
 * API の一覧と画面が同じ分け方・並べ方を使う。
 */

import { addStudyDays } from "../study/activity.js";
import type { SrsTrainingPlanItem, TrainingDayStatus } from "./types.js";

export function trainingDayStatus(
  item: Pick<SrsTrainingPlanItem, "due_date" | "reviewed_today">,
  today: string,
): TrainingDayStatus {
  if (item.reviewed_today) return "done";
  return item.due_date <= today ? "today" : "later";
}

const STATUS_ORDER: Record<TrainingDayStatus, number> = { today: 0, done: 1, later: 2 };

/** 今日 → 今日は済 → 明日以降。同じ扱いの中は期日の早い順、誤答の多い順。 */
export function compareTrainingPlanItems(
  a: Pick<SrsTrainingPlanItem, "status" | "due_date" | "lapses" | "question_id">,
  b: Pick<SrsTrainingPlanItem, "status" | "due_date" | "lapses" | "question_id">,
): number {
  return (
    STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
    a.due_date.localeCompare(b.due_date) ||
    b.lapses - a.lapses ||
    // SQLite の既定の比較 (コード単位) と同じにして、一覧と出題の順を一致させる。
    (a.question_id < b.question_id ? -1 : a.question_id > b.question_id ? 1 : 0)
  );
}

export interface TrainingPlanCounts {
  today_remaining: number;
  done_today: number;
  tomorrow_total: number;
}

export function countTrainingPlan(
  items: readonly Pick<SrsTrainingPlanItem, "status" | "due_date">[],
  today: string,
): TrainingPlanCounts {
  const tomorrow = addStudyDays(today, 1);
  const counts: TrainingPlanCounts = { today_remaining: 0, done_today: 0, tomorrow_total: 0 };
  for (const item of items) {
    if (item.status === "today") counts.today_remaining++;
    else if (item.status === "done") counts.done_today++;
    else if (item.due_date === tomorrow) counts.tomorrow_total++;
  }
  return counts;
}
