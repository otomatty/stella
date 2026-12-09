/**
 * 今日の復習 (routes/srs.ts) と特訓 (routes/srs-training.ts) が共有する読み取り。
 */

import {
  and,
  type AnyColumn,
  asc,
  eq,
  gte,
  inArray,
  isNotNull,
  isNull,
  lt,
  or,
  sql,
} from "drizzle-orm";
import type { ReadingQuestion } from "@stella/shared/reading/question";
import {
  SRS_CARD_QUESTION_PREFIX,
  type SrsMaterialLink,
  type SrsQuestionSource,
  type SrsTrainingQuestion,
} from "@stella/shared/srs/types";
import { addStudyDays, studyDateStartMs } from "@stella/shared/study/activity";

import type { Db } from "../db/client.js";
import {
  articles,
  bookChapters,
  books,
  enrollments,
  lessons,
  quizOptions,
  quizzes,
  quizQuestions,
  reviewCards,
  reviewLogs,
  sections,
  stages,
} from "../db/schema.js";
import { readablePublishedArticle } from "./article-access.js";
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

/**
 * カードの出題 ID。ステージの問題は `quiz_questions.id`、本と記事の問題は `card:<カード ID>`。
 * 章や記事をまたぐと問題の `id` は重複し得るので、カード ID で特定する。
 */
export const cardQuestionId = sql<string>`coalesce(${reviewCards.questionId}, ${SRS_CARD_QUESTION_PREFIX} || ${reviewCards.id})`;

export const queueCardFields = {
  questionId: cardQuestionId,
  cardId: reviewCards.id,
  trainingSince: reviewCards.trainingSince,
};

export function isReadingQuestionId(questionId: string) {
  return questionId.startsWith(SRS_CARD_QUESTION_PREFIX);
}

/**
 * 章・記事の問題 JSON のうち、カードの `question_key` に一致する問題だけを、同じ形 (要素 1 つの
 * 配列) で返す。問題の配列全体を毎行取らないため。章・記事が無い行 (ステージのカード) は NULL。
 */
function ownQuestion<T>(ownerId: AnyColumn, questions: AnyColumn, brief = false) {
  // brief: 一覧用に id・問題文・ページだけを取り出す (選択肢・解説を読み出さない)。
  const picked = brief
    ? sql`json_object('id', json_extract(q.value, '$.id'), 'prompt', json_extract(q.value, '$.prompt'), 'page', json_extract(q.value, '$.page'))`
    : sql`json(q.value)`;
  return sql<T[] | null>`case when ${ownerId} is null then null else (
    select json_group_array(${picked}) from json_each(${questions}) as q
    where json_extract(q.value, '$.id') = ${reviewCards.questionKey}
  ) end`.mapWith((value: string | null) => (value === null ? null : (JSON.parse(value) as T[])));
}

/** 特訓の一覧が使う問題の項目 (問題文と本のページ)。 */
export type BriefReadingQuestion = Pick<ReadingQuestion, "id" | "prompt"> & {
  page?: string | null;
};

/** 本・記事の出どころの列。 */
const readingSourceFields = {
  questionKey: reviewCards.questionKey,
  bookId: books.id,
  bookTitle: books.title,
  chapterId: bookChapters.id,
  chapterTitle: bookChapters.title,
  chapterOrder: bookChapters.order,
  chapterQuestions: ownQuestion<ReadingQuestion & { page?: string | null }>(
    bookChapters.id,
    bookChapters.questions,
  ),
  articleId: articles.id,
  articleTitle: articles.title,
  articleQuestions: ownQuestion<ReadingQuestion>(articles.id, articles.questions),
};

/** 出どころの列。`selectAccessibleCards` の選択に足し、`sourceOf` / `readingQuestionOf` に渡す。 */
export const sourceFields = {
  ...readingSourceFields,
  stageId: stages.id,
  stageTitle: stages.title,
};

/** 一覧用の出どころの列。章・記事の問題は id・問題文・ページだけを取り出す。 */
export const briefSourceFields = {
  ...sourceFields,
  chapterQuestions: ownQuestion<BriefReadingQuestion>(
    bookChapters.id,
    bookChapters.questions,
    true,
  ),
  articleQuestions: ownQuestion<BriefReadingQuestion>(articles.id, articles.questions, true),
};

export interface SourceRow<
  Q extends BriefReadingQuestion = ReadingQuestion & { page?: string | null },
> {
  questionKey: string | null;
  stageId?: string | null;
  stageTitle?: string | null;
  bookId: string | null;
  bookTitle: string | null;
  chapterId: string | null;
  chapterTitle: string | null;
  chapterOrder: number | null;
  chapterQuestions: Q[] | null;
  articleId: string | null;
  articleTitle: string | null;
  articleQuestions: Q[] | null;
}

/** 章・記事の JSON から、カードの問題を取り出す。ステージのカードでは null。 */
export function readingQuestionOf<Q extends BriefReadingQuestion>(row: SourceRow<Q>) {
  const questions = row.chapterQuestions ?? row.articleQuestions;
  return questions?.find((question) => question.id === row.questionKey) ?? null;
}

