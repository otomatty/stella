import { and, eq, isNull, sql } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import {
  problemCheckPath,
  problemFiles,
  readStyleConditions,
  type TaskProblem,
} from "@stella/shared/tasks/problems";
import { isRunnerId, type RunnerId } from "@stella/shared/tasks/runners";
import { readProblemFigures } from "@stella/shared/tasks/problem-figures";
import { parsePublicTaskBundle, type TaskBundle } from "@stella/shared/tasks/catalog";
import { CI_PROBLEM_LABELS } from "@stella/shared/tasks/ci-run";
import { readProblemChecks } from "@stella/shared/tasks/manifest";
import { verifyTaskSubmission, type TaskSubmissionInput } from "@stella/shared/tasks/submission";
import type { Db } from "../db/client.js";
import {
  aiReviewJobs,
  sections,
  taskProblemStyleAttempts,
  skillEvidence,
  stages,
  submissions,
  taskPrivate,
  taskPrivateVersions,
  taskProblemResults,
  taskProgress,
  taskRevisions,
  tasks,
} from "../db/schema.js";
import { ApiError, type Caller } from "./authz.js";
import { loadLivePlacementTaskAttempts } from "./placement-access.js";
import { recordPlacementProblem, type PlacementTaskAttempt } from "./placement.js";
import { canAccessTask } from "./task-access.js";
import { loadCodingRuleSet } from "./coding-rule-set.js";
import { withResourceLock } from "./resource-lock.js";
import {
  loadTaskProblemHashes,
  loadProblemRevisionHashes,
  type ProblemHashCache,
  countableProblemResults,
  submittedProblemDependencies,
  submittedFolderDependencies,
  type SavedProblemResult,
  type ProblemRevisionHashes,
} from "./task-problem-hashes.js";
import { autoCompleteStagesIfMet, reclaimAutoCertificatesIfUnmet } from "./stage-auto-complete.js";
import { loadStageStepLocks, PROBLEM_STEPS_NOT_READY } from "./task-problem-steps.js";
import {
  recomputeTaskProgress,
  resetPassedAt,
  reviewTaskSubmission,
  taskSubmissionLockId,
} from "./task-submission.js";

import { checkCiRun, type CiRunCheckOptions } from "./ci-run-check.js";
import { inSubquery } from "./sql-in.js";
import { legacyTaskPassAt } from "./task-pass-source.js";

/** 問題の提出の応答。課題の提出行とは別。 */
export interface ProblemSubmissionResult {
  problemId: string;
  passedProblems: number;
  totalProblems: number;
  taskPassed: boolean;
  styleStatus?: "pending";
  styleAttemptId?: string;
}

export function isProblemSubmissionResult<T extends { id: string }>(
  value: ProblemSubmissionResult | T,
): value is ProblemSubmissionResult {
  return !("id" in value);
}

/** 合格済みなら全版、未合格なら今の版と、指紋が一致する前の版の問題を数える。 */
export function countedProblemIds(
  rows: readonly SavedProblemResult[],
  currentHash: string,
  taskPassed: boolean,
  revisions?: ProblemRevisionHashes,
): Set<string> {
  return new Set(
    countableProblemResults(rows, currentHash, taskPassed, revisions).map((row) => row.problemId),
  );
}

export interface TaskDefinitionView {
  problems: TaskProblem[] | null;
  assesses: string[];
  runner?: RunnerId;
}

