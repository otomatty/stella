import { asc, eq, sql } from "drizzle-orm";
import { Hono, type Context } from "hono";
import { isSelectableVisibility } from "@stella/shared/skill-map/evaluate";

import type { Db } from "../db/client.js";
import {
  placementAttempts,
  placementOptions,
  placementQuestions,
  placementTests,
  tasks,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { ApiError, canStudyAsLearner, errorResponse, getCaller } from "../lib/authz.js";
import {
  loadPlacementStates,
  placementAllowed,
  placementAvailability,
  PLACEMENT_RETRY_MS,
  problemKey,
  type PlacementProblem,
} from "../lib/placement.js";
import { isExactSelection } from "../lib/quiz-grading.js";
import { loadSkillMapSource, wantsDevReveal } from "../lib/skill-map-data.js";
import { inIds } from "../lib/sql-in.js";
import { readTaskDefinition } from "../lib/task-problem-submission.js";
import { evaluateSkillMapFor, UNSELECTABLE_STAGE_MESSAGE } from "./skill-map.js";

export const placementRoute = new Hono<{ Bindings: Env }>();

async function resolveStage(c: Context<{ Bindings: Env }>, stageId: string) {
  const { caller, db } = await getCaller(c);
  if (!canStudyAsLearner(caller.role)) throw new ApiError(UNSELECTABLE_STAGE_MESSAGE, 400);
  const source = await loadSkillMapSource(db, caller, { showAllIslands: wantsDevReveal(c) });
  const stage = source.stages.find(({ id }) => id === stageId);
  const result = evaluateSkillMapFor(source);
  if (
    !stage ||
    !placementAllowed(stage.category) ||
    !isSelectableVisibility(result.visibility.get(stageId) ?? "hidden") ||
    result.states.get(stageId) !== "locked"
  )
    throw new ApiError(UNSELECTABLE_STAGE_MESSAGE, 400);
  const [state] = await loadPlacementStates(
    db,
    caller.id,
    [stageId],
    source.stages.map(({ id }) => id),
  );
  if (!state) throw new ApiError(UNSELECTABLE_STAGE_MESSAGE, 400);
  return { db, caller, ...state };
}

async function questionsFor(db: Db, stageId: string) {
  const rows = await db
    .select({
      id: placementQuestions.id,
      kind: placementQuestions.kind,
      prompt: placementQuestions.prompt,
      body: placementQuestions.body,
      points: placementQuestions.points,
      order: placementQuestions.order,
      option: {
        id: placementOptions.id,
        label: placementOptions.label,
        order: placementOptions.order,
        correct: placementOptions.isCorrect,
      },
    })
    .from(placementQuestions)
    .innerJoin(placementOptions, eq(placementOptions.questionId, placementQuestions.id))
    .where(eq(placementQuestions.stageId, stageId))
    .orderBy(asc(placementQuestions.order), asc(placementOptions.order));
  type Option = (typeof rows)[number]["option"];
  const questions = new Map<
    string,
    Omit<(typeof rows)[number], "option"> & { options: Option[] }
  >();
  for (const { option, ...question } of rows) {
    const entry = questions.get(question.id);
    if (entry) entry.options.push(option);
    else questions.set(question.id, { ...question, options: [option] });
  }
  if (questions.size < 5) throw new ApiError("飛び級テストの教材を準備中です", 409);
  return [...questions.values()];
}

async function problemList(db: Db, problems: PlacementProblem[], passed: string[]) {
  const rows = await db
    .select({ id: tasks.id, title: tasks.title, definition: tasks.definition })
    .from(tasks)
    .where(
      inIds(
        tasks.id,
        problems.map(({ task_id }) => task_id),
      ),
    );
  return problems.map((problem) => {
    const row = rows.find(({ id }) => id === problem.task_id);
    const definition = readTaskDefinition(row?.definition ?? "");
    return {
      ...problem,
      title:
        definition.problems?.find(({ id }) => id === problem.problem_id)?.title ??
        row?.title ??
        problem.problem_id,
      passed: passed.includes(problemKey(problem)),
    };
  });
}

placementRoute.get("/api/placement/:stageId", async (c) => {
  try {
    const { db, test, attempt } = await resolveStage(c, c.req.param("stageId"));
    const state = placementAvailability(attempt, Date.now());
    c.header("Cache-Control", "no-store");
    if (attempt?.status === "code") {
      return c.json({
        ...state,
        status: "code",
        pass_rate: test.passRate,
        problems: await problemList(db, test.problems, attempt.passedProblems),
      });
    }
    if (!state.available) return c.json({ ...state, pass_rate: test.passRate });
    const questions = (await questionsFor(db, test.stageId)).map(({ options, ...question }) => ({
      ...question,
      options: options.map(({ id, label, order }) => ({ id, label, order })),
    }));
    return c.json({ ...state, pass_rate: test.passRate, questions });
  } catch (error) {
    return errorResponse(c, error);
  }
});

function parseAnswers(raw: unknown): (typeof placementAttempts.$inferInsert)["quizAnswers"] {
  if (!raw || typeof raw !== "object" || !("answers" in raw) || !Array.isArray(raw.answers))
    throw new ApiError("クイズの回答を指定してください", 400);
  const answers: unknown[] = raw.answers;
  return answers.map((row) => {
    if (
      !row ||
      typeof row !== "object" ||
      !("question_id" in row) ||
      typeof row.question_id !== "string" ||
      !("selected_option_ids" in row) ||
      !Array.isArray(row.selected_option_ids) ||
      !row.selected_option_ids.length ||
      !row.selected_option_ids.every((id: unknown) => typeof id === "string") ||
      new Set(row.selected_option_ids).size !== row.selected_option_ids.length
    )
      throw new ApiError("クイズの回答を確認してください", 400);
    return { question_id: row.question_id, selected_option_ids: row.selected_option_ids };
  });
}

const RETRY_MESSAGE = "受験中か再受験までの待ち時間中です。受験状況を開き直してください";

placementRoute.post("/api/placement/:stageId/quiz", async (c) => {
  try {
    const { db, caller, test, attempt } = await resolveStage(c, c.req.param("stageId"));
    const now = Date.now();
    const state = placementAvailability(attempt, now);
    if (!state.available || state.in_progress) throw new ApiError(RETRY_MESSAGE, 409);

    const raw = await c.req.json<unknown>().catch(() => null);
    const answers = parseAnswers(raw);
    const questions = await questionsFor(db, test.stageId);
    const selected = new Map(
      answers.map(({ question_id, selected_option_ids }) => [question_id, selected_option_ids]),
    );
    if (answers.length !== questions.length || selected.size !== questions.length)
      throw new ApiError("すべての設問に回答してください", 400);
    let score = 0;
    let max = 0;
    for (const question of questions) {
      const ids = selected.get(question.id);
      if (!ids || ids.some((id) => !question.options.some((option) => option.id === id)))
        throw new ApiError("クイズの回答を確認してください", 400);
      const correct = question.options.filter((option) => option.correct).map(({ id }) => id);
      if (isExactSelection(new Set(correct), new Set(ids))) score += question.points;
      max += question.points;
    }

    const passed = score / max >= test.passRate;
    const status = passed ? "code" : "failed";
    // 条件確認と挿入を D1 の 1 文にまとめ、連打で受験を重複させない。
    const inserted = await db.run(sql`
      insert into ${placementAttempts} (id, user_id, stage_id, status, quiz_score, quiz_max,
        quiz_answers, started_at, finished_at)
      select ${crypto.randomUUID()}, ${caller.id}, t.stage_id, ${status}, ${score}, ${max},
        ${JSON.stringify(answers)}, ${now}, ${passed ? null : now}
      from ${placementTests} t
      where t.stage_id = ${test.stageId} and t.content_hash = ${test.contentHash}
        and not exists (
          select 1 from ${placementAttempts} a
          where a.user_id = ${caller.id} and a.stage_id = t.stage_id
            and (a.status in ('code', 'passed') or a.finished_at > ${now - PLACEMENT_RETRY_MS})
        )
    `);
    if (!inserted.meta.changes) throw new ApiError(RETRY_MESSAGE, 409);
    c.header("Cache-Control", "no-store");
    return c.json({
      status,
      passed,
      quiz_score: score,
      quiz_max: max,
      ...(passed
        ? { problems: await problemList(db, test.problems, []) }
        : { retry_at: new Date(now + PLACEMENT_RETRY_MS).toISOString() }),
    });
  } catch (error) {
    return errorResponse(c, error);
  }
});
