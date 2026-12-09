/**
 * 特訓 API。何度も間違えた問題 (特訓中のカード) を、日をまたいで解き直す。
 *
 * カードを進めるのは、今日の復習と合わせて 1 学習日に 1 回まで (#424)。一覧は問題ごとに
 * 「今日」「今日は済」「明日以降」に分け (`@stella/shared/srs/training-plan`)、出題は
 * 今日の残りだけを返す。解答は今日の復習と同じ `POST /api/srs/answer` (mode = training)。
 */

import { and, asc, desc, exists, gte, lte, notExists, or, sql } from "drizzle-orm";
import { Hono } from "hono";
import {
  compareTrainingPlanItems,
  countTrainingPlan,
  trainingDayStatus,
} from "@stella/shared/srs/training-plan";
import type {
  SrsTrainingCount,
  SrsTrainingPlanItem,
  SrsTrainingQuestions,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";
import { studyDateStartMs, toStudyDate } from "@stella/shared/study/activity";
import { studyWeekStart } from "@stella/shared/study/week";

import type { Db } from "../db/client.js";
import type { Env } from "../env.js";
import { lessons, quizQuestions, reviewCards, stages } from "../db/schema.js";
import { errorResponse, getCaller, type Caller } from "../lib/authz.js";
import { selectAccessibleCards } from "../lib/srs-access.js";
import {
  countedAnswersOn,
  inTraining,
  loadMaterials,
  loadQuestions,
  mastered,
  materialsInQuestionOrder,
  queueCardFields,
  briefSourceFields,
  readingQuestionOf,
  sourceOf,
  cardQuestionId,
} from "../lib/srs-queries.js";

export const srsTrainingRoute = new Hono<{ Bindings: Env }>();

const TRAINING_QUESTION_MAX = 20;

/** 今日まだ解いていない、期日が今日までの特訓中のカード。 */
function remainingToday(db: Db, today: string) {
  return and(inTraining, lte(reviewCards.dueDate, today), notExists(countedAnswersOn(db, today)));
}

async function countTraining(db: Db, caller: Caller, now: Date) {
  const today = toStudyDate(now);
  const since = (date: string) => gte(reviewCards.masteredAt, new Date(studyDateStartMs(date)));
  const [totals] = await selectAccessibleCards(
    db,
    caller,
    {
      training_total: sql<number>`count(*) filter (where ${inTraining})`,
      mastered_total: sql<number>`count(*) filter (where ${mastered})`,
      today_remaining: sql<number>`count(*) filter (where ${remainingToday(db, today)})`,
      mastered_today: sql<number>`count(*) filter (where ${and(mastered, since(today))})`,
      mastered_this_week: sql<number>`count(*) filter (where ${and(mastered, since(studyWeekStart(today)))})`,
    },
    or(inTraining, mastered),
  );
  return totals;
}

/** 特訓中の問題を今日の扱いで並べ、今日の残り・明日の数・できるようになった数を添える。 */
srsTrainingRoute.get("/api/srs/training", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const now = new Date();
    const today = toStudyDate(now);
    const [totals, rows] = await Promise.all([
      countTraining(db, caller, now),
      selectAccessibleCards(
        db,
        caller,
        {
          quiz_lesson_id: lessons.id,
          quiz_lesson_title: lessons.title,
          stage_id: stages.id,
          stage_title: stages.title,
          question_id: cardQuestionId,
          prompt: quizQuestions.prompt,
          materialIds: quizQuestions.materialLessonIds,
          ...briefSourceFields,
          lapses: reviewCards.lapses,
          streak_days: reviewCards.streakDays,
          due_date: reviewCards.dueDate,
          reviewed_today: exists(countedAnswersOn(db, today)).mapWith(Boolean),
        },
        inTraining,
      ),
    ]);

    const materials = await loadMaterials(db, caller, [
      ...new Set(rows.flatMap((row) => row.materialIds ?? [])),
    ]);
    const byId = new Map(materials.map((material) => [material.lesson_id, material]));
    const items: SrsTrainingPlanItem[] = rows
      .map((row) => {
        const { materialIds, questionKey: _key, ...rest } = row;
        return {
          quiz_lesson_id: rest.quiz_lesson_id,
          quiz_lesson_title: rest.quiz_lesson_title,
          stage_id: rest.stage_id,
          stage_title: rest.stage_title,
          question_id: rest.question_id,
          prompt: readingQuestionOf(row)?.prompt ?? rest.prompt ?? "",
          lapses: rest.lapses,
          streak_days: rest.streak_days,
          due_date: rest.due_date,
          reviewed_today: rest.reviewed_today,
          source: sourceOf(row),
          status: trainingDayStatus(rest, today),
          materials: materialsInQuestionOrder(materialIds ?? [], byId),
        };
      })
      .sort(compareTrainingPlanItems);

    const summary: SrsTrainingSummary = {
      training_total: totals.training_total,
      mastered_total: totals.mastered_total,
      today,
      items,
      ...countTrainingPlan(items, today),
      mastered_today: totals.mastered_today,
      mastered_this_week: totals.mastered_this_week,
    };
    return c.json(summary);
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 今日の特訓の出題。今日の残りを一覧と同じ順 (期日の早い順・誤答の多い順・出題 ID の順) で返す。 */
srsTrainingRoute.get("/api/srs/training/questions", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const cards = await selectAccessibleCards(
      db,
      caller,
      queueCardFields,
      remainingToday(db, toStudyDate(new Date())),
    )
      .orderBy(asc(reviewCards.dueDate), desc(reviewCards.lapses), asc(cardQuestionId))
      .limit(TRAINING_QUESTION_MAX);
    const result: SrsTrainingQuestions = { questions: await loadQuestions(db, caller.id, cards) };
    return c.json(result);
  } catch (err) {
    return errorResponse(c, err);
  }
});

srsTrainingRoute.get("/api/srs/training/count", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const { training_total, mastered_total, today_remaining } = await countTraining(
      db,
      caller,
      new Date(),
    );
    const result: SrsTrainingCount = { training_total, mastered_total, today_remaining };
    return c.json(result);
  } catch (err) {
    return errorResponse(c, err);
  }
});
