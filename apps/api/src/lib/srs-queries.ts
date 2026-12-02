/**
 * 今日の復習 (routes/srs.ts) と特訓 (routes/srs-training.ts) が共有する読み取り。
 */

import { and, asc, eq, gte, inArray, isNotNull, isNull, lt } from "drizzle-orm";
import type { SrsMaterialLink, SrsTrainingQuestion } from "@stella/shared/srs/types";
import { addStudyDays, studyDateStartMs } from "@stella/shared/study/activity";

import type { Db } from "../db/client.js";
import {
  enrollments,
  lessons,
  quizOptions,
  quizQuestions,
  reviewCards,
  reviewLogs,
  sections,
  stages,
} from "../db/schema.js";
import type { Caller } from "./authz.js";
import { inIds } from "./sql-in.js";

export const inTraining = isNotNull(reviewCards.trainingSince);
export const mastered = and(isNull(reviewCards.trainingSince), isNotNull(reviewCards.masteredAt));

export const lessonOrder = [
  asc(stages.title),
  asc(stages.id),
  asc(sections.order),
  asc(lessons.order),
  asc(lessons.id),
];

export const queueCardFields = {
  questionId: reviewCards.questionId,
  trainingSince: reviewCards.trainingSince,
};

/** カードを進める解答の種類。解き直し (`retry` / `relearn`) はカードを変えない。 */
export const COUNTED_SOURCES = ["daily", "training"] as const;

/**
 * その学習日に、カードを進めた解答 (今日の復習・特訓)。`review_cards` と相関させて
 * `exists` / `notExists` に渡す。カードを進めるのは 1 学習日に 1 回まで (#424)。
 */
export function countedAnswersOn(db: Db, studyDate: string) {
  return db
    .select({ id: reviewLogs.id })
    .from(reviewLogs)
    .where(
      and(
        eq(reviewLogs.cardId, reviewCards.id),
        inArray(reviewLogs.source, [...COUNTED_SOURCES]),
        gte(reviewLogs.answeredAt, new Date(studyDateStartMs(studyDate))),
        lt(reviewLogs.answeredAt, new Date(studyDateStartMs(addStudyDays(studyDate, 1)))),
      ),
    );
}

/** 出題順を保ち、選択肢から正解を除く。 */
export async function loadQuestions(
  db: Db,
  cards: Array<{ questionId: string; trainingSince: Date | null }>,
): Promise<SrsTrainingQuestion[]> {
  if (cards.length === 0) return [];
  const ids = cards.map((card) => card.questionId);
  const [questionRows, optionRows] = await Promise.all([
    db
      .select({
        id: quizQuestions.id,
        kind: quizQuestions.kind,
        skills: quizQuestions.skills,
        prompt: quizQuestions.prompt,
        body: quizQuestions.body,
        points: quizQuestions.points,
        order: quizQuestions.order,
      })
      .from(quizQuestions)
      .where(inIds(quizQuestions.id, ids)),
    db
      .select({
        id: quizOptions.id,
        questionId: quizOptions.questionId,
        label: quizOptions.label,
        order: quizOptions.order,
      })
      .from(quizOptions)
      .where(inIds(quizOptions.questionId, ids))
      .orderBy(asc(quizOptions.order), asc(quizOptions.id)),
  ]);

  const byId = new Map(questionRows.map((question) => [question.id, question]));
  const optionsByQuestion = new Map<string, SrsTrainingQuestion["options"]>();
  for (const { questionId, id, label, order } of optionRows) {
    const options = optionsByQuestion.get(questionId) ?? [];
    options.push({ id, label, order });
    optionsByQuestion.set(questionId, options);
  }
  return cards.flatMap(({ questionId, trainingSince }) => {
    const question = byId.get(questionId);
    if (!question) return [];
    return [
      {
        ...question,
        in_training: trainingSince !== null,
        options: optionsByQuestion.get(questionId) ?? [],
      },
    ];
  });
}

/** 受講中の公開ステージのレッスンだけを、教材のリンクとして返す。 */
export async function loadMaterials(
  db: Db,
  caller: Caller,
  ids: readonly string[],
): Promise<SrsMaterialLink[]> {
  if (ids.length === 0) return [];
  return db
    .select({
      lesson_id: lessons.id,
      stage_id: stages.id,
      title: lessons.title,
      type: lessons.type,
    })
    .from(lessons)
    .innerJoin(sections, eq(sections.id, lessons.sectionId))
    .innerJoin(stages, eq(stages.id, sections.stageId))
    .innerJoin(
      enrollments,
      and(
        eq(enrollments.stageId, stages.id),
        eq(enrollments.userId, caller.id),
        eq(enrollments.status, "active"),
      ),
    )
    .where(and(inIds(lessons.id, ids), eq(stages.status, "published")))
    .orderBy(...lessonOrder);
}

export function materialsInQuestionOrder(
  ids: readonly string[],
  byId: ReadonlyMap<string, SrsMaterialLink>,
) {
  return ids.flatMap((id) => {
    const material = byId.get(id);
    return material ? [material] : [];
  });
}
