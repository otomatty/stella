import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import type { Db } from "../db/client.js";
import { sections, tasks, taskProgress } from "../db/schema.js";
import { chunk } from "./enrollment-bulk.js";
import { inIds } from "./sql-in.js";

/**
 * 手元の合格だけでは修了しない。確定した合格は教材更新後も保持する。
 * 退役した類題はステージの課題ではないので、分母にも分子にも数えない。
 */
export async function taskCompletionCounts(db: Db, stageId: string, userIds: string[]) {
  const rows = await db
    .select({ id: tasks.id })
    .from(tasks)
    .innerJoin(sections, eq(sections.id, tasks.sectionId))
    .where(and(eq(sections.stageId, stageId), eq(tasks.active, true), isNull(tasks.variantOf)));
  const passed = new Map<string, Set<string>>();
  for (const users of chunk(userIds, 50)) {
    const progress = await db
      .select({ userId: taskProgress.userId, taskId: taskProgress.taskId })
      .from(taskProgress)
      .innerJoin(tasks, eq(tasks.id, taskProgress.taskId))
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .where(
        and(
          eq(sections.stageId, stageId),
          eq(tasks.active, true),
          isNull(tasks.variantOf),
          inArray(taskProgress.status, ["passed", "ai-passed"]),
          inIds(taskProgress.userId, users),
        ),
      );
    for (const p of progress) {
      const set = passed.get(p.userId) ?? new Set<string>();
      set.add(p.taskId);
      passed.set(p.userId, set);
    }
  }
  return { total: rows.length, passed };
}

/**
 * 受講登録、または 1 人分の指定ステージについて、進捗表示の課題総数と合格数を集計する。
 *
 * 進捗の 100% と星のクリアを食い違わせないよう、修了を判定する `taskCompletionCounts` と
 * 同じ条件で数える。有効な通常課題だけを分母に入れ、退役した類題は分母にも分子にも
 * 入れない。分子には確定した合格 (`passed` / `ai-passed`) を数え、教材更新後も保持する。
 * 手元の合格は分子に入れない。課題のない組は返さない (呼び出し側では 0 件として扱う)。
 */
export async function taskCountsByUserStage(
  db: Db,
  scope: { userIds: readonly string[] } | { userId: string; stageIds: readonly string[] },
) {
  const pairs =
    "userIds" in scope
      ? sql`select user_id, stage_id from enrollments
          where user_id in (select value from json_each(${JSON.stringify(scope.userIds)}))
          and status in ('active', 'completed')`
      : sql`select ${scope.userId} user_id, value stage_id
          from json_each(${JSON.stringify([...new Set(scope.stageIds)])})`;
  return db.all<{ userId: string; stageId: string; total: number; passed: number }>(sql`
    with user_stages as (${pairs})
    select us.user_id userId, us.stage_id stageId, count(*) total, count(p.task_id) passed
    from user_stages us
    join sections s on s.stage_id = us.stage_id
    join tasks t on t.section_id = s.id and t.active = 1 and t.variant_of is null
    left join task_progress p on p.task_id = t.id and p.user_id = us.user_id
      and p.status in ('passed', 'ai-passed')
    group by us.user_id, us.stage_id
  `);
}

/**
 * 1 受講者 × 複数ステージの進捗表示に使う課題総数と合格数。
 * `taskCountsByUserStage` を使い、修了判定に合わせた数をステージ ID ごとに返す。
 * 課題のないステージは呼び出し側で 0 件として扱う。
 */
export async function taskCountsForUser(
  db: Db,
  userId: string,
  stageIds: readonly string[],
): Promise<Map<string, { total: number; passed: number }>> {
  if (stageIds.length === 0) return new Map();
  const rows = await taskCountsByUserStage(db, { userId, stageIds });
  return new Map(rows.map(({ stageId, total, passed }) => [stageId, { total, passed }]));
}

export function stageTaskState(
  contentHash: string,
  progress: Pick<typeof taskProgress.$inferSelect, "status" | "contentHash"> | null | undefined,
) {
  return progress &&
    (progress.contentHash === contentHash || ["passed", "ai-passed"].includes(progress.status))
    ? progress.status
    : "not-started";
}
