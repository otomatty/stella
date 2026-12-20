import { currentStyleReviews, styleHistory } from "../lib/problem-style-review.js";
import { type Context, type Handler, Hono } from "hono";
import { and, asc, desc, eq, inArray, isNull } from "drizzle-orm";
import { loadProblemRevisionHashes, type ProblemHashCache } from "../lib/task-problem-hashes.js";
import {
  completeCarriedProblemTask,
  countedProblemIds,
  readTaskDefinition,
} from "../lib/task-problem-submission.js";
import {
  parsePublicTaskBundle,
  readPublicTaskFiles,
  type TaskBundleResponse,
  type TaskProblemItem,
  type TaskSummary,
} from "@stella/shared/tasks/catalog";
import {
  EXTENSION_VERSION_PARAM,
  extensionSatisfies,
  extensionUpgradeMessage,
  PLACEMENT_EXTENSION_VERSION,
  requiredExtensionVersion,
} from "@stella/shared/tasks/extension-compat";
import { normalizeForHash, sha256Hex } from "@stella/shared/tasks/hash";
import { starterCodeHash } from "@stella/shared/tasks/starter-code";
import { decodeFile, matchesPattern } from "@stella/shared/tasks/submission";
import { type ProblemResultSource, problemStepLabel } from "@stella/shared/tasks/problem-steps";
import { problemFiles, type TaskProblem } from "@stella/shared/tasks/problems";
import { problemFigurePath, verifiedProblemPng } from "@stella/shared/tasks/problem-figures";
import type { TaskKind } from "@stella/shared/tasks/manifest";
import { isSafeRelativePattern } from "@stella/shared/tasks/manifest";
import { type LocalRunReport, parseLocalRunReport } from "@stella/shared/tasks/local-report";
import type { Db } from "../db/client.js";
import type { Env } from "../env.js";
import {
  sections,
  submissions,
  taskProblemResults,
  taskProgress,
  taskRevisions,
  tasks,
} from "../db/schema.js";
import { ApiError, type Caller, errorResponse, getCaller, isStaffRole } from "../lib/authz.js";
import { loadLivePlacementTaskAttempts } from "../lib/placement-access.js";
import { problemKey } from "../lib/placement.js";
import {
  canAccessTask,
  canAccessTasks,
  canReadTaskWithPlacement,
  taskReadAccess,
} from "../lib/task-access.js";
import { loadStageStepLocks, PROBLEM_STEPS_NOT_READY } from "../lib/task-problem-steps.js";
import { loadTaskRefs } from "../lib/task-refs.js";
import { autoCompleteStagesIfMet } from "../lib/stage-auto-complete.js";
import { clientIp } from "../lib/audit.js";
import { addLegacyPassedProblems, legacyTaskPassAt } from "../lib/task-pass-source.js";
import { stageTaskState } from "../lib/task-completion.js";
import { localRunUpsert } from "../lib/task-support.js";

export const tasksRoute = new Hono<{ Bindings: Env }>();

function problemResultFields(
  saved: { source: "tests" | "manual"; firstPassedAt: Date } | undefined,
  legacyPassedAt: Date | null | undefined,
) {
  const source: ProblemResultSource | null =
    saved?.source ?? (legacyPassedAt ? "legacy-pass" : null);
  return {
    status: source ? "passed" : "not-submitted",
    source,
    firstPassedAt: (saved?.firstPassedAt ?? legacyPassedAt)?.toISOString() ?? null,
  };
}

function styleResultFields(
  id: string,
  currentHash: string,
  reviews: Awaited<ReturnType<typeof currentStyleReviews>> | undefined,
  revisions: import("../lib/task-problem-hashes.js").ProblemRevisionHashes | undefined,
) {
  const review = reviews?.get(id);
  if (!review?.styleStatus) return {};
  const current = revisions?.get(currentHash)?.hashes[id];
  if (
    review.hash !== currentHash &&
    (!current || current !== revisions?.get(review.hash)?.hashes[id])
  )
    return {};
  return { styleStatus: review.styleStatus, styleFeedback: review.styleFeedback };
}

