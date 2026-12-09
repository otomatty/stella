/**
 * SRS カードの更新。
 *
 * クイズ本編の受験 (`POST /api/quiz/:id/attempt`) と復習の解答 (`POST /api/srs/answer`) の
 * 両方が SM-2 と特訓の判定 (`nextCard`) を通る。 復習・特訓の解答は `answerCard` で、
 * カードを進めるのを 1 学習日に 1 回までにし、 review_logs の追記まで同じ batch に載せる
 * (片方だけ確定して「カードは進んだのにログが無い」状態を作らない)。
 */

import { and, eq, exists, notExists, or, sql, type SQL } from "drizzle-orm";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { sm2Next, type SrsCardState } from "@stella/shared/srs/sm2";
import { capTrainingInterval, nextTrainingState } from "@stella/shared/srs/training";
import type { SrsAnswerMode } from "@stella/shared/srs/types";
import { addStudyDays, toStudyDate } from "@stella/shared/study/activity";

import {
  reviewCards,
  reviewLogs,
  bookChapters,
  bookQuizAttempts,
  articles,
  articleQuizAttempts,
  quizQuestions,
  quizzes,
  lessons,
  sections,
  stages,
} from "../db/schema.js";
import { chunk } from "./enrollment-bulk.js";
import type { Db } from "../db/client.js";
import { inIds } from "./sql-in.js";
import { countedAnswersOn } from "./srs-queries.js";

export interface QuestionOutcome {
  questionId: string;
  correct: boolean;
}

export interface UpdatedCard extends SrsCardState {
  id: string;
  questionId: string;
  dueDate: string;
  inTraining: boolean;
  becameMastered: boolean;
}

type CardRow = typeof reviewCards.$inferSelect;

/** 解答 1 回ぶんの次のカード状態。 due は解答時点の学習日 (JST) + 間隔。 */
function nextCard(prev: CardRow | null, correct: boolean, at: Date) {
  const today = toStudyDate(at);
  const next = sm2Next(
    prev ? { ease: prev.ease, intervalDays: prev.intervalDays, reps: prev.reps } : null,
    correct,
  );
  const { state, becameMastered } = nextTrainingState(prev, correct, at, today);
  const inTraining = state.trainingSince !== null;
  const intervalDays = capTrainingInterval(next.intervalDays, inTraining);
  const dueDate = addStudyDays(today, intervalDays);
  return {
    changes: { ...next, ...state, intervalDays, dueDate, lastReviewedAt: at },
    inTraining,
    becameMastered,
  };
}

/**
 * 設問ごとの正誤を SM-2 でカードに反映する (無ければ新規作成)。 クイズ本編の受験と、
 * 過去の受験からのカード補完が使う。 反映後のカードを questionId キーで返す。
 *
 * 書き込みは 1 文の upsert (SELECT → INSERT/UPDATE の分岐だと同時書き込みで unique
 * 制約違反になる)。
 */
export async function applyOutcomesToCards(
  db: Db,
  userId: string,
  outcomes: readonly QuestionOutcome[],
  at: Date,
): Promise<Map<string, UpdatedCard>> {
  const updated = new Map<string, UpdatedCard>();
  if (outcomes.length === 0) return updated;

  // format 2 の復習元は knowledge.md だけ。旧形式の小テスト復習は保つ。
  const eligible = new Set<string>();
  for (const ids of chunk(
    outcomes.map((o) => o.questionId),
    50,
  )) {
    const rows = await db
      .select({ id: quizQuestions.id })
      .from(quizQuestions)
      .innerJoin(quizzes, eq(quizzes.id, quizQuestions.quizId))
      .innerJoin(lessons, eq(lessons.id, quizzes.lessonId))
      .innerJoin(sections, eq(sections.id, lessons.sectionId))
      .innerJoin(stages, eq(stages.id, sections.stageId))
      .where(
        and(
          inIds(quizQuestions.id, ids),
          eq(quizQuestions.reviewEligible, true),
          or(eq(stages.format, 1), eq(quizzes.source, "knowledge")),
        ),
      );
    for (const row of rows) eligible.add(row.id);
  }
  outcomes = outcomes.filter((o) => eligible.has(o.questionId));
  if (outcomes.length === 0) return updated;

  // バックフィルでは設問数が多くなり得るため、分けて読む。
  const existing: CardRow[] = [];
  for (const ids of chunk(
    outcomes.map((o) => o.questionId),
    50,
  )) {
    existing.push(
      ...(await db
        .select()
        .from(reviewCards)
        .where(and(eq(reviewCards.userId, userId), inIds(reviewCards.questionId, ids)))),
    );
  }
  const byQuestion = new Map(existing.flatMap((c) => (c.questionId ? [[c.questionId, c]] : [])));

  const statements = [];
  for (const o of outcomes) {
    const prev = byQuestion.get(o.questionId) ?? null;
    const { changes, inTraining, becameMastered } = nextCard(prev, o.correct, at);
    const cardId = prev?.id ?? crypto.randomUUID();
    statements.push(
      db
        .insert(reviewCards)
        .values({ id: cardId, userId, questionId: o.questionId, ...changes })
        .onConflictDoUpdate({
          target: [reviewCards.userId, reviewCards.questionId],
          set: changes,
        }),
    );
    updated.set(o.questionId, {
      ease: changes.ease,
      intervalDays: changes.intervalDays,
      reps: changes.reps,
      id: cardId,
      questionId: o.questionId,
      dueDate: changes.dueDate,
      inTraining,
      becameMastered,
    });
  }

  const [first, ...rest] = statements;
  if (first !== undefined) {
    if (rest.length === 0) await first;
    else await db.batch([first, ...rest]);
  }
  return updated;
}

