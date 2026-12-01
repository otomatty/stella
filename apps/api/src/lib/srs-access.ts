import { and, eq, or, type SQL } from "drizzle-orm";
import type { SelectedFields, SQLiteSelectBase } from "drizzle-orm/sqlite-core";

import type { Db } from "../db/client.js";
import {
  enrollments,
  lessons,
  quizQuestions,
  quizzes,
  reviewCards,
  sections,
  stages,
} from "../db/schema.js";
import type { Caller } from "./authz.js";

/** 公開中のステージを受講中で、復習に対応する設問の本人のカード。 */
export function selectAccessibleCards<T extends SelectedFields>(
  db: Db,
  caller: Caller,
  fields: T,
  extra?: SQL,
) {
  // fields は必須なので、Drizzle の全列選択との条件型を部分選択に絞る。
  const query = db.select(fields).from(reviewCards) as SQLiteSelectBase<
    typeof reviewCards._.name,
    "async",
    D1Result,
    T,
    "partial"
  >;
  return query
    .innerJoin(quizQuestions, eq(quizQuestions.id, reviewCards.questionId))
    .innerJoin(quizzes, eq(quizzes.id, quizQuestions.quizId))
    .innerJoin(lessons, eq(lessons.id, quizzes.lessonId))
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
    .where(
      and(
        eq(reviewCards.userId, caller.id),
        eq(stages.status, "published"),
        eq(quizQuestions.reviewEligible, true),
        or(eq(stages.format, 1), eq(quizzes.source, "knowledge")),
        extra,
      ),
    );
}