async function ownProblemFiles(
  c: Context<{ Bindings: Env }>,
  db: Db,
  userId: string,
  taskId: string,
  counted: ReadonlyMap<
    string,
    { source: "tests" | "manual"; contentHash: string; creditHash?: string | null }
  >,
) {
  const problemId = c.req.query("problemId");
  if (!problemId) return {};
  c.header("Cache-Control", "no-store");
  const saved = counted.get(problemId);
  if (saved?.source !== "tests") return { files: null };
  const [result] = await db
    .select({
      path: taskProblemResults.path,
      code: taskProblemResults.code,
      files: taskProblemResults.files,
      creditFromId: taskProblemResults.creditFromId,
    })
    .from(taskProblemResults)
    .where(
      and(
        eq(taskProblemResults.taskId, taskId),
        eq(taskProblemResults.userId, userId),
        eq(taskProblemResults.problemId, problemId),
        eq(taskProblemResults.contentHash, saved.contentHash),
        saved.creditHash
          ? eq(taskProblemResults.creditHash, saved.creditHash)
          : isNull(taskProblemResults.creditHash),
        eq(taskProblemResults.source, "tests"),
      ),
    )
    .limit(1);
  if (!result) return { files: null };
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: false });
  const files =
    result.files?.map(({ path, content }) => {
      try {
        return { path, text: decoder.decode(decodeFile(content)) };
      } catch {
        return { path, text: null };
      }
    }) ?? (result.path ? [{ path: result.path, text: result.code }] : []);
  // 提出履歴は本人に残す。新しい問題の解答として古いコードを扱わない。
  if (saved.creditHash)
    return { files: null, previousFiles: files, creditFromId: result.creditFromId };
  return { files };
}