export interface ReadingOutcome {
  /** 章・記事の JSON にある問題の `id`。 */
  questionKey: string;
  correct: boolean;
}

export type ReadingCardSource =
  | { kind: "book"; chapterId: string }
  | { kind: "article"; articleId: string };

/**
 * 採点の前に、正誤を反映する先の既存カードを読む (`buildReadingCardStatements` に渡す)。
 * 本の「復習に入れる」がオフでもカードは作る (出題から外すだけ)。
 */
export async function loadReadingCards(
  db: Db,
  userId: string,
  source: ReadingCardSource,
  questionKeys: readonly string[],
): Promise<Map<string, CardRow>> {
  if (questionKeys.length === 0) return new Map();
  const sourceColumn = source.kind === "book" ? reviewCards.bookChapterId : reviewCards.articleId;
  const sourceId = source.kind === "book" ? source.chapterId : source.articleId;
  const existing = await db
    .select()
    .from(reviewCards)
    .where(
      and(
        eq(reviewCards.userId, userId),
        eq(sourceColumn, sourceId),
        inIds(reviewCards.questionKey, questionKeys),
      ),
    );
  return new Map(existing.flatMap((c) => (c.questionKey ? [[c.questionKey, c]] : [])));
}

/**
 * 本の章・記事のクイズの正誤をカードに反映する文 (無ければ新規作成) を返す。ステージの
 * `applyOutcomesToCards` と同じく SM-2 と特訓の判定 (`nextCard`) を通す。受験を記録する
 * batch に足して使い、受験とカードを 1 つのトランザクションで確定する (カードだけ失敗して
 * 受験が残り、再送で別の受験になることを防ぐ)。
 *
 * 各文は INSERT … SELECT の upsert で、(1) 章・記事の `content_hash` が採点した版と同じ、
 * (2) この受験 (`attemptId`) が記録されている、ときだけ書く (取り込み直しと競合したり、受験が
 * 入らなかったときにカードだけ書かない)。既存カードの更新は、読んだときから変わっていない
 * (`last_reviewed_at`・`reps`・`lapses` が同じ) ときだけ。1 回の解答で reps か lapses の
 * どちらかが必ず増えるので、読んだあとの解答 (同じ時刻の誤答を含む) を見分けられる。同時の採点が先に進めたカードは、この
 * 受験の分を飛ばす (再計算はしない)。読んだときに無かったカードを別の受験が先に作った
 * 場合も更新しない。
 */
