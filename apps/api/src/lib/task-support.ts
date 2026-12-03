import { and, desc, eq, exists, inArray, isNull, sql } from "drizzle-orm";
import { READABLE_ENROLLMENT_STATUSES } from "@stella/shared/enrollment/access";
import type { LocalRunReport } from "@stella/shared/tasks/local-report";
import type { TaskKind } from "@stella/shared/tasks/manifest";
import type {
  EvidenceLevel,
  SupportRecordEvent,
  TaskSupportRecord,
} from "@stella/shared/tasks/support-record";
import type { Db } from "../db/client.js";
import {
  enrollments,
  sections,
  skillEvidence,
  stages,
  submissionReviews,
  submissions,
  taskLocalRuns,
  tasks,
} from "../db/schema.js";

/** 1 課題あたりに返す記録の件数。回数 (`counts`) は全件で数える。 */
const EVENTS_PER_TASK = 50;

/**
 * 手元の確認 1 回ぶんを要約に足す 1 文。同じ組の同時の報告も 1 文ずつ原子的に積まれる。
 * 版が変わったら連続の失敗を数え直す (古い版のテストでの失敗と混ぜない)。
 */
export function localRunUpsert(
  db: Db,
  owner: { userId: string },
  task: { id: string; contentHash: string },
  report: Pick<LocalRunReport, "outcome" | "failedSteps" | "tests">,
  now = new Date(),
) {
  const t = taskLocalRuns;
  const failed = report.outcome === "failed";
  const same = sql`${t.contentHash} = excluded.content_hash`;
  // 合格で連続が切れる。エラー (環境の問題) は数えず、連続も切らない。
  const streak =
    report.outcome === "passed"
      ? sql`0`
      : failed
        ? sql`(case when ${same} then ${t.failureStreak} else 0 end) + 1`
        : sql`case when ${same} then ${t.failureStreak} else 0 end`;
  const keepStreak =
    report.outcome === "passed" ? sql`0` : failed ? sql`${same} and ${t.failureStreak} > 0` : same;
  return db
    .insert(t)
    .values({
      userId: owner.userId,
      taskId: task.id,
      contentHash: task.contentHash,
      passedRuns: report.outcome === "passed" ? 1 : 0,
      failedRuns: failed ? 1 : 0,
      errorRuns: report.outcome === "error" ? 1 : 0,
      failureStreak: failed ? 1 : 0,
      streakStartedAt: failed ? now : null,
      streakAlertedAt: null,
      lastOutcome: report.outcome,
      lastFailedSteps: report.failedSteps,
      lastTestsPassed: report.tests?.passed ?? null,
      lastTestsFailed: report.tests?.failed ?? null,
      firstRunAt: now,
      lastRunAt: now,
    })
    .onConflictDoUpdate({
      target: [t.userId, t.taskId],
      set: {
        passedRuns: sql`${t.passedRuns} + excluded.passed_runs`,
        failedRuns: sql`${t.failedRuns} + excluded.failed_runs`,
        errorRuns: sql`${t.errorRuns} + excluded.error_runs`,
        failureStreak: streak,
        streakStartedAt: sql`case when ${keepStreak} then ${t.streakStartedAt} else excluded.streak_started_at end`,
        streakAlertedAt: sql`case when ${keepStreak} then ${t.streakAlertedAt} else null end`,
        contentHash: sql`excluded.content_hash`,
        lastOutcome: sql`excluded.last_outcome`,
        lastFailedSteps: sql`excluded.last_failed_steps`,
        lastTestsPassed: sql`excluded.last_tests_passed`,
        lastTestsFailed: sql`excluded.last_tests_failed`,
        lastRunAt: sql`excluded.last_run_at`,
      },
    });
}

const LEVEL_RANK: Record<EvidenceLevel, number> = { independent: 1, retained: 2 };
const VERDICT_LABELS = { pass: "合格", resubmit: "再提出", fail: "不合格" } as const;

/**
 * 受講者 1 人の課題ごとの相談・レビュー・確認の記録。`stageId` を渡すとそのステージの有効な課題をすべて返し、
 * 省略すると記録のある課題だけを返す。認可は呼び出し側で済ませる。
 *
 * どの読み出しも課題 → 単元 → ステージをたどり、ステージの名前を一緒に返す。
 * `readableOnly` を付けると、受講者が今読めるステージ (`canAccessTasks` と同じ条件: 公開中の
 * format 2 で、受講中か修了) の課題だけにする。受講者本人に返すときに使い、受講をやめた・
 * 非公開になったステージの課題名を出さない。
 */