async function stageTaskList(
  c: Context<{ Bindings: Env }, "/api/tasks/for-stage/:stageId">,
  finalize: boolean,
  hashCache?: ProblemHashCache,
): Promise<Response> {
  try {
    const { caller, db } = await getCaller(c);
    const stageId = c.req.param("stageId");
    if (!(await canAccessTasks(db, caller, stageId)))
      throw new ApiError("task stage not found", 404);
    // definition と bundle と task_private は一覧の SELECT に含めない。退役した類題は
    // ステージの課題一覧から除く。
    const rows = await db
      .select({
        id: tasks.id,
        sectionId: tasks.sectionId,
        title: tasks.title,
        kind: tasks.kind,
        pattern: tasks.pattern,
        skills: tasks.skills,
        estimatedMinutes: tasks.estimatedMinutes,
        lessonId: tasks.lessonId,
        contentHash: tasks.contentHash,
      })
      .from(tasks)
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .where(and(eq(sections.stageId, stageId), eq(tasks.active, true), isNull(tasks.variantOf)))
      .orderBy(asc(sections.order), asc(tasks.order));
    const progress =
      rows.length === 0
        ? []
        : await db
            .select({
              taskId: taskProgress.taskId,
              status: taskProgress.status,
              contentHash: taskProgress.contentHash,
            })
            .from(taskProgress)
            .innerJoin(tasks, eq(tasks.id, taskProgress.taskId))
            .innerJoin(sections, eq(sections.id, tasks.sectionId))
            .where(
              and(
                eq(taskProgress.userId, caller.id),
                eq(sections.stageId, stageId),
                eq(tasks.active, true),
                isNull(tasks.variantOf),
              ),
            );
    const progressByTaskId = new Map(progress.map((p) => [p.taskId, p]));
    const [locks, refsByTask] = await Promise.all([
      rows.length ? loadStageStepLocks(db, caller.id, stageId, { hashCache }) : null,
      rows.length ? loadTaskRefs(db, caller, { stageId }) : undefined,
    ]);
    const possibleCompletions: { summary: TaskSummary; contentHash: string }[] = [];
    const result: (TaskSummary & { problems_total?: number; problems_passed?: number })[] =
      rows.map(({ contentHash, ...task }) => {
        const p = progressByTaskId.get(task.id);
        const status = stageTaskState(contentHash, p);
        const base = {
          ...task,
          kind: task.kind as TaskKind,
          status,
          refs: refsByTask?.get(task.id)?.get("") ?? [],
        };
        const problemTask = locks?.byTask.get(task.id);
        if (!problemTask) return base;
        const {
          problems,
          saved,
          counted: passed,
          ready,
          steps,
          runner,
          legacyPassedAt,
        } = problemTask;
        const savedById = new Map(saved.map((row) => [row.problemId, row]));
        const styleFields = (id: string) => {
          const row = savedById.get(id);
          const current = locks?.hashes.get(task.id)?.get(contentHash)?.hashes[id];
          const same =
            row?.contentHash === contentHash ||
            (current &&
              current === locks?.hashes.get(task.id)?.get(row?.contentHash ?? "")?.hashes[id]);
          return {
            ...(problems.some((problem) => problem.id === id && problem.style)
              ? { hasStyle: true as const }
              : {}),
            ...(same && row?.styleStatus ? { styleStatus: row.styleStatus } : {}),
          };
        };
        const completionFields = (id: string) => {
          const row = savedById.get(id);
          const { source: resultSource, firstPassedAt } = problemResultFields(
            passed.has(id) ? row : undefined,
            row ? undefined : legacyPassedAt,
          );
          return resultSource ? { resultSource, firstPassedAt } : {};
        };
        const problemRefs = (problemId: string) => refsByTask?.get(task.id)?.get(problemId) ?? [];
        const problemSteps = ready
          ? steps.map(({ blocking: _blocking, ...step }) => {
              const locked = step.state === "locked-video" || step.state === "locked-previous";
              return {
                id: step.id,
                title: step.title,
                label: step.label,
                stepLessonId: step.stepLessonId,
                state: step.state,
                refs: problemRefs(step.id),
                ...completionFields(step.id),
                ...styleFields(step.id),
                ...(locked
                  ? { afterLessonId: step.afterLessonId, afterTitle: step.afterTitle }
                  : {}),
              };
            })
          : undefined;
        const stepByProblem = new Map(problemSteps?.map((step) => [step.id, step]));
        const problemItems = problems.flatMap<TaskProblemItem>((problem, index) => {
          const paths = runner && problemFiles(runner, problem.id, problem.folder);
          if (!paths && !problem.check) return [];
          const source = paths?.folder ? `${paths.source}/` : paths?.source;
          const statement = {
            ...(problem.statement === undefined ? {} : { statement: problem.statement }),
            ...(problem.figures ? { figures: problem.figures } : {}),
          };
          const step = stepByProblem.get(problem.id);
          if (step)
            return [
              {
                ...step,
                ...statement,
                ...(source && step.resultSource !== "legacy-pass" ? { source } : {}),
              },
            ];
          const state = passed.has(problem.id)
            ? "submitted"
            : problem.after
              ? "locked-video"
              : "open";
          const completion = completionFields(problem.id);
          return [
            {
              id: problem.id,
              title: problem.title,
              label: problemStepLabel(problem.title, index),
              ...completion,
              ...styleFields(problem.id),
              ...statement,
              ...(source && completion.resultSource !== "legacy-pass" ? { source } : {}),
              state,
              refs: problemRefs(problem.id).filter((ref) => !ref.auto),
            },
          ];
        });
        const summary = {
          ...base,
          ...(problemSteps ? { problems: problemSteps } : {}),
          problem_items: problemItems,
          problems_total: problems.length,
          problems_passed: problems.filter((problem) => passed.has(problem.id)).length,
        };
        if (
          finalize &&
          status !== "passed" &&
          status !== "ai-passed" &&
          p?.status !== "resubmit" &&
          summary.problems_passed === problems.length &&
          saved.some((row) => row.contentHash !== contentHash && passed.has(row.problemId))
        ) {
          possibleCompletions.push({ summary, contentHash });
        }
        return summary;
      });
    let completedTask = false;
    let refresh = false;
    for (const { summary, contentHash } of possibleCompletions) {
      const completion = await completeCarriedProblemTask(
        db,
        caller,
        summary.id,
        contentHash,
        locks?.hashes,
      );
      if (completion === "refresh") refresh = true;
      else if (completion) {
        summary.status = "passed";
        completedTask = true;
      }
    }
    if (completedTask) {
      await autoCompleteStagesIfMet(db, {
        actor: caller,
        userId: caller.id,
        stageIds: [stageId],
        ip: clientIp(c),
      });
    }
    return refresh ? stageTaskList(c, false, locks?.hashes) : c.json({ tasks: result });
  } catch (err) {
    return errorResponse(c, err);
  }
}
tasksRoute.get("/api/tasks/for-stage/:stageId", (c) => stageTaskList(c, true));

/**
 * `after` の無い課題は、ロック判定をせず、この課題の結果だけを版とコードを同じ読み取りで数える。
 */