export function buildReadingCardStatements(
  db: Db,
  userId: string,
  source: ReadingCardSource,
  contentHash: string,
  attemptId: string,
  outcomes: readonly ReadingOutcome[],
  existing: ReadonlyMap<string, CardRow>,
  at: Date,
) {
  const book = source.kind === "book";
  const sourceColumn = book ? reviewCards.bookChapterId : reviewCards.articleId;
  const sourceId = book ? source.chapterId : source.articleId;
  const base = book
    ? sql`${bookChapters} where ${bookChapters.id} = ${sourceId} and ${bookChapters.contentHash} = ${contentHash}
        and exists (select 1 from ${bookQuizAttempts} a where a.id = ${attemptId})`
    : sql`${articles} where ${articles.id} = ${sourceId} and ${articles.contentHash} = ${contentHash}
        and exists (select 1 from ${articleQuizAttempts} a where a.id = ${attemptId})`;

  return outcomes.map((o) => {
    const prev = existing.get(o.questionKey) ?? null;
    // 読んだときにカードがあったのに、取り込み直しで消えて版だけ元に戻った場合は、
    // 古い学習状態で作り直さない (そのカードが今もあるときだけ書く)。
    const target = prev
      ? sql`${base} and exists (select 1 from ${reviewCards} c where c.id = ${prev.id})`
      : base;
    const { changes } = nextCard(prev, o.correct, at);
    const time = (date: Date | null) => date?.getTime() ?? null;
    return (
      db
        .insert(reviewCards)
        // 列の並びは schema.ts の reviewCards の定義順。
        .select(sql`
        select ${prev?.id ?? crypto.randomUUID()}, ${LEGACY_TENANT_ID}, ${userId}, null,
          ${book ? sourceId : null}, ${book ? null : sourceId}, ${o.questionKey},
          ${changes.ease}, ${changes.intervalDays}, ${changes.reps}, ${changes.dueDate},
          ${at.getTime()}, ${changes.lapses}, ${time(changes.lastLapseAt)},
          ${changes.recentOutcomes}, ${changes.streakDays}, ${changes.lastCorrectDate},
          ${time(changes.trainingSince)}, ${time(changes.masteredAt)}, ${at.getTime()}
        from ${target}
      `)
        .onConflictDoUpdate({
          target: [reviewCards.userId, sourceColumn, reviewCards.questionKey],
          set: changes,
          setWhere: prev
            ? and(
                eq(reviewCards.lastReviewedAt, prev.lastReviewedAt),
                eq(reviewCards.reps, prev.reps),
                eq(reviewCards.lapses, prev.lapses),
              )
            : sql`0`,
        })
    );
  });
}

export interface AnsweredCard {
  /** この解答でカードを進めたか。 */
  counted: boolean;
  dueDate: string;
  intervalDays: number;
  inTraining: boolean;
  becameMastered: boolean;
}

/**
 * 今日の復習・特訓の解答 1 回をカードに反映する。
 *
 * カードを進めるのは、復習と特訓を合わせて 1 学習日に 1 回まで (#424)。 同じ日に進めた
 * カードと、読んでから書くまでに別の書き込みが進めたカードは変えず、 解き直し (`retry`)
 * として記録する。 1 つの batch で、 (1) 条件を満たすときだけこの解答のログを入れ、
 * (2) そのログが入ったときだけカードを進め、 (3) 入らなかったときは解き直しのログを入れる。
 * 目印はこの解答のログの ID なので、 同時に届いた解答でも進むのは 1 回で、 ログは 1 行。
 */
export async function answerCard(
  db: Db,
  card: CardRow,
  correct: boolean,
  at: Date,
  source: Extract<SrsAnswerMode, "daily" | "training">,
): Promise<AnsweredCard> {
  const { changes, inTraining, becameMastered } = nextCard(card, correct, at);
  const countedLogId = crypto.randomUUID();
  const counted = db
    .select({ id: reviewLogs.id })
    .from(reviewLogs)
    .where(eq(reviewLogs.id, countedLogId));
  const insertLog = (id: string, logSource: SrsAnswerMode, condition: SQL | undefined) =>
    db
      .insert(reviewLogs)
      .select(sql`
      select ${id}, ${LEGACY_TENANT_ID}, ${reviewCards.userId}, ${reviewCards.id},
        ${reviewCards.questionId}, ${Number(correct)}, ${at.getTime()}, ${logSource}
      from ${reviewCards}
      where ${and(eq(reviewCards.id, card.id), condition)}
    `)
      .returning({ id: reviewLogs.id });

  const [countedRows] = await db.batch([
    insertLog(
      countedLogId,
      source,
      and(
        eq(reviewCards.lastReviewedAt, card.lastReviewedAt),
        // 本・記事のクイズの誤答が同じ時刻で先に確定した場合も見分ける。
        eq(reviewCards.reps, card.reps),
        eq(reviewCards.lapses, card.lapses),
        notExists(countedAnswersOn(db, toStudyDate(at))),
      ),
    ),
    db
      .update(reviewCards)
      .set(changes)
      .where(and(eq(reviewCards.id, card.id), exists(counted))),
    insertLog(crypto.randomUUID(), "retry", notExists(counted)),
  ]);

  if (countedRows.length > 0) {
    return {
      counted: true,
      dueDate: changes.dueDate,
      intervalDays: changes.intervalDays,
      inTraining,
      becameMastered,
    };
  }
  return {
    counted: false,
    dueDate: card.dueDate,
    intervalDays: card.intervalDays,
    inTraining: card.trainingSince !== null,
    becameMastered: false,
  };
}
