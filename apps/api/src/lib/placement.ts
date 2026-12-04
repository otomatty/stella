import { and, eq, sql } from "drizzle-orm";
import { SKILL_MAP_ISLANDS } from "@stella/shared/skill-map/islands";

import type { Db } from "../db/client.js";
import {
  auditLogs,
  notifications,
  placementAttempts,
  placementTests,
  stageUnlocks,
} from "../db/schema.js";
import { ApiError, type Caller } from "./authz.js";
import { inIds } from "./sql-in.js";
import type { ProblemSubmissionResult } from "./task-problem-submission.js";

export const PLACEMENT_PROBLEM_NOT_TARGET =
  "この問題は飛び級テストの対象ではありません。飛び級テストの画面に出ている問題を提出してください。";
export const PLACEMENT_RETRY_MS = 24 * 60 * 60 * 1000;
export type PlacementProblem = (typeof placementTests.$inferSelect)["problems"][number];
type PlacementAttempt = typeof placementAttempts.$inferSelect;
export interface PlacementAvailability {
  available: boolean;
  retry_at?: string;
  in_progress?: boolean;
}

export function placementAllowed(category: string): boolean {
  return !SKILL_MAP_ISLANDS.some(
    (island) => island.category === category && island.revealOneAtATime,
  );
}

export function placementAvailability(
  attempt: Pick<PlacementAttempt, "status" | "finishedAt"> | null,
  now: number,
): PlacementAvailability {
  if (attempt?.status === "code") return { available: true, in_progress: true };
  if (attempt?.status === "passed") return { available: false };
  if (attempt?.status === "failed" && attempt.finishedAt) {
    const retry = attempt.finishedAt.getTime() + PLACEMENT_RETRY_MS;
    if (retry > now) return { available: false, retry_at: new Date(retry).toISOString() };
  }
  return { available: true };
}

/** テストのあるステージと最新の受験を 1 回で取得する。 */
export async function loadPlacementStates(
  db: Db,
  userId: string,
  stageIds: string[],
  visibleStageIds: string[],
) {
  if (!stageIds.length) return [];
  return db
    .select({
      test: placementTests,
      attempt: {
        status: placementAttempts.status,
        finishedAt: placementAttempts.finishedAt,
        passedProblems: placementAttempts.passedProblems,
      },
    })
    .from(placementTests)
    .leftJoin(
      placementAttempts,
      eq(
        placementAttempts.id,
        sql`(
        select latest.id from placement_attempts latest
        where latest.user_id = ${userId} and latest.stage_id = ${placementTests.stageId}
        order by latest.started_at desc, latest.rowid desc limit 1
      )`,
      ),
    )
    .where(
      and(
        inIds(placementTests.stageId, stageIds),
        // 参照元の Extra やコースを読める人にだけ、問題を配る。
        sql`not exists (
        select 1 from json_each(${placementTests.problems}) problem
        where not exists (
          select 1 from tasks t join sections s on s.id = t.section_id
          where t.id = json_extract(problem.value, '$.task_id')
            and t.active = 1 and t.variant_of is null
            and ${inIds(sql`s.stage_id`, visibleStageIds)}
        )
      )`,
      ),
    );
}

export function problemKey(problem: PlacementProblem): string {
  return `${problem.task_id}#${problem.problem_id}`;
}

/** 授権の単位は、受験者本人の進行中の受験と、対象に指定した課題。 */
export async function loadPlacementTaskAttempts(
  db: Db,
  userId: string,
  task: { id: string; stageId: string; variantOf: string | null },
) {
  if (task.variantOf !== null) return [];
  return db
    .select({
      id: placementAttempts.id,
      stageId: placementAttempts.stageId,
      passedProblems: placementAttempts.passedProblems,
      problems: placementTests.problems,
    })
    .from(placementAttempts)
    .innerJoin(placementTests, eq(placementTests.stageId, placementAttempts.stageId))
    .where(
      and(
        eq(placementAttempts.userId, userId),
        eq(placementAttempts.status, "code"),
        sql`exists (
        select 1 from json_each(${placementTests.problems}) problem
        where json_extract(problem.value, '$.task_id') = ${task.id}
      )`,
        sql`exists (
        select 1 from stages s
        where s.id = ${task.stageId} and s.status = 'published' and s.format = 2
      )`,
      ),
    );
}

export type PlacementTaskAttempt = Awaited<ReturnType<typeof loadPlacementTaskAttempts>>[number];