export async function loadTaskSupport(
  db: Db,
  scope: { userId: string; stageId?: string; readableOnly?: boolean },
): Promise<TaskSupportRecord[]> {
  const where = and(
    isNull(tasks.variantOf),
    scope.stageId ? eq(sections.stageId, scope.stageId) : undefined,
    scope.readableOnly
      ? and(
          eq(stages.status, "published"),
          eq(stages.format, 2),
          exists(
            db
              .select({ one: sql`1` })
              .from(enrollments)
              .where(
                and(
                  eq(enrollments.stageId, stages.id),
                  eq(enrollments.userId, scope.userId),
                  inArray(enrollments.status, [...READABLE_ENROLLMENT_STATUSES]),
                ),
              ),
          ),
        )
      : undefined,
  );
  const meta = {
    taskId: tasks.id,
    title: tasks.title,
    kind: tasks.kind,
    skills: tasks.skills,
    stageId: stages.id,
    stageTitle: stages.title,
    order: sql<number>`${sections.order} * 100000 + ${tasks.order}`,
  };
  const [stageTasks, submitted, reviews, runs, evidence] = await Promise.all([
    scope.stageId
      ? db
          .select(meta)
          .from(tasks)
          .innerJoin(sections, eq(sections.id, tasks.sectionId))
          .innerJoin(stages, eq(stages.id, sections.stageId))
          .where(and(where, eq(tasks.active, true)))
      : Promise.resolve([]),
    db
      .select({
        ...meta,
        mode: submissions.submissionMode,
        submittedAt: submissions.submittedAt,
      })
      .from(submissions)
      .innerJoin(tasks, eq(tasks.id, submissions.taskId))
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .innerJoin(stages, eq(stages.id, sections.stageId))
      .where(and(where, eq(submissions.studentId, scope.userId))),
    db
      .select({ ...meta, verdict: submissionReviews.verdict, at: submissionReviews.createdAt })
      .from(submissionReviews)
      .innerJoin(submissions, eq(submissions.id, submissionReviews.submissionId))
      .innerJoin(tasks, eq(tasks.id, submissions.taskId))
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .innerJoin(stages, eq(stages.id, sections.stageId))
      .where(
        and(where, eq(submissionReviews.source, "human"), eq(submissions.studentId, scope.userId)),
      ),
    db
      .select({ ...meta, run: taskLocalRuns })
      .from(taskLocalRuns)
      .innerJoin(tasks, eq(tasks.id, taskLocalRuns.taskId))
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .innerJoin(stages, eq(stages.id, sections.stageId))
      .where(and(where, eq(taskLocalRuns.userId, scope.userId))),
    db
      .select({
        ...meta,
        level: skillEvidence.level,
        submissionId: submissions.id,
        submittedAt: submissions.submittedAt,
      })
      .from(skillEvidence)
      .innerJoin(submissions, eq(submissions.id, skillEvidence.submissionId))
      .innerJoin(tasks, eq(tasks.id, submissions.taskId))
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .innerJoin(stages, eq(stages.id, sections.stageId))
      .where(
        and(where, eq(skillEvidence.userId, scope.userId), eq(submissions.studentId, scope.userId)),
      )
      .orderBy(desc(submissions.submittedAt)),
  ]);

  type Meta = { [K in keyof typeof meta]: (typeof stageTasks)[number][K] };
  const records = new Map<
    string,
    TaskSupportRecord & { order: number; all: SupportRecordEvent[]; seen: Set<string> }
  >();
  const recordOf = (m: Meta) => {
    let r = records.get(m.taskId);
    if (!r) {
      r = {
        taskId: m.taskId,
        title: m.title,
        kind: m.kind as TaskKind,
        stageId: m.stageId,
        stageTitle: m.stageTitle,
        assessesSkills: m.skills.assesses.length > 0,
        level: null,
        counts: {},
        events: [],
        localRuns: null,
        order: m.order,
        all: [],
        seen: new Set(),
      };
      records.set(m.taskId, r);
    }
    return r;
  };
  const push = (r: ReturnType<typeof recordOf>, event: SupportRecordEvent) => {
    const key = `${event.kind}|${event.at}`;
    if (r.seen.has(key)) return;
    r.seen.add(key);
    r.all.push(event);
  };

  for (const t of stageTasks) recordOf(t);
  for (const s of submitted) {
    const r = recordOf(s);
    if (s.mode === "consult") push(r, { kind: "consult", at: s.submittedAt.toISOString() });
  }
  for (const v of reviews)
    push(recordOf(v), {
      kind: "human-review",
      at: v.at.toISOString(),
      detail: VERDICT_LABELS[v.verdict],
    });
  for (const { run, ...m } of runs) {
    recordOf(m).localRuns = {
      passed: run.passedRuns,
      failed: run.failedRuns,
      error: run.errorRuns,
      failureStreak: run.failureStreak,
      lastOutcome: run.lastOutcome,
      lastFailedSteps: run.lastFailedSteps,
      lastTests:
        run.lastTestsPassed === null || run.lastTestsFailed === null
          ? null
          : { passed: run.lastTestsPassed, failed: run.lastTestsFailed },
      lastRunAt: run.lastRunAt.toISOString(),
    };
  }
  // 最も新しい合格の証拠だけを見る。スキルごとに水準が違えば低い方を出す (高く見せない)。
  const latest = new Map<string, string>();
  for (const e of evidence) {
    if (!latest.has(e.taskId)) latest.set(e.taskId, e.submissionId);
    if (latest.get(e.taskId) !== e.submissionId) continue;
    const r = recordOf(e);
    const level = e.level === "retained" ? "retained" : "independent";
    if (!r.level || LEVEL_RANK[level] < LEVEL_RANK[r.level]) r.level = level;
  }

  return [...records.values()]
    .sort((a, b) =>
      a.stageId === b.stageId ? a.order - b.order : a.stageTitle.localeCompare(b.stageTitle, "ja"),
    )
    .map(({ order: _order, all, seen: _seen, ...r }) => {
      const counts: TaskSupportRecord["counts"] = {};
      for (const e of all) counts[e.kind] = (counts[e.kind] ?? 0) + 1;
      return {
        ...r,
        counts,
        events: all.sort((a, b) => b.at.localeCompare(a.at)).slice(0, EVENTS_PER_TASK),
      };
    });
}
