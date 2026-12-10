import { and, eq, isNotNull, or, sql, type SQL } from "drizzle-orm";
import type { SelectedFields, SQLiteSelectBase } from "drizzle-orm/sqlite-core";

import type { Db } from "../db/client.js";
import {
  articles,
  bookChapters,
  books,
  enrollments,
  lessons,
  profiles,
  quizQuestions,
  quizzes,
  reviewCards,
  sections,
  stages,
} from "../db/schema.js";
import { readablePublishedArticle } from "./article-access.js";
import type { Caller } from "./authz.js";

/** 章・記事の JSON (`questions`) に、カードの `question_key` の問題が今もあるか。 */
function hasQuestionKey(questions: SQL | { getSQL(): SQL }) {
  return sql`exists (select 1 from json_each(${questions}) where json_extract(value, '$.id') = ${reviewCards.questionKey})`;
}

/**
 * 出題できる本人のカード。出どころごとの条件は次のとおり。
 * - ステージ: 公開中のステージを受講中で、復習に対応する設問 (format 1 か `knowledge`)。
 * - 本: 本人の本で「復習に入れる」がオン、本人の `books_enabled` がオン、問題が章に今もある。
 * - 記事: 本人が読める公開中で、問題が今もある。
 *
 * 呼び出し元は続けて `.orderBy` / `.limit` / 集計を足せる。
 */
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
    .leftJoin(quizQuestions, eq(quizQuestions.id, reviewCards.questionId))
    .leftJoin(quizzes, eq(quizzes.id, quizQuestions.quizId))
    .leftJoin(lessons, eq(lessons.id, quizzes.lessonId))
    .leftJoin(sections, eq(sections.id, lessons.sectionId))
    .leftJoin(stages, eq(stages.id, sections.stageId))
    .leftJoin(
      enrollments,
      and(
        eq(enrollments.stageId, stages.id),
        eq(enrollments.userId, caller.id),
        eq(enrollments.status, "active"),
      ),
    )
    .leftJoin(bookChapters, eq(bookChapters.id, reviewCards.bookChapterId))
    .leftJoin(books, eq(books.id, bookChapters.bookId))
    .leftJoin(profiles, eq(profiles.id, books.ownerId))
    .leftJoin(articles, eq(articles.id, reviewCards.articleId))
    .where(
      and(
        eq(reviewCards.userId, caller.id),
        or(
          and(
            isNotNull(reviewCards.questionId),
            isNotNull(enrollments.id),
            eq(stages.status, "published"),
            eq(quizQuestions.reviewEligible, true),
            or(eq(stages.format, 1), eq(quizzes.source, "knowledge")),
          ),
          and(
            isNotNull(reviewCards.bookChapterId),
            eq(books.ownerId, caller.id),
            eq(books.reviewEnabled, true),
            eq(profiles.booksEnabled, true),
            hasQuestionKey(bookChapters.questions),
          ),
          and(
            isNotNull(reviewCards.articleId),
            readablePublishedArticle(caller.id),
            hasQuestionKey(articles.questions),
          ),
        ),
        extra,
      ),
    );
}