/**
 * 受験中に記録した合格は、その時点の現行版（提出の contentHash が現行と一致）で確かめたもの。
 * あとで課題の版が変わっても取り消さない（通常の課題で合格済みの結果を全版で数えるのと同じ扱い）。
 */
export async function recordPlacementProblem(
  db: Db,
  caller: Caller,
  attempts: PlacementTaskAttempt[],
  problem: PlacementProblem,
  taskContentHash: string,
): Promise<ProblemSubmissionResult> {
  const key = problemKey(problem);
  const ids = attempts.map(({ id }) => id);
  const now = Date.now();
  const eventId = sql`'placement-pass:' || a.id`;
  const matched = sql`
    exists (
      select 1 from placement_tests t, json_each(t.problems) p
      where t.stage_id = placement_attempts.stage_id
        and json_extract(p.value, '$.task_id') = ${problem.task_id}
        and json_extract(p.value, '$.problem_id') = ${problem.problem_id}
    )`;

  // D1 の batch を一つのトランザクションにする。提出が重なっても JSON は DB 上で追記する。
  // 合格に伴う行は受験 ID で重複を防ぎ、合格を確定する文と一緒に保存する。
  const passed = sql`a.status = 'passed' and a.user_id = ${caller.id} and ${inIds(sql`a.id`, ids)}`;
  const active = and(
    eq(placementAttempts.userId, caller.id),
    eq(placementAttempts.status, "code"),
    inIds(placementAttempts.id, ids),
    matched,
    sql`exists (select 1 from tasks t where t.id = ${problem.task_id}
      and t.content_hash = ${taskContentHash} and t.active = 1)`,
  );
  const [, , , , , rows] = await db.batch([
    db
      .update(placementAttempts)
      .set({ passedProblems: sql`json_insert(passed_problems, '$[#]', ${key})` })
      .where(
        and(
          active,
          sql`not exists (select 1 from json_each(passed_problems) p where p.value = ${key})`,
        ),
      ),
    db
      .update(placementAttempts)
      .set({ status: "passed", finishedAt: new Date(now) })
      .where(
        and(
          active,
          sql`not exists (
        select 1 from placement_tests t, json_each(t.problems) p
        where t.stage_id = placement_attempts.stage_id
          and not exists (
            select 1 from json_each(placement_attempts.passed_problems) saved
            where saved.value = json_extract(p.value, '$.task_id') || '#' || json_extract(p.value, '$.problem_id')
          )
      )`,
        ),
      ),
    db
      .insert(stageUnlocks)
      .select(sql`
      select ${eventId}, s.tenant_id, a.user_id, a.stage_id, 'placement', a.finished_at
      from placement_attempts a join stages s on s.id = a.stage_id where ${passed}
    `)
      .onConflictDoNothing(),
    db
      .insert(auditLogs)
      .select(sql`
      select ${eventId}, s.tenant_id, a.user_id, ${caller.name}, ${caller.role}, 'placement_pass',
        'stage', a.stage_id, null, json_object('attempt_id', a.id), a.finished_at
      from placement_attempts a join stages s on s.id = a.stage_id where ${passed}
    `)
      .onConflictDoNothing({ target: auditLogs.id }),
    db
      .insert(notifications)
      .select(sql`
      select ${eventId}, a.user_id, s.tenant_id, 'placement_passed', '飛び級テストに合格しました',
        '「' || s.title || '」を始められます。', json_object('stage_id', a.stage_id), 0, a.finished_at
      from placement_attempts a join stages s on s.id = a.stage_id where ${passed}
    `)
      .onConflictDoNothing({ target: notifications.id }),
    db
      .select({
        passedProblems: placementAttempts.passedProblems,
        problems: placementTests.problems,
      })
      .from(placementAttempts)
      .innerJoin(placementTests, eq(placementTests.stageId, placementAttempts.stageId))
      .where(inIds(placementAttempts.id, ids)),
  ]);
  const totals = new Set<string>();
  const completed = new Set<string>();
  for (const attempt of rows) {
    for (const ref of attempt.problems) {
      if (ref.task_id !== problem.task_id) continue;
      const refKey = problemKey(ref);
      totals.add(refKey);
      if (attempt.passedProblems.includes(refKey)) completed.add(refKey);
    }
  }
  if (!completed.has(key)) throw new ApiError("課題が見つかりません", 404);
  return {
    problemId: problem.problem_id,
    passedProblems: completed.size,
    totalProblems: totals.size,
    taskPassed: completed.size === totals.size,
  };
}