/** 版の definition から、今数える問題と評価するスキルを読む。壊れていれば問題なし。 */
export function readTaskDefinition(definition: string): TaskDefinitionView {
  let parsed: unknown;
  try {
    parsed = JSON.parse(definition);
  } catch {
    return { problems: null, assesses: [] };
  }
  if (!parsed || typeof parsed !== "object") return { problems: null, assesses: [] };
  const record = parsed as {
    problems?: unknown;
    runner?: unknown;
    skills?: { assesses?: unknown };
  };
  const assesses = Array.isArray(record.skills?.assesses)
    ? record.skills.assesses.filter((id): id is string => typeof id === "string")
    : [];
  const runner = isRunnerId(record.runner) ? record.runner : undefined;
  // runner を持たない旧版の定義もある。明示された未知の runner では問題を数えない。
  if (
    (record.runner !== undefined && !runner) ||
    !Array.isArray(record.problems) ||
    record.problems.length === 0
  )
    return { problems: null, assesses };
  const problems: TaskProblem[] = [];
  const seen = new Set<string>();
  for (const item of record.problems) {
    if (!item || typeof item !== "object") continue;
    const id = "id" in item && typeof item.id === "string" ? item.id : "";
    const title = "title" in item && typeof item.title === "string" ? item.title.trim() : "";
    if (!id || !title || seen.has(id)) continue;
    seen.add(id);
    const after = "after" in item && typeof item.after === "string" ? item.after : "";
    const folder = "folder" in item && item.folder === true ? true : undefined;
    const check = "check" in item && item.check === true;
    const statement =
      "statement" in item && typeof item.statement === "string" ? item.statement : undefined;
    const figures = "figures" in item ? readProblemFigures(item.figures, statement) : null;
    const style = "style" in item ? readStyleConditions(item.style) : undefined;
    problems.push({
      id,
      title,
      ...(folder ? { folder } : {}),
      ...(check ? { check: true } : {}),
      ...(statement === undefined ? {} : { statement }),
      ...(figures ? { figures } : {}),
      ...(after ? { after } : {}),
      ...(style ? { style } : {}),
    });
  }
  return {
    problems: problems.length > 0 ? problems : null,
    assesses,
    ...(runner ? { runner } : {}),
  };
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

type ProblemTask = {
  id: string;
  stageId: string;
  stageTitle: string;
  sectionTitle: string | null;
  contentHash: string;
  stageSlug: string;
  variantOf: string | null;
  privateFiles: string | null;
};

export function assertCurrentProblemSubmission(contentHash: string, currentHash: string) {
  if (contentHash !== currentHash)
    throw new ApiError(
      "教材が更新されています。Web の課題文から「VS Code で開く」を押してください",
      409,
    );
}

export function pendingProblemCompletion(userId: string, taskId: string) {
  return and(
    eq(submissions.studentId, userId),
    eq(submissions.taskId, taskId),
    eq(submissions.submissionMode, "submit"),
    isNull(submissions.verdict),
    isNull(submissions.aiReviewStatus),
    sql`json_type(case when json_valid(${submissions.taskSnapshot}) then ${submissions.taskSnapshot} end, '$.manifest.problems') = 'array'`,
  );
}

/** 合格時に同じ問題の書き方を数えた自動判定だけを取り消す。 */
function usesStyleResult(problemId: string) {
  return sql<boolean>`exists (
    select 1 from json_each(
      case when json_valid(${submissions.taskSnapshot}) then ${submissions.taskSnapshot} end, '$.manifest.problems'
    ) p where case when p.type = 'object' then json_extract(p.value, '$.id') = ${problemId} and json_type(p.value, '$.style') = 'array' end
  )`;
}

export function revokeStyledProblemTaskPass(
  db: Db,
  userId: string,
  taskId: string,
  problemId: string,
  now: Date,
  reason: string,
  reviewerId?: string,
) {
  const scope = { studentId: userId, taskId };
  const affected = and(
    eq(submissions.studentId, userId),
    eq(submissions.taskId, taskId),
    eq(submissions.verdict, "pass"),
    eq(submissions.reviewSource, "tests"),
    usesStyleResult(problemId),
  );
  return [
    db
      .delete(skillEvidence)
      .where(
        inSubquery(
          skillEvidence.submissionId,
          db.select({ id: submissions.id }).from(submissions).where(affected),
        ),
      ),
    db
      .update(submissions)
      .set({
        verdict: "resubmit",
        status: "resubmit",
        reviewedAt: now,
        reviewerId: reviewerId ?? null,
        reviewNotes: reason,
      })
      .where(affected),
    recomputeTaskProgress(db, scope, now),
    resetPassedAt(db, scope),
  ] as const;
}

function nextAttempt(userId: string, taskId: string) {
  return sql`(select coalesce(max(attempt), 0) + 1 from submissions where student_id = ${userId} and task_id = ${taskId})`;
}

async function problemCompletionMetadata(db: Db, task: ProblemTask) {
  const ruleSetHash = (await loadCodingRuleSet(db, task.stageSlug)).hash;
  const privateVersion =
    task.privateFiles === null
      ? null
      : { hash: await sha256Hex(task.privateFiles), files: task.privateFiles };
  return { ruleSetHash, privateVersion };
}

type SubmissionInsert = typeof submissions.$inferInsert;

/** 課題ロック内で、同じ版の未確定の提出を共有する。 */
async function appendProblemCompletion(
  db: Db,
  userId: string,
  task: ProblemTask,
  bundle: TaskBundle,
  assesses: string[],
  writes: BatchItem<"sqlite">[],
  now: Date,
  { ruleSetHash, privateVersion }: Awaited<ReturnType<typeof problemCompletionMetadata>>,
  local?: Pick<SubmissionInsert, "localResult" | "testHashes" | "machineCheck">,
) {
  const [pending] = await db
    .select({ id: submissions.id, hash: submissions.taskContentHash })
    .from(submissions)
    .where(pendingProblemCompletion(userId, task.id))
    .limit(1);
  if (pending?.hash === task.contentHash) return pending.id;
  const values = {
    taskContentHash: task.contentHash,
    taskKind: bundle.manifest.kind,
    localResult: local?.localResult ?? null,
    testHashes: local?.testHashes ?? null,
    machineCheck: local?.machineCheck ?? null,
    explanation: "",
    debuggingRecord: null,
    taskSnapshot: { ...bundle, files: {} },
    assessedSkills: assesses,
    stageTitle: task.stageTitle,
    sectionTitle: task.sectionTitle,
    assignmentTitle: bundle.manifest.title,
    code: "",
    submittedAt: now,
    taskPrivateHash: privateVersion?.hash ?? null,
    ruleSetHash,
  } satisfies Partial<SubmissionInsert>;
  const id = pending?.id ?? crypto.randomUUID();
  writes.push(
    pending
      ? db.update(submissions).set(values).where(eq(submissions.id, id))
      : db.insert(submissions).values({
          ...values,
          id,
          studentId: userId,
          taskId: task.id,
          submissionMode: "submit",
          attempt: nextAttempt(userId, task.id),
          aiReviewStatus: null,
        }),
  );
  if (privateVersion) {
    writes.push(
      db
        .insert(taskPrivateVersions)
        .values({
          taskId: task.id,
          privateHash: privateVersion.hash,
          files: privateVersion.files,
          createdAt: now,
        })
        .onConflictDoNothing(),
    );
  }
  return id;
}

/** 管理者が最後の問題を済みにしたときと、手動の結果だけが引き継がれたときの合格。 */
export function manualTaskPassWrites(
  db: Db,
  userId: string,
  taskId: string,
  task: Pick<
    SubmissionInsert,
    "taskContentHash" | "taskKind" | "stageTitle" | "sectionTitle" | "assignmentTitle"
  >,
  reviewerId: string | null,
  reason: string,
  now: Date,
) {
  return [
    db.insert(submissions).values({
      ...task,
      id: crypto.randomUUID(),
      studentId: userId,
      taskId,
      submissionMode: "submit",
      code: "",
      reviewSource: "manual",
      verdict: "pass",
      status: "passed",
      reviewerId,
      reviewNotes: reason,
      reviewTaskContentHash: task.taskContentHash,
      submittedAt: now,
      reviewedAt: now,
      attempt: nextAttempt(userId, taskId),
    }),
    recomputeTaskProgress(db, { studentId: userId, taskId }, now),
  ] as const;
}

/** 問題の結果一覧を開いた時点で、引き継いだ結果だけでそろった課題の合格を記録する。 */
export async function completeCarriedProblemTask(
  db: Db,
  caller: Caller,
  taskId: string,
  expectedHash: string,
  hashCache?: ProblemHashCache,
  afterStyleReview = false,
): Promise<boolean | "refresh"> {
  const locked = await withResourceLock(
    db,
    taskSubmissionLockId(caller.id, taskId),
    async () => {
      const [task] = await db
        .select({
          id: tasks.id,
          stageId: stages.id,
          stageTitle: stages.title,
          stageSlug: stages.slug,
          sectionTitle: sections.title,
          variantOf: tasks.variantOf,
          contentHash: tasks.contentHash,
          definition: taskRevisions.definition,
          bundle: taskRevisions.bundle,
          privateFiles: taskPrivate.files,
        })
        .from(tasks)
        .innerJoin(sections, eq(sections.id, tasks.sectionId))
        .innerJoin(stages, eq(stages.id, sections.stageId))
        .innerJoin(
          taskRevisions,
          and(eq(taskRevisions.taskId, tasks.id), eq(taskRevisions.contentHash, tasks.contentHash)),
        )
        .leftJoin(taskPrivate, eq(taskPrivate.taskId, tasks.id))
        .where(and(eq(tasks.id, taskId), eq(tasks.active, true)))
        .limit(1);
      if (!task || task.contentHash !== expectedHash) return { passed: false };
      const [progress] = await db
        .select({ status: taskProgress.status })
        .from(taskProgress)
        .where(and(eq(taskProgress.taskId, taskId), eq(taskProgress.userId, caller.id)))
        .limit(1);
      const passes = await db
        .select({ id: submissions.id, reviewSource: submissions.reviewSource })
        .from(submissions)
        .where(
          and(
            eq(submissions.taskId, taskId),
            eq(submissions.studentId, caller.id),
            eq(submissions.verdict, "pass"),
          ),
        );
      // 書き方の確認が済んだとき、手動の合格だけの課題は本人の結果で置き換える。
      const canReplaceManualPass =
        afterStyleReview &&
        passes.length > 0 &&
        passes.every((row) => row.reviewSource === "manual");
      if (
        !canReplaceManualPass &&
        (progress?.status === "passed" || progress?.status === "ai-passed")
      )
        return { passed: true };
      // 人が差し戻した課題は、一覧を開いただけでは合格し直さない。
      if (progress?.status === "resubmit" && !afterStyleReview) return { passed: false };
      if (!canReplaceManualPass && passes.length > 0) return { passed: true };
      if (!(await canAccessTask(db, caller, task, "write"))) return { passed: false };
      const { problems, assesses } = readTaskDefinition(task.definition);
      if (!problems) return { passed: false };
      const saved = await db
        .select()
        .from(taskProblemResults)
        .where(
          and(eq(taskProblemResults.taskId, taskId), eq(taskProblemResults.userId, caller.id)),
        );
      const hashes = await loadProblemRevisionHashes(
        db,
        [{ taskId, currentHash: expectedHash, rows: saved }],
        hashCache,
      );
      const counted = countableProblemResults(saved, expectedHash, false, hashes.get(taskId));
      const currentIds = new Set(problems.map((problem) => problem.id));
      const results = counted.filter((row) => currentIds.has(row.problemId));
      if (canReplaceManualPass) {
        // 数える結果がすべて本人の提出になったときだけ置き換える。
        const personal = countableProblemResults(
          saved.filter((row) => row.source === "tests"),
          expectedHash,
          false,
          hashes.get(taskId),
        ).filter((row) => currentIds.has(row.problemId));
        if (personal.length !== problems.length) return { passed: true };
      } else if (
        results.length !== problems.length ||
        (!afterStyleReview && !results.some((row) => row.contentHash !== expectedHash))
      )
        return { passed: false };

      const bundle = parsePublicTaskBundle(JSON.parse(task.bundle));
      const now = new Date();
      if (!canReplaceManualPass && results.every((row) => row.source === "manual")) {
        const last = results.reduce((latest, row) =>
          row.updatedAt > latest.updatedAt ? row : latest,
        );
        await db.batch(
          manualTaskPassWrites(
            db,
            caller.id,
            taskId,
            {
              taskContentHash: expectedHash,
              taskKind: bundle.manifest.kind,
              stageTitle: task.stageTitle,
              sectionTitle: task.sectionTitle,
              assignmentTitle: bundle.manifest.title,
            },
            last.manualBy,
            last.manualReason ?? "",
            now,
          ),
        );
        return { passed: true };
      }
      const metadata = await problemCompletionMetadata(db, task);
      const writes: BatchItem<"sqlite">[] = [];
      const completionId = await appendProblemCompletion(
        db,
        caller.id,
        task,
        bundle,
        assesses,
        writes,
        now,
        metadata,
      );
      const [first, ...rest] = writes;
      if (first) await db.batch([first, ...rest]);
      return { passed: false, completionId };
    },
    { ttlMs: 120_000 },
  );
  if (!locked.ran) return afterStyleReview ? "refresh" : false;
  if (locked.value.completionId) {
    try {
      await reviewTaskSubmission(db, caller, locked.value.completionId, "pass", "", "tests");
      return true;
    } catch (error) {
      // 手動の済みが取り消されると、確定前の提出が削除される。
      if (error instanceof ApiError && error.status === 404) return "refresh";
      throw error;
    }
  }
  return locked.value.passed;
}

/**
 * 飛び級の受験は、書き方の条件をすべて満たした提出だけを数える。
 * 満たさない条件は、手元の照合と同じ「条件に合っていません」で返す。
 */
function placementStyleMessage(
  style: TaskProblem["style"],
  findings: { condition: number; matched: boolean }[] | undefined,
): string | null {
  if (!style?.length) return null;
  const lines = style.flatMap((condition, index) => {
    const finding = findings?.find((row) => row.condition === index);
    if (finding?.matched) return [];
    return [`条件に合っていません: ${condition.description ?? condition.target}`];
  });
  if (!lines.length) return null;
  return ["飛び級テストでは、書き方の条件もすべて満たしてください。", ...lines].join("\n");
}

/**
 * 問題つきの課題の提出。照合に落ちたら何も書かない。AI の待ち行列には積まない。
 * 数える問題が全部そろって、まだ合格していなければ、課題の提出を 1 行作って
 * ロックの外で `tests` として確定する (同じロックを取り直す)。
 * 合格にした直後に、その課題のステージの修了を判定する。
 */
export async function submitTaskProblem(
  db: Db,
  caller: Caller,
  input: TaskSubmissionInput,
  task: ProblemTask,
  bundle: TaskBundle,
  ciOptions?: CiRunCheckOptions,
  placement?: PlacementTaskAttempt[],
): Promise<ProblemSubmissionResult> {
  if (!input.problemId) throw new ApiError("拡張を更新してください", 400);
  const problemId = input.problemId;
  let verified: Awaited<ReturnType<typeof verifyTaskSubmission>>;
  try {
    verified = await verifyTaskSubmission(input, bundle);
  } catch (e) {
    throw new ApiError(e instanceof Error ? e.message : "提出が不正です", 400);
  }
  if (!verified.check.matched) throw new ApiError(verified.check.reasons.join("\n"), 400);
  const problem = bundle.manifest.problems?.find(({ id }) => id === problemId);
  const paths = problem && problemFiles(bundle.manifest.runner, problemId, problem.folder);
  const checkPath = problem && problemCheckPath(problem);
  const source = paths?.source ?? checkPath;
  if (!source) throw new ApiError("問題の ID が一覧にありません", 400);
  if (placement) {
    assertCurrentProblemSubmission(input.contentHash, task.contentHash);
    if (bundle.manifest.runner === "ci-deploy" || bundle.manifest.runner === "git-record")
      throw new ApiError("課題が見つかりません", 404);
    const styleMessage = placementStyleMessage(problem?.style, input.localResult.style);
    if (styleMessage) throw new ApiError(styleMessage, 400);
    return recordPlacementProblem(
      db,
      caller,
      placement,
      { task_id: task.id, problem_id: problemId },
      input.contentHash,
    );
  }
  if (checkPath && bundle.manifest.runner === "ci-deploy") {
    const claim = input.localResult.ci;
    if (!claim) throw new ApiError("CI の実行結果がありません", 400);
    let workflow: string;
    try {
      const text = new TextDecoder().decode(
        Uint8Array.from(atob(bundle.files[checkPath]), (c) => c.charCodeAt(0)),
      );
      const definition = readProblemChecks("ci-deploy", text, checkPath);
      if (definition.runner !== "ci-deploy") throw new Error("ワークフローの指定が必要です");
      workflow = definition.workflow;
    } catch {
      throw new ApiError("課題のワークフローの指定を読めません", 503);
    }
    const result = await checkCiRun({ claim, workflow }, ciOptions);
    if (result.status !== "verified") {
      const reasons = result.problems.map((reason) => CI_PROBLEM_LABELS[reason]).join("。");
      if (result.status === "mismatch")
        throw new ApiError(
          `CI の照合に食い違いがあります (ci-mismatch)。${reasons}。実行を確かめて出し直してください。`,
          409,
        );
      throw new ApiError(
        `CI の実行を照合できません (ci-unverified)。${reasons}。時間をおいて出し直してください。`,
        503,
      );
    }
  }
  const [file] = verified.files;
  if (!file && !paths?.folder && !checkPath)
    throw new ApiError("提出するファイルが不足しています", 400);
  const code = paths?.folder || checkPath ? "" : new TextDecoder().decode(file?.data);
  const files = paths?.folder
    ? input.files
        .map(({ path, content }) => ({ path, content }))
        .sort((a, b) => a.path.localeCompare(b.path))
    : checkPath
      ? []
      : null;
  const problemDependencies = checkPath
    ? []
    : files
      ? submittedFolderDependencies(bundle, problemId, files)
      : submittedProblemDependencies(bundle, source, code);
  const snapshot = {
    path: source,
    code,
    files,
    sha256: files ? await sha256Hex(JSON.stringify(files)) : (file?.sha256 ?? ""),
  };
  const now = new Date();
  const styleFindings = problem?.style ? input.localResult.style : undefined;
  const styleStatus: "pending" | null = styleFindings?.some(({ matched }) => !matched)
    ? "pending"
    : null;
  const styleAttemptId = styleFindings ? crypto.randomUUID() : null;
  const metadata = await problemCompletionMetadata(db, task);

  const locked = await withResourceLock(
    db,
    taskSubmissionLockId(caller.id, task.id),
    async () => {
      const saved = await db
        .select({
          problemId: taskProblemResults.problemId,
          source: taskProblemResults.source,
          contentHash: taskProblemResults.contentHash,
          creditHash: taskProblemResults.creditHash,
          path: taskProblemResults.path,
          code: taskProblemResults.code,
          files: taskProblemResults.files,
          styleStatus: taskProblemResults.styleStatus,
          styleAttemptId: taskProblemResults.styleAttemptId,
        })
        .from(taskProblemResults)
        .where(
          and(eq(taskProblemResults.userId, caller.id), eq(taskProblemResults.taskId, task.id)),
        );
      const [current] = await db
        .select({ definition: taskRevisions.definition })
        .from(taskRevisions)
        .where(
          and(eq(taskRevisions.taskId, task.id), eq(taskRevisions.contentHash, task.contentHash)),
        )
        .limit(1);
      const defined = readTaskDefinition(current?.definition ?? "");
      const currentProblems = defined.problems ?? [];
      const [progress] = await db
        .select({ status: taskProgress.status, legacyPassedAt: legacyTaskPassAt() })
        .from(taskProgress)
        .where(and(eq(taskProgress.userId, caller.id), eq(taskProgress.taskId, task.id)))
        .limit(1);
      const passedSubmissions = await db
        .select({
          id: submissions.id,
          reviewSource: submissions.reviewSource,
          usesStyle: (styleStatus ? usesStyleResult(problemId) : sql<boolean>`0`).mapWith(Boolean),
        })
        .from(submissions)
        .where(
          and(
            eq(submissions.studentId, caller.id),
            eq(submissions.taskId, task.id),
            eq(submissions.verdict, "pass"),
          ),
        );
      const revokePass =
        styleStatus &&
        passedSubmissions.some((row) => row.reviewSource === "tests" && row.usesStyle);
      const taskAlreadyPassed = revokePass
        ? passedSubmissions.some((row) => row.reviewSource !== "tests" || !row.usesStyle)
        : progress?.status === "passed" ||
          progress?.status === "ai-passed" ||
          passedSubmissions.length > 0;
      const canReplaceManualPass =
        passedSubmissions.length > 0 &&
        passedSubmissions.every((row) => row.reviewSource === "manual");
      let hashes: ProblemRevisionHashes | undefined;
      if (
        bundle.manifest.problemSteps === true ||
        (defined.problems?.some((problem) => problem.after) ?? false)
      ) {
        const locks = await loadStageStepLocks(db, caller.id, task.stageId, {
          verifyPassedTaskId: canReplaceManualPass ? task.id : undefined,
        });
        const problemTask = locks.byTask.get(task.id);
        const step = problemTask?.ready
          ? problemTask.steps.find((step) => step.id === problemId)
          : undefined;
        if (!step) throw new ApiError(PROBLEM_STEPS_NOT_READY, 503);
        if (step.blocking) {
          // 進行中の受験に含まれる問題は、今の版ならレッスンの順番を待たずに提出できる。
          const inPlacement =
            input.contentHash === task.contentHash &&
            (
              await loadLivePlacementTaskAttempts(db, caller, {
                id: task.id,
                stageId: task.stageId,
                variantOf: task.variantOf,
              })
            ).some(({ problems }) =>
              problems.some((item) => item.task_id === task.id && item.problem_id === problemId),
            );
          if (!inPlacement) {
            const ending = step.blocking.kind === "problem" ? "提出してください" : "終えてください";
            throw new ApiError(
              `この問題はまだ解けません。先に「${step.blocking.title}」を${ending}。`,
              409,
            );
          }
        }
        hashes = locks.hashes.get(task.id);
        if (input.contentHash !== task.contentHash && !hashes?.has(input.contentHash)) {
          const extra = await loadTaskProblemHashes(db, {
            taskId: task.id,
            currentHash: task.contentHash,
            rows: [{ contentHash: input.contentHash }],
            taskPassed: false,
          });
          if (extra) {
            const merged = new Map(hashes);
            for (const [key, value] of extra) if (!merged.has(key)) merged.set(key, value);
            hashes = merged;
          }
        }
      } else {
        hashes = await loadTaskProblemHashes(db, {
          taskId: task.id,
          currentHash: task.contentHash,
          rows:
            input.contentHash === task.contentHash
              ? saved
              : [...saved, { contentHash: input.contentHash }],
          taskPassed:
            input.contentHash === task.contentHash
              ? taskAlreadyPassed && !canReplaceManualPass
              : false,
        });
      }
      const submitted = [
        ...saved.filter((row) => row.problemId !== problemId),
        {
          problemId,
          source: "tests" as const,
          contentHash: input.contentHash,
          ...snapshot,
        },
      ];
      if (
        !countableProblemResults(submitted, task.contentHash, false, hashes).some(
          (row) => row.problemId === problemId,
        )
      )
        assertCurrentProblemSubmission(input.contentHash, task.contentHash);
      const results = submitted.map((row) =>
        row.problemId === problemId ? { ...row, styleStatus } : row,
      );
      const completedIds = countedProblemIds(results, task.contentHash, taskAlreadyPassed, hashes);
      const passedProblems = currentProblems.filter((problem) =>
        completedIds.has(problem.id),
      ).length;
      const totalProblems = currentProblems.length;
      const complete = totalProblems > 0 && passedProblems === totalProblems;
      let completionId: string | null = null;
      // 旧ドリルからの引き継ぎだけの問題は、本人が初めて提出した日から活動に数える。
      const firstSubmission = sql`(${taskProblemResults.source} = 'manual' or
        (${taskProblemResults.creditHash} is not null and ${taskProblemResults.attempts} = 0))`;
      const writes: BatchItem<"sqlite">[] = [
        db
          .insert(taskProblemResults)
          .values({
            userId: caller.id,
            taskId: task.id,
            problemId,
            contentHash: input.contentHash,
            ...snapshot,
            problemDependencies,
            attempts: 1,
            firstPassedAt: styleStatus ? new Date(0) : now,
            ...(styleAttemptId ? { styleStatus, styleAttemptId } : {}),
            updatedAt: now,
          })
          .onConflictDoUpdate({
            target: [
              taskProblemResults.userId,
              taskProblemResults.taskId,
              taskProblemResults.problemId,
            ],
            set: {
              contentHash: input.contentHash,
              creditHash: null,
              creditFromId: null,
              ...snapshot,
              problemDependencies,
              updatedAt: now,
              source: "tests",
              manualReason: null,
              manualBy: null,
              manualAt: null,
              styleStatus,
              styleAttemptId,
              styleReviewId: null,
              firstPassedAt: styleStatus
                ? sql`case when ${firstSubmission} then 0 else ${taskProblemResults.firstPassedAt} end`
                : sql`case when ${firstSubmission} or ${taskProblemResults.firstPassedAt} = 0 then ${now.getTime()} else ${taskProblemResults.firstPassedAt} end`,
              attempts: sql`${taskProblemResults.attempts} + 1`,
            },
          }),
      ];
      const previousAttempt = saved.find((row) => row.problemId === problemId);
      if (previousAttempt?.styleStatus === "pending" && previousAttempt.styleAttemptId) {
        writes.push(
          db
            .update(taskProblemStyleAttempts)
            .set({ status: "superseded" })
            .where(eq(taskProblemStyleAttempts.id, previousAttempt.styleAttemptId)),
        );
      }
      if (styleAttemptId && styleFindings) {
        // The existing queue and review tables are keyed by submission id. This
        // anchor has no task/learner relation in the general submissions feed.
        writes.unshift(
          db.insert(submissions).values({
            id: styleAttemptId,
            submissionMode: "style-review",
            stageTitle: task.stageTitle,
            sectionTitle: task.sectionTitle,
            assignmentTitle: problem?.title ?? problemId,
            code: "",
            submittedAt: now,
            taskPrivateHash: metadata.privateVersion?.hash,
          }),
          db.insert(taskProblemStyleAttempts).values({
            id: styleAttemptId,
            userId: caller.id,
            taskId: task.id,
            problemId,
            contentHash: input.contentHash,
            findings: styleFindings,
            conditions: problem?.style,
            status: styleStatus,
            submittedAt: now,
          }),
        );
        if (styleStatus && metadata.privateVersion)
          writes.push(
            db
              .insert(taskPrivateVersions)
              .values({
                taskId: task.id,
                privateHash: metadata.privateVersion.hash,
                files: metadata.privateVersion.files,
                createdAt: now,
              })
              .onConflictDoNothing(),
          );
        if (styleStatus)
          writes.push(
            db.insert(aiReviewJobs).values({
              submissionId: styleAttemptId,
              nextAttemptAt: now,
              enqueuedAt: now,
            }),
          );
      }
      if (revokePass)
        writes.push(
          ...revokeStyledProblemTaskPass(
            db,
            caller.id,
            task.id,
            problemId,
            now,
            "書き方を確認しています",
          ),
        );
      const personalIds = canReplaceManualPass
        ? countedProblemIds(
            results.filter((row) => row.source === "tests"),
            task.contentHash,
            false,
            hashes,
          )
        : undefined;
      const replacesManualPass =
        personalIds && currentProblems.every((problem) => personalIds.has(problem.id));
      if (complete && (!taskAlreadyPassed || replacesManualPass)) {
        completionId = await appendProblemCompletion(
          db,
          caller.id,
          task,
          bundle,
          defined.assesses,
          writes,
          now,
          metadata,
          {
            localResult: input.localResult,
            testHashes: input.protected,
            machineCheck: verified.check,
          },
        );
      }
      await db.batch(writes as [BatchItem<"sqlite">, ...BatchItem<"sqlite">[]]);
      return {
        passedProblems: progress?.legacyPassedAt ? totalProblems : passedProblems,
        totalProblems,
        taskPassed: taskAlreadyPassed,
        completionId,
        revokedPass: revokePass && !taskAlreadyPassed,
      };
    },
    { ttlMs: 120_000 },
  );
  if (!locked.ran) throw new ApiError("別の提出を保存中です。もう一度提出してください", 409);
  let taskPassed = locked.value.taskPassed;
  if (locked.value.revokedPass)
    await reclaimAutoCertificatesIfUnmet(db, {
      actor: caller,
      userId: caller.id,
      stageIds: [task.stageId],
    });
  if (locked.value.completionId) {
    await reviewTaskSubmission(db, caller, locked.value.completionId, "pass", "", "tests");
    taskPassed = true;
    // 合格で修了条件が揃ったらステージをクリアにする。判定の失敗は関数内で握る。
    await autoCompleteStagesIfMet(db, {
      actor: caller,
      userId: caller.id,
      stageIds: [task.stageId],
    });
  }
  return {
    problemId,
    passedProblems: locked.value.passedProblems,
    totalProblems: locked.value.totalProblems,
    taskPassed,
    ...(styleStatus && styleAttemptId ? { styleStatus, styleAttemptId } : {}),
  };
}
