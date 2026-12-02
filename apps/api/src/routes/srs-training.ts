/**
 * 特訓 API。何度も間違えた問題 (特訓中のカード) を、日をまたいで解き直す。
 *
 * カードを進めるのは、今日の復習と合わせて 1 学習日に 1 回まで (#424)。一覧は問題ごとに
 * 「今日」「今日は済」「明日以降」に分け (`@stella/shared/srs/training-plan`)、出題は
 * 今日の残りだけを返す。解答は今日の復習と同じ `POST /api/srs/answer` (mode = training)。
 */

import { and, asc, desc, eq, exists, gte, lte, notExists, or, sql } from "drizzle-orm";
import { Hono } from "hono";
import {
  compareTrainingPlanItems,
  countTrainingPlan,
  trainingDayStatus,
} from "@stella/shared/srs/training-plan";
import type {
  SrsMaterialLink,
  SrsTrainingCount,
  SrsTrainingGroup,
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
  lessonOrder,
  loadMaterials,
  loadQuestions,
  mastered,
  materialsInQuestionOrder,
  queueCardFields,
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

/** 特訓中の問題を今日の扱いで並べ、今日の残り・明日の数・できた数を添える。 */
srsTrainingRoute.get("/api/srs/training", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const now = new Date();
    const today = toStudyDate(now);
    const since = new Date(now.getTime() - 30 * 86_400_000);
    const [totals, rows, recent] = await Promise.all([
      countTraining(db, caller, now),
      selectAccessibleCards(
        db,
        caller,
        {
          quiz_lesson_id: lessons.id,
          quiz_lesson_title: lessons.title,
          stage_id: stages.id,
          stage_title: stages.title,
          question_id: quizQuestions.id,
          prompt: quizQuestions.prompt,
          materialIds: quizQuestions.materialLessonIds,
          lapses: reviewCards.lapses,
          last_lapse_at: reviewCards.lastLapseAt,
          streak_days: reviewCards.streakDays,
          due_date: reviewCards.dueDate,
          reviewed_today: exists(countedAnswersOn(db, today)).mapWith(Boolean),
        },
        inTraining,
      ).orderBy(
        ...lessonOrder,
        desc(reviewCards.lapses),
        asc(quizQuestions.order),
        asc(quizQuestions.id),
      ),
      selectAccessibleCards(
        db,
        caller,
        {
          question_id: quizQuestions.id,
          prompt: quizQuestions.prompt,
          mastered_at: reviewCards.masteredAt,
          stage_title: stages.title,
        },
        and(mastered, gte(reviewCards.masteredAt, since), lte(reviewCards.masteredAt, now)),
      )
        .orderBy(desc(reviewCards.masteredAt), asc(reviewCards.id))
        .limit(20),
    ]);

    const materials = await loadMaterials(db, caller, [
      ...new Set(rows.flatMap((row) => row.materialIds)),
    ]);
    const byId = new Map(materials.map((material) => [material.lesson_id, material]));

    const items: SrsTrainingPlanItem[] = rows
      .map((row) => ({
        question_id: row.question_id,
        prompt: row.prompt,
        quiz_lesson_id: row.quiz_lesson_id,
        quiz_lesson_title: row.quiz_lesson_title,
        stage_id: row.stage_id,
        stage_title: row.stage_title,
        lapses: row.lapses,
        streak_days: row.streak_days,
        due_date: row.due_date,
        reviewed_today: row.reviewed_today,
        status: trainingDayStatus(row, today),
        materials: materialsInQuestionOrder(row.materialIds, byId),
      }))
      .sort(compareTrainingPlanItems);

    const summary: SrsTrainingSummary = {
      training_total: totals.training_total,
      mastered_total: totals.mastered_total,
      today,
      items,
      ...countTrainingPlan(items, today),
      mastered_today: totals.mastered_today,
      mastered_this_week: totals.mastered_this_week,
      groups: legacyGroups(rows, materials, byId),
      mastered_recent: recent.flatMap((row) =>
        row.mastered_at ? [{ ...row, mastered_at: row.mastered_at.toISOString() }] : [],
      ),
    };
    return c.json(summary);
  } catch (err) {
    return errorResponse(c, err);
  }
});

interface LegacyGroupRow {
  quiz_lesson_id: string;
  quiz_lesson_title: string;
  stage_id: string;
  stage_title: string;
  question_id: string;
  prompt: string;
  lapses: number;
  last_lapse_at: Date | null;
  streak_days: number;
  materialIds: string[];
}

/**
 * 確認クイズごとのまとまり (古い画面のため。#424 の PR3 で削除)。
 * `rows` は確認クイズの順に並んでいる前提。
 */
function legacyGroups(
  rows: readonly LegacyGroupRow[],
  materials: readonly SrsMaterialLink[],
  byId: ReadonlyMap<string, SrsMaterialLink>,
): SrsTrainingGroup[] {
  const materialOrder = new Map(materials.map((material, i) => [material.lesson_id, i]));
  const groups = new Map<string, { group: SrsTrainingGroup; materialIds: Set<string> }>();
  for (const row of rows) {
    const { quiz_lesson_id, quiz_lesson_title, stage_id, stage_title } = row;
    let entry = groups.get(quiz_lesson_id);
    if (!entry) {
      entry = {
        group: {
          quiz_lesson_id,
          quiz_lesson_title,
          stage_id,
          stage_title,
          materials: [],
          items: [],
        },
        materialIds: new Set(),
      };
      groups.set(quiz_lesson_id, entry);
    }
    const itemMaterials = materialsInQuestionOrder(row.materialIds, byId);
    entry.group.items.push({
      question_id: row.question_id,
      prompt: row.prompt,
      lapses: row.lapses,
      last_lapse_at: row.last_lapse_at?.toISOString() ?? null,
      streak_days: row.streak_days,
      materials: itemMaterials,
    });
    for (const material of itemMaterials) entry.materialIds.add(material.lesson_id);
  }
  return [...groups.values()]
    .map(({ group, materialIds }) => {
      group.materials = materialsInQuestionOrder(
        [...materialIds].sort((a, b) => (materialOrder.get(a) ?? 0) - (materialOrder.get(b) ?? 0)),
        byId,
      );
      return group;
    })
    .sort((a, b) => b.items.length - a.items.length);
}

/**
 * 今日の特訓の出題。今日の残りを一覧と同じ順 (期日の早い順・誤答の多い順) で返す。
 * `quiz_lesson_id` は古い画面のため (その確認クイズの特訓中の問題をすべて返す。#424 の PR3 で削除)。
 */
srsTrainingRoute.get("/api/srs/training/questions", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const lessonId = c.req.query("quiz_lesson_id");
    const cards =
      lessonId === undefined
        ? await selectAccessibleCards(
            db,
            caller,
            queueCardFields,
            remainingToday(db, toStudyDate(new Date())),
          )
            .orderBy(asc(reviewCards.dueDate), desc(reviewCards.lapses), asc(quizQuestions.id))
            .limit(TRAINING_QUESTION_MAX)
        : await selectAccessibleCards(
            db,
            caller,
            queueCardFields,
            and(inTraining, eq(lessons.id, lessonId)),
          ).orderBy(desc(reviewCards.lapses), asc(quizQuestions.order), asc(quizQuestions.id));
    const result: SrsTrainingQuestions = { questions: await loadQuestions(db, cards) };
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
