import { and, eq, sql } from "drizzle-orm";
import type { NormalizedProgressRow } from "@stella/shared/study/progress-sync";
import type { Db } from "../db/client.js";
import { lessonProgress, lessons } from "../db/schema.js";
import {
  isProblemStepLesson,
  isProblemTaskOverviewLesson,
  loadPassedOverviewLessons,
} from "./lesson-progress-write.js";
import { chunk } from "./enrollment-bulk.js";
import { inIds } from "./sql-in.js";

/** SELECT 1 件に渡す ID リストの件数。 */
const IDS_PER_QUERY = 90;

export interface ReviewedProgress {
  rows: NormalizedProgressRow[];
  /** 完了を課題の合格から決める課題一覧レッスン。 */
  reviewedLessonIds: Set<string>;
}

/** 現存するレッスンの進捗を返す。課題一覧は課題の合格で完了を決め、個々の問題の進捗は除く。 */
export async function reviewedProgressRows(
  db: Db,
  userId: string,
  rows: NormalizedProgressRow[],
): Promise<ReviewedProgress> {
  const existing = new Set<string>();
  const problemSteps = new Set<string>();
  const reviewed = new Set<string>();
  const passed = new Set<string>();
  for (const ids of chunk(
    rows.map((r) => r.lessonId),
    IDS_PER_QUERY,
  )) {
    const existingLessons = await db
      .select({
        id: lessons.id,
        problemStep: isProblemStepLesson(sql`lessons.id`),
        problemOverview: isProblemTaskOverviewLesson(sql`lessons.id`),
      })
      .from(lessons)
      .where(inIds(lessons.id, ids));
    for (const row of existingLessons) {
      existing.add(row.id);
      if (row.problemStep) problemSteps.add(row.id);
      else if (row.problemOverview) reviewed.add(row.id);
    }
  }
  for (const row of await loadPassedOverviewLessons(db, [userId], [...reviewed])) {
    passed.add(row.lessonId);
  }
  return {
    rows: rows
      .filter((r) => existing.has(r.lessonId) && !problemSteps.has(r.lessonId))
      .map((r) =>
        reviewed.has(r.lessonId)
          ? {
              ...r,
              completed: passed.has(r.lessonId),
              countsTowardActivity: false,
            }
          : r,
      ),
    reviewedLessonIds: reviewed,
  };
}

/** 指定レッスンのうち、受講者の進捗が完了で保存されているもの。 */
export async function storedCompletedLessonIds(
  db: Db,
  userId: string,
  lessonIds: readonly string[],
): Promise<string[]> {
  const out: string[] = [];
  for (const ids of chunk([...lessonIds], IDS_PER_QUERY)) {
    const rows = await db
      .select({ lessonId: lessonProgress.lessonId })
      .from(lessonProgress)
      .where(
        and(
          eq(lessonProgress.userId, userId),
          eq(lessonProgress.completed, true),
          inIds(lessonProgress.lessonId, ids),
        ),
      );
    out.push(...rows.map((r) => r.lessonId));
  }
  return out;
}
