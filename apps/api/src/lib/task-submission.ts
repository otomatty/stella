import { and, asc, desc, eq, isNull, sql } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { addStudyDays, studyDateStartMs, toStudyDate } from "@stella/shared/study/activity";
import { parsePublicTaskBundle } from "@stella/shared/tasks/catalog";
import {
  contentHash,
  decodeFile,
  parseTaskSubmission,
  verifyTaskSubmission,
  type TaskSubmissionInput,
} from "@stella/shared/tasks/submission";
import type { Db } from "../db/client.js";
import {
  aiReviewOverrides,
  aiReviews,
  notifications,
  sections,
  skillEvidence,
  stages,
  submissionChecks,
  submissionFiles,
  submissionReviews,
  submissions,
  taskProblemResults,
  taskPrivate,
  taskProgress,
  taskRevisions,
  tasks,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { ApiError, type Caller } from "./authz.js";
import { withResourceLock } from "./resource-lock.js";
import { reviewNotification } from "./review-notification.js";
import { loadLivePlacementTaskAttempts } from "./placement-access.js";
import {
  PLACEMENT_PROBLEM_NOT_TARGET,
  recordPlacementProblem,
  type PlacementTaskAttempt,
} from "./placement.js";
import { canAccessTask } from "./task-access.js";
import {
  assertCurrentProblemSubmission,
  countedProblemIds,
  readTaskDefinition,
  submitTaskProblem,
} from "./task-problem-submission.js";
import { loadTaskProblemHashes } from "./task-problem-hashes.js";
import { inIds } from "./sql-in.js";

/**
 * 書き込める課題の通常提出を、進行中の飛び級テストにも残す。
 * 書き方の条件を満たさない提出（AI の確認待ち）は残さない。確認の結果で後から数えない。
 * 受験への記録が失敗しても、通常の提出は成功のまま返す。
 */
async function recordEnrollmentPlacementProblem(
  db: Db,
  caller: Caller,
  input: TaskSubmissionInput,
  task: { id: string; stageId: string; variantOf: string | null; contentHash: string },
  runner: string,
  styleStatus: "pending" | undefined,
) {
  if (runner === "ci-deploy" || runner === "git-record") return;
  if (input.contentHash !== task.contentHash) return;
  if (styleStatus === "pending") return;
  try {
    const attempts = await loadLivePlacementTaskAttempts(db, caller, task);
    if (
      !attempts.some(({ problems }) =>
        problems.some(
          ({ task_id, problem_id }) => task_id === task.id && problem_id === input.problemId,
        ),
      )
    )
      return;
    await recordPlacementProblem(
      db,
      caller,
      attempts,
      { task_id: task.id, problem_id: input.problemId },
      input.contentHash,
    );
  } catch (error) {
    if (error instanceof ApiError) return;
    console.warn("[placement] 受験への記録に失敗", error);
  }
}

export async function createTaskSubmission(db: Db, caller: Caller, env: Env, raw: unknown) {
  if (typeof raw === "object" && raw !== null && !("problemId" in raw))
    throw new ApiError("課題を開き直し、問題ごとに提出または相談してください", 410);
  let input: TaskSubmissionInput;
  try {
    input = parseTaskSubmission(raw);
  } catch (e) {
    throw new ApiError(e instanceof Error ? e.message : "提出が不正です", 400);
  }
  const [task] = await db
    .select({
      id: tasks.id,
      stageId: sections.stageId,
      stageSlug: stages.slug,
      stageTitle: stages.title,
      sectionTitle: sections.title,
      contentHash: tasks.contentHash,
      variantOf: tasks.variantOf,
      privateFiles: taskPrivate.files,
    })
    .from(tasks)
    .innerJoin(sections, eq(sections.id, tasks.sectionId))
    .innerJoin(stages, eq(stages.id, sections.stageId))
    .leftJoin(taskPrivate, eq(taskPrivate.taskId, tasks.id))
    .where(and(eq(tasks.id, input.taskId), eq(tasks.active, true)))
    .limit(1);
  if (!task) throw new ApiError("課題が見つかりません", 404);
  let placement: PlacementTaskAttempt[] | undefined;
  if (!(await canAccessTask(db, caller, task, "write"))) {
    if (input.mode !== "submit") throw new ApiError("課題が見つかりません", 404);
    placement = await loadLivePlacementTaskAttempts(db, caller, task);
    if (!placement.length) throw new ApiError("課題が見つかりません", 404);
    if (
      !placement.some(({ problems }) =>
        problems.some(
          ({ task_id, problem_id }) => task_id === task.id && problem_id === input.problemId,
        ),
      )
    )
      throw new ApiError(PLACEMENT_PROBLEM_NOT_TARGET, 400);
  }
  const [revision] = await db
    .select({ definition: taskRevisions.definition, bundle: taskRevisions.bundle })
    .from(taskRevisions)
    .where(and(eq(taskRevisions.taskId, task.id), eq(taskRevisions.contentHash, input.contentHash)))
    .limit(1);
  if (!revision)
    throw new ApiError("課題のバージョンが見つかりません。配布した課題を開き直してください", 409);
  let bundle: ReturnType<typeof parsePublicTaskBundle>;
  try {
    bundle = parsePublicTaskBundle(JSON.parse(revision.bundle));
  } catch (error) {
    // seed は配布一式を断片に分けて書くので、前の版の bundle が途中までのことがある。
    if (input.mode === "submit" && input.problemId && input.contentHash !== task.contentHash)
      assertCurrentProblemSubmission(input.contentHash, task.contentHash);
    throw error;
  }
  if (input.mode === "submit") {
    const result = await submitTaskProblem(
      db,
      caller,
      input,
      task,
      bundle,
      { token: env.GITHUB_API_TOKEN },
      placement,
    );
    if (placement === undefined)
      await recordEnrollmentPlacementProblem(
        db,
        caller,
        input,
        task,
        bundle.manifest.runner,
        result.styleStatus,
      );
    return result;
  }
  if (!bundle.manifest.problems.some(({ id }) => id === input.problemId))
    throw new ApiError("相談する問題を指定してください", 400);
  if (input.localResult.problemId !== input.problemId)
    throw new ApiError("実行結果の問題と相談する問題が一致しません", 400);
  const definition = readTaskDefinition(revision.definition);
  let verified: Awaited<ReturnType<typeof verifyTaskSubmission>>;
  try {
    verified = await verifyTaskSubmission(input, bundle);
  } catch (e) {
    throw new ApiError(e instanceof Error ? e.message : "提出が不正です", 400);
  }
  const bucket = env.SUBMISSIONS_BUCKET;
  if (!bucket) throw new ApiError("提出ファイルの保存先が未設定です", 503);
  const id = crypto.randomUUID();
  const files = verified.files.map((f, i) => ({
    ...f,
    objectKey: `submissions/${LEGACY_TENANT_ID}/${id}/${i}`,
  }));
  const writes = await Promise.allSettled(
    files.map((f) =>
      bucket.put(f.objectKey, f.data, {
        httpMetadata: { contentType: "application/octet-stream" },
      }),
    ),
  );
  const cleanup = async () => {
    if (files.length) await bucket.delete(files.map((f) => f.objectKey));
  };
  if (writes.some((r) => r.status === "rejected")) {
    await cleanup();
    throw new ApiError("提出ファイルの保存に失敗しました", 503);
  }
  let committed = false;
  try {
    const now = new Date();
    const result = await withResourceLock(
      db,
      taskSubmissionLockId(caller.id, task.id),
      async () => {
        const attempt = sql`(select coalesce(max(attempt), 0) + 1 from submissions where student_id = ${caller.id} and task_id = ${task.id})`;
        const insert = db.insert(submissions).values({
          id,
          studentId: caller.id,
          taskId: task.id,
          taskContentHash: input.contentHash,
          taskKind: bundle.manifest.kind,
          submissionMode: input.mode,
          localResult: input.localResult,
          testHashes: input.protected,
          explanation: input.explanation,
          machineCheck: verified.check,
          taskSnapshot: { ...bundle, files: {} },
          assessedSkills: definition.assesses,
          stageTitle: task.stageTitle,
          sectionTitle: task.sectionTitle,
          assignmentTitle: bundle.manifest.title,
          code: "",
          attempt,
          submittedAt: now,
          aiReviewStatus: "escalated",
        });
        const supersede = db
          .update(submissions)
          .set({ aiReviewStatus: "superseded" })
          .where(
            and(
              eq(submissions.studentId, caller.id),
              eq(submissions.taskId, task.id),
              eq(submissions.submissionMode, "consult"),
              eq(submissions.aiReviewStatus, "escalated"),
              isNull(submissions.verdict),
              sql`json_extract(${submissions.localResult}, '$.problemId') = ${input.problemId}`,
            ),
          );
        await db.batch([
          supersede,
          insert,
          ...files.map(({ path, objectKey, sha256, bytes }) =>
            db.insert(submissionFiles).values({ submissionId: id, path, objectKey, sha256, bytes }),
          ),
        ]);
        committed = true;
        const [row] = await db.select().from(submissions).where(eq(submissions.id, id)).limit(1);
        if (!row) throw new Error("提出を再読込できませんでした");
        return row;
      },
      { ttlMs: 120_000 },
    );
    if (!result.ran) throw new ApiError("別の提出を保存中です。もう一度提出してください", 409);
    return result.value;
  } catch (e) {
    if (!committed) {
      // D1 が応答する前に接続が切れた場合、保存済みのファイルを消さない。
      const saved = await db
        .select({ id: submissions.id })
        .from(submissions)
        .where(eq(submissions.id, id))
        .limit(1)
        .catch(() => null);
      if (saved && saved.length === 0) await cleanup();
    }
    throw e;
  }
}

function bytesToBase64(data: Uint8Array): string {
  let binary = "";
  for (const byte of data) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** ファイルの読み出しは呼び出し側で提出の所有者を確認してから行う。 */
export async function readSubmissionFiles(db: Db, env: Env, submissionId: string) {
  const rows = await db
    .select()
    .from(submissionFiles)
    .where(eq(submissionFiles.submissionId, submissionId));
  // 問題つきの課題はファイルを R2 に置かず、受講者本人の task_problem_results に持つ。
  if (rows.length === 0) {
    const [submission] = await db
      .select({
        taskId: submissions.taskId,
        studentId: submissions.studentId,
        mode: submissions.submissionMode,
      })
      .from(submissions)
      .where(eq(submissions.id, submissionId))
      .limit(1);
    if (submission?.mode === "consult") return [];
    if (submission?.taskId && submission.studentId) {
      const problems = await db
        .select()
        .from(taskProblemResults)
        .where(
          and(
            eq(taskProblemResults.userId, submission.studentId),
            eq(taskProblemResults.taskId, submission.taskId),
            eq(taskProblemResults.source, "tests"),
          ),
        )
        .orderBy(asc(taskProblemResults.problemId));
      return Promise.all(
        problems.flatMap((problem) => {
          if (problem.files) {
            return problem.files.map(async ({ path, content }) => {
              const data = decodeFile(content);
              return {
                path,
                content,
                bytes: data.length,
                sha256: await contentHash(data),
                text: new TextDecoder().decode(data),
              };
            });
          }
          const data = new TextEncoder().encode(problem.code);
          return [
            Promise.resolve({
              path: problem.path,
              sha256: problem.sha256,
              bytes: data.length,
              content: bytesToBase64(data),
              text: problem.code,
            }),
          ];
        }),
      );
    }
  }
  if (!env.SUBMISSIONS_BUCKET) throw new ApiError("提出ファイルの保存先が未設定です", 503);
  return Promise.all(
    rows.map(async (f) => {
      const object = await env.SUBMISSIONS_BUCKET?.get(f.objectKey);
      if (!object) throw new ApiError("提出ファイルを読み出せませんでした", 503);
      const data = new Uint8Array(await object.arrayBuffer());
      return {
        path: f.path,
        sha256: f.sha256,
        bytes: f.bytes,
        content: bytesToBase64(data),
        text: new TextDecoder().decode(data),
      };
    }),
  );
}

/** 課題のロック (提出の保存・確定と共有)。確認A・Bの組のロックより先に取る。 */
export function taskSubmissionLockId(studentId: string, taskId: string) {
  return `task-submission:${studentId}:${taskId}`;
}

/**
 * 課題の進捗を、提出の記録から付け直す文。合格がある限り教材更新・再提出では取り消さない。
 * 合格が無ければ最新試行の状態を使う。AI の確認待ちだけが「AI が確認中」(submitted) になる。
 */
export function recomputeTaskProgress(
  db: Db,
  row: { studentId: string; taskId: string },
  now: Date,
) {
  return db
    .insert(taskProgress)
    .select(
      db
        .select({
          userId: sql<string>`${row.studentId}`.as("user_id"),
          taskId: sql<string>`${row.taskId}`.as("task_id"),
          status: sql<
            typeof taskProgress.$inferSelect.status
          >`case when verdict = 'pass' then case when review_source = 'ai' then 'ai-passed' else 'passed' end when verdict is not null then 'resubmit' else 'instructor-pending' end`.as(
            "status",
          ),
          contentHash: sql<string>`task_content_hash`.as("content_hash"),
          updatedAt: sql<Date>`${now.getTime()}`.as("updated_at"),
          // 初回の合格日は migration 0044 のトリガーが入れる。
          passedAt: sql<Date | null>`null`.as("passed_at"),
        })
        .from(submissions)
        .where(and(eq(submissions.studentId, row.studentId), eq(submissions.taskId, row.taskId)))
        .orderBy(desc(sql`case when verdict = 'pass' then 1 else 0 end`), desc(submissions.attempt))
        .limit(1),
    )
    .onConflictDoUpdate({
      target: [taskProgress.userId, taskProgress.taskId],
      set: {
        contentHash: sql`excluded.content_hash`,
        status: sql`excluded.status`,
        updatedAt: now,
      },
    });
}

/** AI の判定案と人の判定が、合格か否かで食い違うか。 */
function overridesAi(aiVerdict: "pass" | "resubmit", human: "pass" | "resubmit" | "fail") {
  return (aiVerdict === "pass") !== (human === "pass");
}

/**
 * 提出に当てた AI の結果のうち最新のもの (人の判定を AI の判定と比べるのに使う)。
 * `outcome` を渡すと、その結果 (AI で確定 / 人に回した) だけを見る。
 */
async function appliedAiReview(db: Db, submissionId: string, outcome: "confirmed" | "escalated") {
  const [applied] = await db
    .select({ id: aiReviews.id, proposedVerdict: aiReviews.proposedVerdict })
    .from(aiReviews)
    .where(
      and(
        eq(aiReviews.submissionId, submissionId),
        eq(aiReviews.outcome, outcome),
        eq(aiReviews.disposition, "applied"),
      ),
    )
    .orderBy(desc(aiReviews.createdAt))
    .limit(1);
  return applied ?? null;
}

/**
 * 覆したあとの初回の合格日を付け直す文。0044 のトリガーは「最初に合格した日」を同じ版の間
 * 保つので、覆した合格の日付が残ると、確認Bの定着を取り消した合格の日から判定してしまう。
 * 残っている合格 (同じ版) の最初の記録から付け直し、合格が残っていなければ消す。
 * 合格の記録が無い古い行は今の値を残す。
 */
export function resetPassedAt(db: Db, row: { studentId: string; taskId: string }) {
  const firstRemainingPass = sql`(select min(r.created_at) from submission_reviews r
    join submissions s on s.id = r.submission_id
    where s.student_id = ${row.studentId}
      and s.task_id = ${row.taskId} and s.verdict = 'pass' and r.verdict = 'pass'
      and s.task_content_hash = ${taskProgress.contentHash})`;
  return db
    .update(taskProgress)
    .set({
      passedAt: sql`case when ${taskProgress.status} in ('passed', 'ai-passed') then coalesce(${firstRemainingPass}, ${taskProgress.passedAt}) else null end`,
    })
    .where(and(eq(taskProgress.userId, row.studentId), eq(taskProgress.taskId, row.taskId)));
}

/** 管理者の判定と全問の提出による確定を、同じ課題ロックで直列化する。 */
export async function reviewTaskSubmission(
  db: Db,
  caller: Caller,
  id: string,
  verdict: "pass" | "resubmit" | "fail",
  notes: string,
  source: "human" | "tests" = "human",
  options: {
    waitMs?: number;
    requireUndecided?: boolean;
    requireAiVerdict?: "pass" | "resubmit";
  } = {},
) {
  const [initial] = await db.select().from(submissions).where(eq(submissions.id, id)).limit(1);
  if (!initial?.taskId || !initial.studentId) throw new ApiError("課題の提出が見つかりません", 404);
  const [meta] = await db
    .select({ sectionId: tasks.sectionId, pattern: tasks.pattern, variantOf: tasks.variantOf })
    .from(tasks)
    .where(eq(tasks.id, initial.taskId))
    .limit(1);
  // 確認A・Bは同じ単元・パターンの組で定着を判定するので、組のレビューを直列化する。
  // 課題ごとのロック (提出の保存と共有) の内側で取るので、取る順序は常に 課題 → 組。
  // 退役した類題は確認A・Bの組から除く。
  const scope: AssessmentScope | undefined =
    meta &&
    meta.variantOf === null &&
    (initial.taskKind === "assessment-a" || initial.taskKind === "assessment-b")
      ? { sectionId: meta.sectionId, pattern: meta.pattern }
      : undefined;
  const review = async () => {
    const [row] = await db.select().from(submissions).where(eq(submissions.id, id)).limit(1);
    if (!row?.taskId || !row.studentId) throw new ApiError("課題の提出が見つかりません", 404);
    // テスト確定のやり直しは、合格済みの行を二重に確定しない (ロックを取り直したあと)。
    if (source === "tests" && row.verdict === "pass") return row;
    // 問題つきの課題の合格は全問の提出だけ。1 問の相談を合格にすると、残りが未提出でも課題全体が合格になる。
    if (verdict === "pass" && source !== "tests" && row.taskSnapshot?.manifest.problems?.length)
      throw new ApiError(
        "問題つきの課題の相談は合格にできません。返信は再提出で送ってください",
        409,
      );
    const now = new Date();
    if (source === "tests" && verdict === "pass") {
      // 保存から確定までに manual が取り消されることがあるため、同じ課題のロック内で再確認する。
      const [current] = await db
        .select({ hash: tasks.contentHash, definition: tasks.definition })
        .from(tasks)
        .where(eq(tasks.id, row.taskId))
        .limit(1);
      const problems = readTaskDefinition(current?.definition ?? "").problems;
      if (problems || row.taskSnapshot?.manifest.problems?.length) {
        const saved = await db
          .select({
            problemId: taskProblemResults.problemId,
            contentHash: taskProblemResults.contentHash,
            creditHash: taskProblemResults.creditHash,
            source: taskProblemResults.source,
            styleStatus: taskProblemResults.styleStatus,
            path: taskProblemResults.path,
            code: taskProblemResults.code,
            files: taskProblemResults.files,
          })
          .from(taskProblemResults)
          .where(
            and(
              eq(taskProblemResults.userId, row.studentId),
              eq(taskProblemResults.taskId, row.taskId),
            ),
          );
        const [progress] = await db
          .select({ status: taskProgress.status })
          .from(taskProgress)
          .where(and(eq(taskProgress.userId, row.studentId), eq(taskProgress.taskId, row.taskId)))
          .limit(1);
        const currentHash = current?.hash ?? "";
        const taskPassed = progress?.status === "passed" || progress?.status === "ai-passed";
        const hashes = await loadTaskProblemHashes(db, {
          taskId: row.taskId,
          currentHash,
          rows: saved,
          taskPassed,
        });
        const counted = countedProblemIds(saved, currentHash, taskPassed, hashes);
        if (
          row.taskContentHash !== currentHash ||
          !problems?.every((problem) => counted.has(problem.id))
        ) {
          // 残っている課題の提出から状態を付け直し、本人の問題だけが残る場合は未提出に戻す。
          const scope = { studentId: row.studentId, taskId: row.taskId };
          const statements: [BatchItem<"sqlite">, ...BatchItem<"sqlite">[]] = [
            db.delete(submissions).where(eq(submissions.id, row.id)),
            db
              .delete(taskProgress)
              .where(
                and(
                  eq(taskProgress.userId, row.studentId),
                  eq(taskProgress.taskId, row.taskId),
                  sql`not exists (select 1 from submissions where student_id = ${row.studentId} and task_id = ${row.taskId})`,
                ),
              ),
            recomputeTaskProgress(db, scope, now),
          ];
          if (saved.some((problem) => problem.source === "tests"))
            statements.push(
              db
                .insert(taskProgress)
                .values({
                  userId: row.studentId,
                  taskId: row.taskId,
                  contentHash: current?.hash ?? row.taskContentHash ?? "",
                  status: "not-started",
                  updatedAt: now,
                })
                .onConflictDoNothing({ target: [taskProgress.userId, taskProgress.taskId] }),
            );
          statements.push(resetPassedAt(db, scope));
          await db.batch(statements);
          throw new ApiError(
            "問題の結果が変わっています。残りの問題を確認して提出してください",
            409,
          );
        }
      }
    }
    if (options.requireUndecided && row.verdict !== null)
      throw new ApiError("別の管理者が先に確定しました。提出を開き直してください", 409);
    const aiVerdict =
      row.reviewSource === "ai" && (row.verdict === "pass" || row.verdict === "resubmit")
        ? row.verdict
        : null;
    if (options.requireAiVerdict && aiVerdict !== options.requireAiVerdict)
      throw new ApiError(
        "この提出はもう AI の判定のままではありません。提出を開き直してください",
        409,
      );
    const overturned = source === "human" && aiVerdict !== null && overridesAi(aiVerdict, verdict);
    // この提出の合格を取り消す (AI の合格を覆す・人の合格を訂正する)。人の訂正では初回の合格日を
    // 残す (講師が自分の判定を直しただけで確認Bの予定をずらさない)。
    const revoked = row.verdict === "pass" && verdict !== "pass";
    const confirmedReview = overturned ? await appliedAiReview(db, id, "confirmed") : null;
    // 人に回した提出の最初の判定。AI の判定案と食い違えば覆した記録を残す。
    const escalatedReview =
      source === "human" && row.verdict === null && row.aiReviewStatus === "escalated"
        ? await appliedAiReview(db, id, "escalated")
        : null;
    const priorPasses =
      verdict === "pass"
        ? await db
            .select({ source: submissions.reviewSource })
            .from(submissions)
            .where(
              and(
                eq(submissions.studentId, row.studentId),
                eq(submissions.taskId, row.taskId),
                eq(submissions.verdict, "pass"),
              ),
            )
        : [];
    const replacesManualPass =
      priorPasses.length > 0 && priorPasses.every((pass) => pass.source === "manual");
    const statements: [BatchItem<"sqlite">, ...BatchItem<"sqlite">[]] = [
      db
        .update(submissions)
        .set({
          verdict,
          status: verdict === "pass" ? "passed" : verdict === "fail" ? "failed" : "resubmit",
          reviewNotes: notes,
          reviewTaskContentHash: row.taskContentHash,
          reviewSource: source,
          reviewedAt: now,
          reviewerId: source === "human" ? caller.id : null,
          ...(row.aiReviewStatus === "queued" ? { aiReviewStatus: "human" as const } : {}),
        })
        .where(eq(submissions.id, id)),
      db.delete(skillEvidence).where(eq(skillEvidence.submissionId, id)),
    ];
    // テスト確定は提出の review_source だけに残す。submission_reviews.source は ai と human
    // のままなので、ここには行を書かない。人の訂正は source human の行を足す。
    if (source !== "tests") {
      statements.splice(
        1,
        0,
        db.insert(submissionReviews).values({
          submissionId: id,
          taskContentHash: row.taskContentHash,
          source,
          reviewerId: source === "human" ? caller.id : null,
          verdict,
          notes,
          createdAt: now,
        }),
      );
    }
    if (overturned) {
      statements.push(
        db.insert(submissionChecks).values({
          submissionId: id,
          aiReviewId: confirmedReview?.id ?? null,
          reviewerId: caller.id,
          result: "overturned",
          comment: notes,
          createdAt: now,
        }),
      );
      if (confirmedReview && aiVerdict)
        statements.push(
          db.insert(aiReviewOverrides).values({
            submissionId: id,
            aiReviewId: confirmedReview.id,
            source: "post-check",
            aiVerdict,
            humanVerdict: verdict,
            reviewerId: caller.id,
            note: notes,
            createdAt: now,
          }),
        );
    }
    if (escalatedReview?.proposedVerdict && overridesAi(escalatedReview.proposedVerdict, verdict))
      statements.push(
        db.insert(aiReviewOverrides).values({
          submissionId: id,
          aiReviewId: escalatedReview.id,
          source: "final-review",
          aiVerdict: escalatedReview.proposedVerdict,
          humanVerdict: verdict,
          reviewerId: caller.id,
          note: notes,
          createdAt: now,
        }),
      );
    // 通知は課題のロックの中で読んだ保存前の行から決め、判定と同じ batch で書く。
    const notice = reviewNotification(row, verdict);
    if (notice && overturned && revoked) {
      // 覆したときは理由を知らせる (07 §6.4 の 6)。
      const reason = notes.trim();
      notice.title = `${row.assignmentTitle || "課題"} の合格が${verdict === "fail" ? "不合格" : "再提出"}に変わりました`;
      notice.body = `管理者が確認し、AI の合格を取り消しました。${reason ? `理由: ${reason.slice(0, 300)}` : "フィードバックを確認してください。"}`;
    }
    if (notice && source !== "tests") statements.push(db.insert(notifications).values(notice));
    if (verdict === "pass") {
      const basis =
        row.taskKind === "assessment-b" && scope
          ? await retentionBasis(db, row.studentId, scope)
          : null;
      for (const skillId of row.assessedSkills) {
        const level = retentionLevel(basis, row.submittedAt, skillId);
        statements.push(
          db.insert(skillEvidence).values({
            userId: row.studentId,
            skillId,
            level,
            submissionId: id,
            // 廃止予定の NOT NULL 列なので、固定値で保存する。
            assisted: false,
            createdAt: now,
          }),
        );
      }
    }
    if (verdict === "pass") {
      // 本人の合格への置き換えは、確定・証拠・進捗と同じ batch で行う。
      statements.push(
        db
          .delete(submissions)
          .where(
            and(
              eq(submissions.studentId, row.studentId),
              eq(submissions.taskId, row.taskId),
              eq(submissions.verdict, "pass"),
              eq(submissions.reviewSource, "manual"),
            ),
          ),
      );
    }
    statements.push(
      recomputeTaskProgress(db, { studentId: row.studentId, taskId: row.taskId }, now),
    );
    // 0044 のトリガーは初回日を保持するので、manual だけから本人の合格へ移るときだけ付け直す。
    if (replacesManualPass)
      statements.push(
        db
          .update(taskProgress)
          .set({ passedAt: now })
          .where(and(eq(taskProgress.userId, row.studentId), eq(taskProgress.taskId, row.taskId))),
      );
    // 進捗を付け直した後に置く (トリガーが残した覆した合格の日付を上書きする)。
    if (overturned && revoked)
      statements.push(resetPassedAt(db, { studentId: row.studentId, taskId: row.taskId }));
    await db.batch(statements);
    // 確認Aの判定が変わると、同じ組の確認Bの定着の前提も変わる。
    if (scope && row.taskKind === "assessment-a") await recomputeRetained(db, row.studentId, scope);
    const [after] = await db.select().from(submissions).where(eq(submissions.id, id)).limit(1);
    return after;
  };
  const locked = await withResourceLock(
    db,
    taskSubmissionLockId(initial.studentId, initial.taskId),
    async () => {
      if (!scope) return review();
      const inner = await withResourceLock(
        db,
        `task-assessment:${initial.studentId}:${scope.sectionId}:${scope.pattern}`,
        review,
        { ttlMs: 120_000, ...(options.waitMs ? { waitMs: options.waitMs } : {}) },
      );
      if (!inner.ran) throw new ApiError("別の提出・レビューを保存中です", 409);
      return inner.value;
    },
    { ttlMs: 120_000, ...(options.waitMs ? { waitMs: options.waitMs } : {}) },
  );
  if (!locked.ran) throw new ApiError("別の提出・レビューを保存中です", 409);
  return locked.value;
}

type AssessmentScope = { sectionId: string; pattern: string };

/**
 * 確認Bの合格を「定着」と数える前提。満たさなければ null。
 *
 * 同じ単元・同じパターンの有効な確認Aの今の版にすべて合格していて、
 * その最後の初回合格日の 7 学習日後 (`due`) 以降に提出したBだけが対象になる。
 * 課題は日程で閉じていないので、早く解いたBや無関係な課題の証跡では定着にしない。
 * そのうえで、それらの確認Aの支援なしの合格で証跡があるスキル (`skills`) に限る。
 */
async function retentionBasis(
  db: Db,
  studentId: string,
  scope: AssessmentScope,
): Promise<{ due: number; skills: Set<string> } | null> {
  const preceding = await db
    .select({
      id: tasks.id,
      hash: tasks.contentHash,
      progressHash: taskProgress.contentHash,
      status: taskProgress.status,
      passedAt: taskProgress.passedAt,
    })
    .from(tasks)
    .leftJoin(
      taskProgress,
      and(eq(taskProgress.taskId, tasks.id), eq(taskProgress.userId, studentId)),
    )
    .where(
      and(
        eq(tasks.sectionId, scope.sectionId),
        eq(tasks.kind, "assessment-a"),
        eq(tasks.pattern, scope.pattern),
        eq(tasks.active, true),
        // 退役した類題は確認Bの前提に数えない。
        isNull(tasks.variantOf),
      ),
    );
  // 対応するAがない教材ではBを定着の確認として扱わない。
  if (preceding.length === 0) return null;
  let lastPassed = 0;
  for (const a of preceding) {
    // 合格を訂正しても同じ版なら passed_at は残る (0044 のトリガー) ので、今の状態も見る。
    // 今の版の確認Aへの合格だけを数える (旧版の合格は進捗に残っても使わない)。
    if (
      !a.passedAt ||
      a.progressHash !== a.hash ||
      (a.status !== "passed" && a.status !== "ai-passed")
    )
      return null;
    lastPassed = Math.max(lastPassed, a.passedAt.getTime());
  }
  // 証跡も今の版の確認Aへの提出に限る。版が変わって確かめなくなったスキルの古い証跡は使わない。
  const evidence = await db
    .selectDistinct({ skillId: skillEvidence.skillId })
    .from(skillEvidence)
    .innerJoin(submissions, eq(submissions.id, skillEvidence.submissionId))
    .innerJoin(tasks, eq(tasks.id, submissions.taskId))
    .where(
      and(
        eq(skillEvidence.userId, studentId),
        eq(submissions.studentId, studentId),
        eq(submissions.taskContentHash, tasks.contentHash),
        inIds(
          submissions.taskId,
          preceding.map((a) => a.id),
        ),
      ),
    );
  return {
    due: studyDateStartMs(addStudyDays(toStudyDate(lastPassed), 7)),
    skills: new Set(evidence.map((e) => e.skillId)),
  };
}

/** 合格した確認Bの水準。 */
function retentionLevel(
  basis: { due: number; skills: Set<string> } | null,
  submittedAt: Date,
  skillId: string,
) {
  return basis && submittedAt.getTime() >= basis.due && basis.skills.has(skillId)
    ? ("retained" as const)
    : ("independent" as const);
}

/**
 * 確認Aの判定を確定・訂正したあと、同じ組の確認Bの証跡の水準を付け直す。
 * Aの合格を取り消せば定着は確認済みに戻り、合格に戻せば定着に戻る。
 */
async function recomputeRetained(db: Db, studentId: string, scope: AssessmentScope) {
  const rows = await db
    .select({
      id: skillEvidence.id,
      skillId: skillEvidence.skillId,
      level: skillEvidence.level,
      submittedAt: submissions.submittedAt,
    })
    .from(skillEvidence)
    .innerJoin(submissions, eq(submissions.id, skillEvidence.submissionId))
    .innerJoin(tasks, eq(tasks.id, submissions.taskId))
    .where(
      and(
        eq(submissions.studentId, studentId),
        eq(submissions.taskKind, "assessment-b"),
        eq(tasks.sectionId, scope.sectionId),
        eq(tasks.pattern, scope.pattern),
        // 退役した類題の履歴は更新しない。
        isNull(tasks.variantOf),
      ),
    );
  if (rows.length === 0) return;
  const basis = await retentionBasis(db, studentId, scope);
  const [first, ...rest] = rows.flatMap((r) => {
    const level = retentionLevel(basis, r.submittedAt, r.skillId);
    return level === r.level
      ? []
      : [db.update(skillEvidence).set({ level }).where(eq(skillEvidence.id, r.id))];
  });
  if (first) await db.batch([first, ...rest]);
}
