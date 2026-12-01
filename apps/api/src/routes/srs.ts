/**
 * デイリー復習 (SRS) API。
 *
 * ルート名が `review` でないのは講師の課題添削 (review-draft / review-queue) と
 * 衝突するため。 受講者は自分のカードのみ参照でき、 出題は is_correct / explanation を
 * 含めない (quiz.ts と同じサニタイズ)。 復習は quiz_attempts に書かず、 quizzes.max_attempts
 * も消費しない。
 */

import {
  and,
  asc,
  count,
  desc,
  eq,
  exists,
  gt,
  gte,
  inArray,
  isNotNull,
  isNull,
  lt,
  lte,
  notExists,
  or,
  sql,
  type SQL,
} from "drizzle-orm";
import type { SelectedFields, SQLiteSelectBase } from "drizzle-orm/sqlite-core";
import { Hono } from "hono";
import type { QuizAnswer } from "@stella/shared/cms/types";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import {
  allocateDailyReview,
  reviewSlotOf,
  SLOT_MAX,
  SLOT_MIN,
  TRAINING_DAILY_SHARE,
} from "@stella/shared/srs/training";
import type {
  SrsAnswerMode,
  SrsAnswerResult,
  SrsMaterialLink,
  SrsTodayQuestion,
  SrsTodaySummary,
  SrsTrainingCount,
  SrsTrainingGroup,
  SrsTrainingQuestion,
  SrsTrainingQuestions,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";
import { addStudyDays, studyDateStartMs } from "@stella/shared/study/activity";

import type { Env } from "../env.js";
import {
  stages,
  enrollments,
  lessons,
  quizAttempts,
  quizOptions,
  quizQuestions,
  quizzes,
  reviewCards,
  reviewLogs,
  sections,
} from "../db/schema.js";
import { ApiError, errorResponse, getCaller } from "../lib/authz.js";
import { inIds } from "../lib/sql-in.js";
import type { Caller } from "../lib/authz.js";
import { chunk } from "../lib/enrollment-bulk.js";
import { isExactSelection } from "../lib/quiz-grading.js";
import { applyOutcomesToCards } from "../lib/srs-cards.js";
import type { Db } from "../db/client.js";

export const srsRoute = new Hono<{ Bindings: Env }>();

const TRAINING_SLOT_MAX = Math.floor(SLOT_MAX * TRAINING_DAILY_SHARE);
const TRAINING_QUESTION_MAX = 20;
const inTraining = isNotNull(reviewCards.trainingSince);
const mastered = and(isNull(reviewCards.trainingSince), isNotNull(reviewCards.masteredAt));
const lessonOrder = [
  asc(stages.title),
  asc(stages.id),
  asc(sections.order),
  asc(lessons.order),
  asc(lessons.id),
];

/** 公開中のステージを受講中で、復習に対応する設問の本人のカード。 */
function selectAccessibleCards<T extends SelectedFields>(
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

/**
 * 過去のクイズ受験からカードを遅延生成する (機能リリース前からの利用者と、
 * クイズ側のカード反映が部分失敗したときのリカバリを兼ねる)。
 *
 * 各クイズの最新受験のうち、 **まだカード化されていない解答済み設問だけ** を埋める。
 * 「カードが 1 枚でもあれば全体をスキップ」にすると、 リリース後に先に新しいクイズを
 * 解いたユーザーの過去受験分が永久に欠落するため、 設問単位で差分を見る。
 * 当時の answers に無い設問 (受験後に追加された設問・未解答) はカード化しない。
 * 受験後に更新された設問も除く。同じ ID に別の設問が入ることがあり、旧版の解答では採点できない。
 * 欠落が無ければ軽い 2 クエリで抜けるので毎回呼んでよい。
 */
async function backfillCards(db: Db, caller: Caller): Promise<void> {
  const attempts = await db
    .select({
      quizId: quizAttempts.quizId,
      answers: quizAttempts.answers,
      submittedAt: quizAttempts.submittedAt,
    })
    .from(quizAttempts)
    .where(eq(quizAttempts.userId, caller.id))
    .orderBy(asc(quizAttempts.submittedAt));
  if (attempts.length === 0) return;

  const cardedRows = await db
    .select({ questionId: reviewCards.questionId })
    .from(reviewCards)
    .where(eq(reviewCards.userId, caller.id));
  const carded = new Set(cardedRows.map((r) => r.questionId));

  // 昇順に舐めて Map を上書きすると各クイズの最新受験だけ残る。
  const latestByQuiz = new Map<string, (typeof attempts)[number]>();
  for (const a of attempts) latestByQuiz.set(a.quizId, a);

  // 未カード化の解答を含むクイズだけを対象にする。
  const targetByQuiz = new Map<string, (typeof attempts)[number]>();
  for (const [quizId, attempt] of latestByQuiz) {
    const answers = (Array.isArray(attempt.answers) ? attempt.answers : []) as QuizAnswer[];
    if (answers.some((a) => !carded.has(a.question_id))) targetByQuiz.set(quizId, attempt);
  }
  if (targetByQuiz.size === 0) return;
  const quizIds = [...targetByQuiz.keys()];

  // D1 のバインド上限があるため、 quizIds を chunk してクエリを分ける
  // (100 以上のクイズを受験済みだと inArray 1 発では落ちる)。
  const questionRows: Array<{ id: string; quizId: string; updatedAt: Date }> = [];
  const correctRows: Array<{ questionId: string; id: string }> = [];
  for (const idsChunk of chunk(quizIds, 50)) {
    questionRows.push(
      ...(await db
        .select({
          id: quizQuestions.id,
          quizId: quizQuestions.quizId,
          updatedAt: quizQuestions.updatedAt,
        })
        .from(quizQuestions)
        .where(and(inIds(quizQuestions.quizId, idsChunk), eq(quizQuestions.reviewEligible, true)))),
    );
    correctRows.push(
      ...(await db
        .select({ questionId: quizOptions.questionId, id: quizOptions.id })
        .from(quizOptions)
        .innerJoin(quizQuestions, eq(quizQuestions.id, quizOptions.questionId))
        .where(and(inIds(quizQuestions.quizId, idsChunk), eq(quizOptions.isCorrect, true)))),
    );
  }
  const questionsById = new Map(questionRows.map((q) => [q.id, q]));
  const correctByQuestion = new Map<string, Set<string>>();
  for (const r of correctRows) {
    const set = correctByQuestion.get(r.questionId) ?? new Set<string>();
    set.add(r.id);
    correctByQuestion.set(r.questionId, set);
  }

  for (const [quizId, attempt] of targetByQuiz) {
    const answers = (Array.isArray(attempt.answers) ? attempt.answers : []) as QuizAnswer[];
    const selectedByQuestion = new Map<string, Set<string>>();
    for (const a of answers) {
      selectedByQuestion.set(a.question_id, new Set(a.selected_option_ids ?? []));
    }
    // 解答済み・未カード化・現存する設問だけ。 削除済み設問の解答は捨てる。
    const outcomes = [...selectedByQuestion].flatMap(([questionId, sel]) => {
      if (carded.has(questionId)) return [];
      const question = questionsById.get(questionId);
      if (question?.quizId !== quizId || question.updatedAt > attempt.submittedAt) return [];
      return [
        {
          questionId,
          correct: isExactSelection(correctByQuestion.get(questionId) ?? new Set<string>(), sel),
        },
      ];
    });
    if (outcomes.length === 0) continue;
    await applyOutcomesToCards(db, caller.id, outcomes, attempt.submittedAt);
  }
}

const queueCardFields = {
  questionId: reviewCards.questionId,
  trainingSince: reviewCards.trainingSince,
};

const dueOrder = [asc(reviewCards.dueDate), asc(reviewCards.id)];

function eveningRelearnLogs(db: Db, startsAt: Date, endsAt: Date) {
  return db
    .select({ id: reviewLogs.id })
    .from(reviewLogs)
    .where(
      and(
        eq(reviewLogs.cardId, reviewCards.id),
        eq(reviewLogs.source, "relearn"),
        gte(reviewLogs.answeredAt, startsAt),
        lt(reviewLogs.answeredAt, endsAt),
      ),
    );
}

function morningMistakes(db: Db, dayStart: Date, eveningStart: Date) {
  return db
    .select({ id: reviewLogs.id })
    .from(reviewLogs)
    .where(
      and(
        eq(reviewLogs.cardId, reviewCards.id),
        eq(reviewLogs.source, "daily"),
        eq(reviewLogs.correct, false),
        gte(reviewLogs.answeredAt, dayStart),
        lt(reviewLogs.answeredAt, eveningStart),
      ),
    );
}

/** 出題順を保ち、選択肢から正解を除く。 */
async function loadQuestions(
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

async function loadMaterials(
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

function materialsInQuestionOrder(
  ids: readonly string[],
  byId: ReadonlyMap<string, SrsMaterialLink>,
) {
  return ids.flatMap((id) => {
    const material = byId.get(id);
    return material ? [material] : [];
  });
}

async function countTraining(db: Db, caller: Caller): Promise<SrsTrainingCount> {
  const [totals] = await selectAccessibleCards(
    db,
    caller,
    {
      training_total: sql<number>`count(*) filter (where ${inTraining})`,
      mastered_total: sql<number>`count(*) filter (where ${mastered})`,
    },
    or(inTraining, mastered),
  );
  return totals;
}

/** 朝・夜の回ごとに出題し、夜は朝に間違えた問題から始める。 */
srsRoute.get("/api/srs/today", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const { slot, studyDate: today, startsAt, endsAt } = reviewSlotOf(new Date());
    const dayStart = new Date(studyDateStartMs(today));
    const dayEnd = new Date(studyDateStartMs(addStudyDays(today, 1)));

    await backfillCards(db, caller);
    const alreadyRelearned =
      slot === "evening" ? exists(eveningRelearnLogs(db, startsAt, endsAt)) : sql`0`;

    const [[answers], due, [training]] = await Promise.all([
      db
        .select({
          today: count(),
          slot: sql<number>`count(*) filter (where ${gte(reviewLogs.answeredAt, startsAt)} and ${lt(reviewLogs.answeredAt, endsAt)})`,
        })
        .from(reviewLogs)
        .innerJoin(quizQuestions, eq(quizQuestions.id, reviewLogs.questionId))
        .where(
          and(
            eq(reviewLogs.userId, caller.id),
            eq(quizQuestions.reviewEligible, true),
            inArray(reviewLogs.source, ["daily", "relearn"]),
            gte(reviewLogs.answeredAt, dayStart),
            lt(reviewLogs.answeredAt, dayEnd),
          ),
        ),
      selectAccessibleCards(
        db,
        caller,
        {
          ...queueCardFields,
          alreadyRelearned: alreadyRelearned.mapWith(Boolean),
        },
        lte(reviewCards.dueDate, today),
      ).orderBy(...dueOrder),
      selectAccessibleCards(db, caller, { n: count() }, inTraining),
    ]);

    const capacity = Math.max(0, SLOT_MAX - answers.slot);
    const relearn =
      slot === "evening" && capacity > 0
        ? await selectAccessibleCards(
            db,
            caller,
            queueCardFields,
            and(
              exists(morningMistakes(db, dayStart, startsAt)),
              notExists(eveningRelearnLogs(db, startsAt, endsAt)),
            ),
          )
            .orderBy(...dueOrder)
            .limit(capacity)
        : [];
    const relearnIds = new Set(relearn.map((card) => card.questionId));

    // 朝の誤答の解き直しは、通常の復習の枠と重複させない。
    const remainingDue = due.filter(
      (card) => !card.alreadyRelearned && !relearnIds.has(card.questionId),
    );
    const picked = [
      ...relearn,
      ...allocateDailyReview({
        trainingDue: remainingDue.filter((card) => card.trainingSince !== null),
        otherDue: remainingDue.filter((card) => card.trainingSince === null),
        capacity: capacity - relearn.length,
        trainingMax: TRAINING_SLOT_MAX,
      }),
    ];

    const shortfall = SLOT_MIN - answers.slot - picked.length;
    if (shortfall > 0) {
      // カードを更新しない解き直しも、今日解いた設問として前倒しから外す。
      const answersForCard = db
        .select({ id: reviewLogs.id })
        .from(reviewLogs)
        .where(
          and(
            eq(reviewLogs.cardId, reviewCards.id),
            gte(reviewLogs.answeredAt, dayStart),
            lt(reviewLogs.answeredAt, dayEnd),
          ),
        );
      const fill = await selectAccessibleCards(
        db,
        caller,
        queueCardFields,
        and(
          gt(reviewCards.dueDate, today),
          lt(reviewCards.lastReviewedAt, dayStart),
          notExists(answersForCard),
        ),
      )
        .orderBy(...dueOrder)
        .limit(shortfall);
      picked.push(...fill);
    }

    const review: SrsTodaySummary<SrsTodayQuestion> = {
      questions: (await loadQuestions(db, picked)).map((question) => ({
        ...question,
        relearn: relearnIds.has(question.id),
      })),
      answered_today: answers.today,
      due_total: due.length,
      today,
      slot,
      slot_ends_at: endsAt.toISOString(),
      next_slot_starts_at: endsAt.toISOString(),
      answered_in_slot: answers.slot,
      slot_max: SLOT_MAX,
      training_total: training.n,
    };
    return c.json({ review });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 復習を採点し、朝・夜の復習と特訓ではカードも更新する。 */
srsRoute.post("/api/srs/answer", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const body = (await c.req.json()) as {
      question_id?: unknown;
      selected_option_ids?: unknown;
      mode?: unknown;
    };
    const mode = body.mode === undefined ? "daily" : body.mode;
    if (mode !== "daily" && mode !== "training" && mode !== "retry" && mode !== "relearn") {
      throw new ApiError("invalid review mode", 400);
    }
    const questionId = typeof body.question_id === "string" ? body.question_id : "";
    if (!questionId) throw new ApiError("question_id is required", 400);
    const selected = new Set(
      Array.isArray(body.selected_option_ids)
        ? body.selected_option_ids.filter((v): v is string => typeof v === "string")
        : [],
    );

    // カード化された設問は、出題リスト外でも前倒し学習を許す。
    const [card] = await selectAccessibleCards(
      db,
      caller,
      {
        id: reviewCards.id,
        dueDate: reviewCards.dueDate,
        intervalDays: reviewCards.intervalDays,
        trainingSince: reviewCards.trainingSince,
        explanation: quizQuestions.explanation,
        materialIds: quizQuestions.materialLessonIds,
      },
      eq(reviewCards.questionId, questionId),
    ).limit(1);
    if (!card) {
      const [owned] = await db
        .select({ id: reviewCards.id })
        .from(reviewCards)
        .where(and(eq(reviewCards.userId, caller.id), eq(reviewCards.questionId, questionId)))
        .limit(1);
      if (!owned) throw new ApiError("review card not found", 404);
      throw new ApiError("not authorized for this question", 403);
    }

    const now = new Date();
    const { slot, studyDate, startsAt, endsAt } = reviewSlotOf(now);
    if (mode === "relearn" && slot !== "evening") {
      throw new ApiError("relearn is available only in the evening slot", 409);
    }

    const [correctRows, availableMaterials] = await Promise.all([
      db
        .select({ id: quizOptions.id })
        .from(quizOptions)
        .where(and(eq(quizOptions.questionId, questionId), eq(quizOptions.isCorrect, true))),
      loadMaterials(db, caller, card.materialIds),
    ]);
    const correct = new Set(correctRows.map((r) => r.id));
    const isCorrect = isExactSelection(correct, selected);

    let next = {
      dueDate: card.dueDate,
      intervalDays: card.intervalDays,
      inTraining: card.trainingSince !== null,
      becameMastered: false,
    };
    if (mode === "daily" || mode === "training") {
      const updated = await applyOutcomesToCards(
        db,
        caller.id,
        [{ questionId, correct: isCorrect }],
        now,
        { withLogs: true, source: mode },
      );
      const updatedCard = updated.get(questionId);
      if (!updatedCard) throw new ApiError("card update failed", 500);
      next = updatedCard;
    } else {
      await recordReattempt(
        db,
        {
          userId: caller.id,
          cardId: card.id,
          questionId,
          correct: isCorrect,
          answeredAt: now,
          source: mode,
        },
        new Date(studyDateStartMs(studyDate)),
        startsAt,
        endsAt,
      );
    }

    const result: SrsAnswerResult = {
      question_id: questionId,
      correct: isCorrect,
      correct_option_ids: [...correct],
      explanation: card.explanation,
      due_date: next.dueDate,
      interval_days: next.intervalDays,
      materials: materialsInQuestionOrder(
        card.materialIds,
        new Map(availableMaterials.map((m) => [m.lesson_id, m])),
      ),
      in_training: next.inTraining,
      became_mastered: next.becameMastered,
    };
    return c.json({ result });
  } catch (err) {
    return errorResponse(c, err);
  }
});

async function recordReattempt(
  db: Db,
  log: typeof reviewLogs.$inferInsert & {
    answeredAt: Date;
    source: Extract<SrsAnswerMode, "retry" | "relearn">;
  },
  dayStart: Date,
  startsAt: Date,
  endsAt: Date,
) {
  if (log.source === "retry") {
    await db.insert(reviewLogs).values(log);
    return;
  }
  // 同時に届いた解き直しも、朝の誤答 1 問につき夜の回に 1 行だけ記録する。
  const inserted = await db
    .insert(reviewLogs)
    .select(sql`
    select ${crypto.randomUUID()}, ${LEGACY_TENANT_ID}, ${reviewCards.userId},
      ${reviewCards.id}, ${reviewCards.questionId}, ${Number(log.correct)},
      ${log.answeredAt.getTime()}, 'relearn'
    from ${reviewCards}
    where ${eq(reviewCards.id, log.cardId)}
      and ${exists(morningMistakes(db, dayStart, startsAt))}
      and ${notExists(eveningRelearnLogs(db, startsAt, endsAt))}
  `)
    .returning({ id: reviewLogs.id });
  if (inserted.length === 0) {
    throw new ApiError("no morning mistake awaiting relearn", 409);
  }
}

/** 何度も間違えている問題を確認クイズごとにまとめる。 */
srsRoute.get("/api/srs/training", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const now = new Date();
    const since = new Date(now.getTime() - 30 * 86_400_000);
    const [totals, rows, recent] = await Promise.all([
      countTraining(db, caller),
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

    const summary: SrsTrainingSummary = {
      ...totals,
      groups: [...groups.values()]
        .map(({ group, materialIds }) => {
          group.materials = materialsInQuestionOrder(
            [...materialIds].sort(
              (a, b) => (materialOrder.get(a) ?? 0) - (materialOrder.get(b) ?? 0),
            ),
            byId,
          );
          return group;
        })
        .sort((a, b) => b.items.length - a.items.length),
      mastered_recent: recent.flatMap((row) =>
        row.mastered_at ? [{ ...row, mastered_at: row.mastered_at.toISOString() }] : [],
      ),
    };
    return c.json(summary);
  } catch (err) {
    return errorResponse(c, err);
  }
});

srsRoute.get("/api/srs/training/questions", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const lessonId = c.req.query("quiz_lesson_id");
    const query = selectAccessibleCards(
      db,
      caller,
      queueCardFields,
      and(inTraining, lessonId !== undefined ? eq(lessons.id, lessonId) : undefined),
    ).orderBy(desc(reviewCards.lapses), asc(quizQuestions.order), asc(quizQuestions.id));
    const cards = await (lessonId === undefined ? query.limit(TRAINING_QUESTION_MAX) : query);
    const result: SrsTrainingQuestions = { questions: await loadQuestions(db, cards) };
    return c.json(result);
  } catch (err) {
    return errorResponse(c, err);
  }
});

srsRoute.get("/api/srs/training/count", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    return c.json(await countTraining(db, caller));
  } catch (err) {
    return errorResponse(c, err);
  }
});