export function sourceOf(row: SourceRow<BriefReadingQuestion>): SrsQuestionSource {
  if (row.bookId !== null && row.chapterId !== null) {
    const question = readingQuestionOf(row) as { page?: string | null } | null;
    return {
      kind: "book",
      book_id: row.bookId,
      book_title: row.bookTitle ?? "",
      chapter_id: row.chapterId,
      chapter_title: row.chapterTitle ?? "",
      chapter_number: (row.chapterOrder ?? 0) + 1,
      page: question?.page ?? null,
    };
  }
  if (row.articleId !== null) {
    return { kind: "article", article_id: row.articleId, title: row.articleTitle ?? "" };
  }
  return { kind: "stage", stage_id: row.stageId ?? "", stage_title: row.stageTitle ?? "" };
}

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

/** 出題順を保ち、選択肢から正解を除く。本と記事の問題の ID は `card:<カード ID>`、選択肢の ID は添え字。 */
export async function loadQuestions(
  db: Db,
  userId: string,
  cards: Array<{ questionId: string; cardId: string; trainingSince: Date | null }>,
): Promise<SrsTrainingQuestion[]> {
  if (cards.length === 0) return [];
  const stageIds = cards.filter((card) => !isReadingQuestionId(card.questionId));
  const readingIds = cards.filter((card) => isReadingQuestionId(card.questionId));
  const ids = stageIds.map((card) => card.questionId);
  const [questionRows, optionRows, readingRows] = await Promise.all([
    ids.length === 0
      ? []
      : db
          .select({
            id: quizQuestions.id,
            kind: quizQuestions.kind,
            skills: quizQuestions.skills,
            prompt: quizQuestions.prompt,
            body: quizQuestions.body,
            points: quizQuestions.points,
            order: quizQuestions.order,
            stageId: stages.id,
            stageTitle: stages.title,
          })
          .from(quizQuestions)
          .innerJoin(quizzes, eq(quizzes.id, quizQuestions.quizId))
          .innerJoin(lessons, eq(lessons.id, quizzes.lessonId))
          .innerJoin(sections, eq(sections.id, lessons.sectionId))
          .innerJoin(stages, eq(stages.id, sections.stageId))
          .where(inIds(quizQuestions.id, ids)),
    ids.length === 0
      ? []
      : db
          .select({
            id: quizOptions.id,
            questionId: quizOptions.questionId,
            label: quizOptions.label,
            order: quizOptions.order,
          })
          .from(quizOptions)
          .where(inIds(quizOptions.questionId, ids))
          .orderBy(asc(quizOptions.order), asc(quizOptions.id)),
    readingIds.length === 0
      ? []
      : db
          .select({ cardId: reviewCards.id, ...readingSourceFields })
          .from(reviewCards)
          .leftJoin(bookChapters, eq(bookChapters.id, reviewCards.bookChapterId))
          .leftJoin(books, eq(books.id, bookChapters.bookId))
          .leftJoin(articles, eq(articles.id, reviewCards.articleId))
          .where(
            and(
              inIds(
                reviewCards.id,
                readingIds.map((card) => card.questionId.slice(SRS_CARD_QUESTION_PREFIX.length)),
              ),
              // 出題条件と同じ: 本人が読める公開中の記事、「復習に入れる」がオンの本だけ。
              or(readablePublishedArticle(userId), eq(books.reviewEnabled, true)),
            ),
          ),
  ]);

  const byId = new Map(questionRows.map((question) => [question.id, question]));
  const optionsByQuestion = new Map<string, SrsTrainingQuestion["options"]>();
  for (const { questionId, id, label, order } of optionRows) {
    const options = optionsByQuestion.get(questionId) ?? [];
    options.push({ id, label, order });
    optionsByQuestion.set(questionId, options);
  }
  const readingByCard = new Map(readingRows.map((row) => [row.cardId, row]));
  return cards.flatMap(({ questionId, trainingSince }): SrsTrainingQuestion[] => {
    if (isReadingQuestionId(questionId)) {
      const row = readingByCard.get(questionId.slice(SRS_CARD_QUESTION_PREFIX.length));
      const question = row && readingQuestionOf(row);
      if (!row || !question) return [];
      return [
        {
          id: questionId,
          kind: question.kind,
          prompt: question.prompt,
          points: 1,
          order: 0,
          in_training: trainingSince !== null,
          options: question.options.map(({ label }, index) => ({
            id: String(index),
            label,
            order: index,
          })),
          source: sourceOf(row),
        },
      ];
    }
    const question = byId.get(questionId);
    if (!question) return [];
    const { stageId, stageTitle, ...fields } = question;
    return [
      {
        ...fields,
        in_training: trainingSince !== null,
        options: optionsByQuestion.get(questionId) ?? [],
        source: { kind: "stage" as const, stage_id: stageId, stage_title: stageTitle },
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