async function ungatedProblemResults(
  c: Context<{ Bindings: Env }>,
  db: Db,
  caller: Caller,
  finalize: boolean,
  hashCache: ProblemHashCache | undefined,
  row: { id: string; stageId: string; contentHash: string; problems: TaskProblem[] },
): Promise<Response> {
  const { problems } = row;
  const saved = await db
    .select({
      problemId: taskProblemResults.problemId,
      contentHash: taskProblemResults.contentHash,
      creditHash: taskProblemResults.creditHash,
      firstPassedAt: taskProblemResults.firstPassedAt,
      styleStatus: taskProblemResults.styleStatus,
      source: taskProblemResults.source,
      path: taskProblemResults.path,
      code: taskProblemResults.code,
      files: taskProblemResults.files,
    })
    .from(taskProblemResults)
    .where(and(eq(taskProblemResults.userId, caller.id), eq(taskProblemResults.taskId, row.id)));
  const [progress] = await db
    .select({ status: taskProgress.status, legacyPassedAt: legacyTaskPassAt() })
    .from(taskProgress)
    .where(and(eq(taskProgress.userId, caller.id), eq(taskProgress.taskId, row.id)))
    .limit(1);
  let taskPassed = progress?.status === "passed" || progress?.status === "ai-passed";
  const cache = hashCache ?? new Map();
  const revisions = (
    await loadProblemRevisionHashes(
      db,
      [{ taskId: row.id, currentHash: row.contentHash, rows: saved, taskPassed }],
      cache,
    )
  ).get(row.id);
  const passedIds = addLegacyPassedProblems(
    countedProblemIds(saved, row.contentHash, taskPassed, revisions),
    problems,
    progress?.legacyPassedAt,
  );
  const byId = new Map(
    saved.filter((item) => passedIds.has(item.problemId)).map((item) => [item.problemId, item]),
  );
  const passedProblems = problems.filter((problem) => passedIds.has(problem.id)).length;
  if (
    finalize &&
    !taskPassed &&
    progress?.status !== "resubmit" &&
    passedProblems === problems.length &&
    saved.some(
      (result) => passedIds.has(result.problemId) && result.contentHash !== row.contentHash,
    )
  ) {
    const completion = await completeCarriedProblemTask(db, caller, row.id, row.contentHash, cache);
    if (completion === "refresh") return ungatedProblemResults(c, db, caller, false, cache, row);
    taskPassed = completion;
    if (taskPassed) {
      await autoCompleteStagesIfMet(db, {
        actor: caller,
        userId: caller.id,
        stageIds: [row.stageId],
        ip: clientIp(c),
      });
    }
  }
  const refsByTask = await loadTaskRefs(db, caller, { taskId: row.id });
  const refsByProblem = refsByTask.get(row.id);
  const reviews = problems.some(({ style }) => style)
    ? await currentStyleReviews(db, caller.id, row.id)
    : undefined;
  return c.json({
    refs: refsByProblem?.get("") ?? [],
    ...(await ownProblemFiles(c, db, caller.id, row.id, byId)),
    problems: problems.map(({ id, title }) => ({
      id,
      title,
      refs: (refsByProblem?.get(id) ?? []).filter((ref) => !ref.auto),
      ...problemResultFields(byId.get(id), progress?.legacyPassedAt),
      ...styleResultFields(id, row.contentHash, reviews, revisions),
    })),
    passedProblems,
    totalProblems: problems.length,
    taskPassed,
  });
}

/**
 * 問題つきの課題の、本人の問題の状態。一覧は今の版の problems。問題の無い課題は 404。
 */
