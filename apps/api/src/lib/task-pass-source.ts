import { sql, type SQLWrapper } from "drizzle-orm";
import { taskProgress } from "../db/schema.js";

/** 課題進捗の根拠は recomputeTaskProgress と同じく、合格した最新の試行で決める。 */
export function legacyTaskPassAt() {
  return sql<Date | null>`case when ${taskProgress.status} in ('passed', 'ai-passed') then (
    select case when s.task_content_hash = ${taskProgress.contentHash}
      and s.review_source in ('ai', 'human')
      -- 問題 ID の列は無い。問題形式の相談を除くため、提出時の manifest も確認する。
      and coalesce(case when json_valid(s.task_snapshot)
        then json_array_length(s.task_snapshot, '$.manifest.problems') end, 0) = 0
      and not exists (select 1 from task_revisions v
        where v.task_id = s.task_id and v.content_hash = s.task_content_hash
          and case when json_valid(v.definition) then json_array_length(v.definition, '$.problems') > 0 end)
      then coalesce(${taskProgress.passedAt}, s.reviewed_at, ${taskProgress.updatedAt}) end
    from submissions s
    where s.student_id = ${taskProgress.userId} and s.task_id = ${taskProgress.taskId}
      and s.verdict = 'pass'
    order by s.attempt desc limit 1
  ) end`.mapWith(taskProgress.updatedAt);
}

/** API の進捗表示にだけ、今の版の問題を補う。 */
export function addLegacyPassedProblems(
  counted: Set<string>,
  problems: readonly { id: string }[],
  legacyPassedAt: Date | number | null | undefined,
): Set<string> {
  if (legacyPassedAt != null) for (const { id } of problems) counted.add(id);
  return counted;
}

/** 過去の混在データも扱う。本人の合格 (出所未記録の旧提出を含む) があれば manual だけではない。 */
export function hasOnlyManualTaskPass(userId: SQLWrapper, taskId: SQLWrapper) {
  return sql`(exists (select 1 from submissions s
    where s.student_id = ${userId} and s.task_id = ${taskId}
      and s.verdict = 'pass' and s.review_source = 'manual')
    and not exists (select 1 from submissions s
    where s.student_id = ${userId} and s.task_id = ${taskId}
      and s.verdict = 'pass' and (s.review_source is null or s.review_source <> 'manual')))`;
}