async function problemResults(
  c: Context<{ Bindings: Env }>,
  finalize: boolean,
  hashCache?: ProblemHashCache,
): Promise<Response> {
  try {
    const { caller, db } = await getCaller(c);
    const taskId = c.req.query("taskId") ?? "";
    const [row] = await db
      .select({
        id: tasks.id,
        stageId: sections.stageId,
        variantOf: tasks.variantOf,
        contentHash: tasks.contentHash,
        definition: taskRevisions.definition,
      })
      .from(tasks)
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .innerJoin(
        taskRevisions,
        and(eq(taskRevisions.taskId, tasks.id), eq(taskRevisions.contentHash, tasks.contentHash)),
      )
      .where(and(eq(tasks.id, taskId), eq(tasks.active, true)))
      .limit(1);
    if (!row) throw new ApiError("課題が見つかりません", 404);
    const authored = readTaskDefinition(row.definition).problems;
    if (!authored) throw new ApiError("課題が見つかりません", 404);
    if (!(await canAccessTask(db, caller, row))) {
      const attempts = await loadLivePlacementTaskAttempts(db, caller, row);
      if (!attempts.length) throw new ApiError("課題が見つかりません", 404);
      const required = new Set(
        attempts.flatMap(({ problems }) =>
          problems.filter(({ task_id }) => task_id === row.id).map(({ problem_id }) => problem_id),
        ),
      );
      const problems = authored
        .filter(({ id }) => required.has(id))
        .map(({ id, title }) => {
          const key = problemKey({ task_id: row.id, problem_id: id });
          const passed = attempts.some(({ passedProblems }) => passedProblems.includes(key));
          return {
            id,
            title,
            status: passed ? "passed" : "not-submitted",
            source: passed ? "tests" : null,
            firstPassedAt: null,
          };
        });
      const passedProblems = problems.filter(({ status }) => status === "passed").length;
      return c.json({
        problems,
        passedProblems,
        totalProblems: problems.length,
        taskPassed: problems.length > 0 && passedProblems === problems.length,
        // 受験者は、飛び級テストの指定の問題だけを解く。拡張はこれ以外の問題を案内しない。
        placement: { problemIds: problems.map(({ id }) => id) },
      });
    }
    if (!authored.some((problem) => problem.after)) {
      return ungatedProblemResults(c, db, caller, finalize, hashCache, {
        id: row.id,
        stageId: row.stageId,
        contentHash: row.contentHash,
        problems: authored,
      });
    }
    const locks = await loadStageStepLocks(db, caller.id, row.stageId, {
      hashCache,
    });
    const problemTask = locks.byTask.get(row.id);
    if (!problemTask) throw new ApiError("課題が見つかりません", 404);
    const { problems, saved, counted: passedIds, status, legacyPassedAt } = problemTask;
    let taskPassed = status === "passed" || status === "ai-passed";
    const byId = new Map(
      saved.filter((item) => passedIds.has(item.problemId)).map((item) => [item.problemId, item]),
    );
    const passedProblems = problems.filter((problem) => passedIds.has(problem.id)).length;
    if (
      finalize &&
      !taskPassed &&
      status !== "resubmit" &&
      passedProblems === problems.length &&
      saved.some(
        (result) => passedIds.has(result.problemId) && result.contentHash !== row.contentHash,
      )
    ) {
      const completion = await completeCarriedProblemTask(
        db,
        caller,
        row.id,
        row.contentHash,
        locks.hashes,
      );
      if (completion === "refresh") return problemResults(c, false, locks.hashes);
      taskPassed = completion;
      if (taskPassed) {
        await autoCompleteStagesIfMet(db, {
          actor: caller,
          userId: caller.id,
          stageIds: [row.stageId],
          ip: clientIp(c),
        });
      }
    }
    if (problemTask.gated && !problemTask.ready) throw new ApiError(PROBLEM_STEPS_NOT_READY, 503);
    const steps = problemTask.ready ? problemTask.steps : undefined;
    const placementOpen = new Set<string>();
    if (steps?.some((step) => step.state === "locked-video" || step.state === "locked-previous")) {
      const attempts = await loadLivePlacementTaskAttempts(db, caller, row);
      for (const attempt of attempts) {
        for (const problem of attempt.problems) {
          if (problem.task_id === row.id) placementOpen.add(problem.problem_id);
        }
      }
    }
    const entries = steps
      ? steps.map(({ id, title, state, stepLessonId, afterLessonId, afterTitle }) => {
          const locked = state === "locked-video" || state === "locked-previous";
          const opened = locked && placementOpen.has(id);
          return {
            id,
            title,
            state: opened ? "open" : state,
            stepLessonId,
            ...(locked && !opened ? { afterLessonId, afterTitle } : {}),
          };
        })
      : problems.map(({ id, title }) => ({ id, title }));
    const refsByTask = await loadTaskRefs(db, caller, { taskId: row.id });
    const refsByProblem = refsByTask.get(row.id);
    const reviews = problems.some(({ style }) => style)
      ? await currentStyleReviews(db, caller.id, row.id)
      : undefined;
    return c.json({
      ...(steps ? { gated: true } : {}),
      refs: refsByProblem?.get("") ?? [],
      ...(await ownProblemFiles(c, db, caller.id, row.id, byId)),
      problems: entries.map((problem) => {
        const refs = refsByProblem?.get(problem.id) ?? [];
        return {
          ...problem,
          refs: steps ? refs : refs.filter((ref) => !ref.auto),
          ...problemResultFields(byId.get(problem.id), legacyPassedAt),
          ...styleResultFields(problem.id, row.contentHash, reviews, locks.hashes.get(row.id)),
        };
      }),
      passedProblems,
      totalProblems: problems.length,
      taskPassed,
    });
  } catch (err) {
    return errorResponse(c, err);
  }
}
tasksRoute.get("/api/tasks/problem-style-history", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const taskId = c.req.query("taskId") ?? "";
    const problemId = c.req.query("problemId") ?? "";
    const [task] = await db
      .select({ id: tasks.id, stageId: sections.stageId, variantOf: tasks.variantOf })
      .from(tasks)
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .where(and(eq(tasks.id, taskId), eq(tasks.active, true)))
      .limit(1);
    if (!task || !(await canAccessTask(db, caller, task)))
      throw new ApiError("課題が見つかりません", 404);
    c.header("Cache-Control", "no-store");
    return c.json({ rows: await styleHistory(db, caller.id, taskId, problemId) });
  } catch (error) {
    return errorResponse(c, error);
  }
});

tasksRoute.get("/api/tasks/problem-results", (c) => problemResults(c, true));

function requireTaskExtensionVersion(
  c: Context<{ Bindings: Env }>,
  required: string | null,
  access?: "enrolled" | "placement",
) {
  if (
    access === "placement" &&
    !(required && extensionSatisfies(required, PLACEMENT_EXTENSION_VERSION))
  )
    required = PLACEMENT_EXTENSION_VERSION;
  if (required && !extensionSatisfies(c.req.query(EXTENSION_VERSION_PARAM), required))
    throw new ApiError(extensionUpgradeMessage(required), 426);
}

/** 一覧には図の位置と説明だけを載せる。開いた問題の公開配布から、その図だけを返す。 */
tasksRoute.get("/api/tasks/problem-figure", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const { taskId, problemId, sha256 } = c.req.query();
    const unavailable = new ApiError("図が見つかりません", 404);
    if (!taskId || !problemId || !/^[a-f0-9]{64}$/.test(sha256 ?? "")) throw unavailable;
    const [row] = await db
      .select({
        id: tasks.id,
        stageId: sections.stageId,
        variantOf: tasks.variantOf,
        bundle: tasks.bundle,
      })
      .from(tasks)
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .where(
        and(
          eq(tasks.id, taskId),
          isNull(tasks.variantOf),
          isStaffRole(caller.role) ? undefined : eq(tasks.active, true),
        ),
      )
      .limit(1);
    if (!row) throw unavailable;
    if (!isStaffRole(caller.role) && !(await canAccessTask(db, caller, row))) {
      const attempts = await loadLivePlacementTaskAttempts(db, caller, row);
      if (
        !attempts.some(({ problems }) =>
          problems.some((item) => item.task_id === row.id && item.problem_id === problemId),
        )
      )
        throw unavailable;
    }
    const { manifest, files } = parsePublicTaskBundle(JSON.parse(row.bundle));
    const problem = manifest.problems.find(({ id }) => id === problemId);
    if (!problem?.figures?.some((figure) => figure.sha256 === sha256)) throw unavailable;
    const png = files[problemFigurePath(sha256)];
    if (!png || !(await verifiedProblemPng(decodeFile(png), sha256))) throw unavailable;
    c.header("Cache-Control", "private, no-store");
    return c.json({ png });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 課題の公開配布ファイル (starter・tests・図・`.stella/task.json`)。 */
tasksRoute.get("/api/tasks/bundle", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const [row] = await db
      .select({
        id: tasks.id,
        bundle: tasks.bundle,
        contentHash: tasks.contentHash,
        stageId: sections.stageId,
        variantOf: tasks.variantOf,
      })
      .from(tasks)
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .where(and(eq(tasks.id, c.req.query("taskId") ?? ""), eq(tasks.active, true)))
      .limit(1);
    const access = row ? await taskReadAccess(db, caller, row) : null;
    if (!row || !access) throw new ApiError("task not found", 404);
    const bundle = parsePublicTaskBundle(JSON.parse(row.bundle));
    requireTaskExtensionVersion(c, requiredExtensionVersion(bundle.manifest), access);
    const response: TaskBundleResponse = {
      bundle,
    };
    return c.json(response);
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 問題形式に移る前の配布記録から、照合に必要な公開ファイルと glob を読む。 */
function readLegacyRevision(raw: unknown) {
  if (typeof raw !== "object" || raw === null || !("manifest" in raw) || !("files" in raw))
    return undefined;
  const { manifest } = raw;
  if (
    typeof manifest !== "object" ||
    manifest === null ||
    "problems" in manifest ||
    !("submit" in manifest) ||
    typeof manifest.submit !== "object" ||
    manifest.submit === null ||
    !("files" in manifest.submit)
  )
    return undefined;
  const editable = manifest.submit.files;
  const protectedPatterns = "protected" in manifest ? manifest.protected : [];
  const validPatterns = (patterns: unknown): patterns is string[] =>
    Array.isArray(patterns) &&
    patterns.every((pattern) => typeof pattern === "string" && isSafeRelativePattern(pattern));
  if (!validPatterns(editable) || !validPatterns(protectedPatterns)) return undefined;
  return {
    files: readPublicTaskFiles(raw.files),
    editable,
    protectedPatterns,
    stripProblemComment: false,
  };
}

/** 通常配布の過去のバージョンを照合するため、公開ファイルのハッシュだけを返す。 */
tasksRoute.get("/api/tasks/revision-files", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const [row] = await db
      .select({
        id: tasks.id,
        stageId: sections.stageId,
        variantOf: tasks.variantOf,
        bundle: taskRevisions.bundle,
      })
      .from(tasks)
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .innerJoin(
        taskRevisions,
        and(
          eq(taskRevisions.taskId, tasks.id),
          eq(taskRevisions.contentHash, c.req.query("contentHash") ?? ""),
        ),
      )
      .where(and(eq(tasks.id, c.req.query("taskId") ?? ""), eq(tasks.active, true)))
      .limit(1);
    const access = row ? await taskReadAccess(db, caller, row) : null;
    if (!row || !access) throw new ApiError("task not found", 404);
    const raw: unknown = JSON.parse(row.bundle);
    if (access === "placement") requireTaskExtensionVersion(c, PLACEMENT_EXTENSION_VERSION);
    let revision = readLegacyRevision(raw);
    if (!revision) {
      const { manifest, files } = parsePublicTaskBundle(raw);
      requireTaskExtensionVersion(c, requiredExtensionVersion(manifest), access);
      revision = {
        files,
        editable: manifest.submit.files,
        protectedPatterns: manifest.protected,
        stripProblemComment: manifest.runner === "static-preview",
      };
    }
    const { files, editable, protectedPatterns, stripProblemComment } = revision;
    const hashes = await Promise.all(
      Object.entries(files).map(async ([rel, encoded]) => {
        const bytes = Uint8Array.from(atob(encoded), (ch) => ch.charCodeAt(0));
        return [rel, bytes, await sha256Hex(normalizeForHash(bytes))] as const;
      }),
    );
    const codeHashes = Object.fromEntries(
      await Promise.all(
        hashes
          .filter(
            ([rel]) => matchesPattern(rel, editable) && !matchesPattern(rel, protectedPatterns),
          )
          .map(async ([rel, bytes]) => [
            rel,
            await starterCodeHash(bytes, stripProblemComment ? rel : undefined),
          ]),
      ),
    );
    return c.json({
      files: Object.fromEntries(hashes.map(([rel, , hash]) => [rel, hash])),
      codeHashes,
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});

tasksRoute.post("/api/tasks/fixed-start", (c) =>
  c.json({ error: "固定した開始点の配布は終了しました" }, 410),
);
tasksRoute.get("/api/tasks/help", (c) =>
  c.json({ error: "ヒント・解答例・解説の提供は終了しました" }, 410),
);
tasksRoute.post("/api/tasks/help/open", (c) =>
  c.json({ error: "ヒント・解答例・解説の提供は終了しました" }, 410),
);

tasksRoute.get("/api/tasks/review-status", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const [task] = await db
      .select({
        id: tasks.id,
        stageId: sections.stageId,
        variantOf: tasks.variantOf,
        contentHash: tasks.contentHash,
        progress: { status: taskProgress.status, contentHash: taskProgress.contentHash },
      })
      .from(tasks)
      .innerJoin(sections, eq(sections.id, tasks.sectionId))
      .leftJoin(
        taskProgress,
        and(eq(taskProgress.taskId, tasks.id), eq(taskProgress.userId, caller.id)),
      )
      .where(and(eq(tasks.id, c.req.query("taskId") ?? ""), eq(tasks.active, true)))
      .limit(1);
    if (!task || !(await canReadTaskWithPlacement(db, caller, task)))
      throw new ApiError("task not found", 404);
    const [latest] = await db
      .select({ id: submissions.id })
      .from(submissions)
      .where(and(eq(submissions.studentId, caller.id), eq(submissions.taskId, task.id)))
      .orderBy(desc(submissions.submittedAt), desc(submissions.attempt))
      .limit(1);
    return c.json({
      status: stageTaskState(c.req.query("contentHash") ?? task.contentHash, task.progress),
      latestSubmission: latest ?? null,
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/**
 * 手元の確認の結果を受け取る (#38)。受け取るのは要約だけで、コードやメッセージは来ない。
 *
 * 合格は従来の `/api/tasks/local-result`、失敗・エラーは `/api/tasks/local-runs` に分ける。
 * 旧 API は local-result の本文を検証せずに合格として扱うので、失敗を同じ道で送ると、
 * API を戻したときに失敗が「手元で合格」として残ってしまう。別の道なら旧 API は 404 で捨てる。
 */
const handleLocalRun =
  (accepts: "passed" | "failures"): Handler<{ Bindings: Env }> =>
  async (c) => {
    try {
      const { caller, db } = await getCaller(c);
      let raw: unknown;
      try {
        raw = await c.req.json();
      } catch {
        throw new ApiError("invalid JSON", 400);
      }
      let body: LocalRunReport;
      try {
        body = parseLocalRunReport(raw);
      } catch (e) {
        throw new ApiError(e instanceof Error ? e.message : "invalid local result", 400);
      }
      if ((body.outcome === "passed") !== (accepts === "passed"))
        throw new ApiError(
          accepts === "passed"
            ? "失敗・エラーは /api/tasks/local-runs に送ってください"
            : "合格は /api/tasks/local-result に送ってください",
          400,
        );
      const [row] = await db
        .select({
          id: tasks.id,
          contentHash: tasks.contentHash,
          stageId: sections.stageId,
          variantOf: tasks.variantOf,
          definition: tasks.definition,
        })
        .from(tasks)
        .innerJoin(sections, eq(sections.id, tasks.sectionId))
        .where(and(eq(tasks.id, body.taskId), eq(tasks.active, true)))
        .limit(1);
      if (!row) throw new ApiError("task not found", 404);
      if (!(await canAccessTask(db, caller, row, "write"))) {
        const attempts = await loadLivePlacementTaskAttempts(db, caller, row);
        if (!attempts.length) throw new ApiError("task not found", 404);
        return c.json({ ok: true });
      }
      if (row.contentHash !== body.contentHash)
        throw new ApiError("教材が更新されています。課題を開き直してください", 409);
      const runs = localRunUpsert(db, { userId: caller.id }, row, body);
      // 問題の確認結果は回数だけを記録し、課題の合格は全問の提出で決める。
      if (body.outcome !== "passed" || readTaskDefinition(row.definition).problems) {
        await runs;
        return c.json({ ok: true });
      }
      // 手元の合格は自己申告の記録。AI・講師の判定へ昇格させる経路にはしない。
      await db.batch([
        db
          .insert(taskProgress)
          .values({
            userId: caller.id,
            taskId: row.id,
            contentHash: row.contentHash,
            status: "local-passed",
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: [taskProgress.userId, taskProgress.taskId],
            set: { contentHash: row.contentHash, status: "local-passed", updatedAt: new Date() },
            setWhere: inArray(taskProgress.status, ["not-started", "local-passed", "resubmit"]),
          }),
        runs,
      ]);
      return c.json({ ok: true });
    } catch (err) {
      return errorResponse(c, err);
    }
  };

tasksRoute.post("/api/tasks/local-result", handleLocalRun("passed"));
tasksRoute.post("/api/tasks/local-runs", handleLocalRun("failures"));
