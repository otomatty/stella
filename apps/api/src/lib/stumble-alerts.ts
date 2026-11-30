/**
 * つまずきの検知 (#38・07 §6.5)。既存の15分の cron で、有効な staff 全員に知らせる。
 *
 * 見る合図は次の 5 つ。
 * - 同じ課題で手元の確認の失敗が続く (`task_local_runs`)
 * - 数日進まない (学習の記録が平日 3 日ない)
 * - 確認 B が再提出・不合格になる (同じ課題の後の試行で合格していれば除く)
 * - 受講者の取り組みを理由に人に回した・AI が再提出にした提出が続く
 * - ヒントを最後まで開く (合格前に、今の版のヒントの最後の段まで開いた。`task_help_opens`)
 *
 * 知らせすぎないよう、通知 ID を出来事ごとに決めて同じ出来事を 2 度送らない。
 * 手元の失敗とヒントを最後まで開いた課題は、さらに受講者 1 人につき 1 日 1 通にまとめる。
 * 送った出来事は ID を主キーで引いて先に除くので、15分ごとに同じ書き込みを繰り返さない。
 */

import { lastLearningDate } from "./last-learning-date.js";
import {
  and,
  asc,
  desc,
  eq,
  gt,
  gte,
  inArray,
  isNull,
  lt,
  lte,
  notExists,
  or,
  sql,
} from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import type { StumbleSignal } from "@stella/shared/mentoring/weekly-memo";
import {
  aiConfirmedVerdict,
  ROUTE_REASON_LABELS,
  type RouteReason,
} from "@stella/shared/review/ai-review";
import { addStudyDays, studyDateWeekday, toStudyDate } from "@stella/shared/study/activity";
import {
  effectiveHintLevels,
  supportConfigOf,
  TASK_HELP_POLICIES,
  type TaskSupportConfig,
} from "@stella/shared/tasks/help";
import { TASK_KINDS, type TaskKind } from "@stella/shared/tasks/manifest";
import type { Db } from "../db/client.js";
import {
  aiReviews,
  notifications,
  profiles,
  submissions,
  taskHelpOpens,
  taskLocalRuns,
  taskProgress,
  tasks,
} from "../db/schema.js";
import { loadActiveStaffIds } from "./authz.js";
import { chunk, D1_MAX_BOUND_PARAMS } from "./enrollment-bulk.js";
import { inIds } from "./sql-in.js";

/** 同じ課題の同じ版で、続けて失敗した回数の下限。 */
export const LOCAL_FAILURE_STREAK = 5;
/** 連続の失敗がこれより短い間に収まっていれば、試行錯誤の途中とみなして知らせない。 */
export const LOCAL_FAILURE_MIN_SPAN_MS = 60 * 60_000;
/** 学習の記録がない平日の日数。週末は数えない。 */
export const IDLE_WEEKDAYS = 3;
/** 確認 B の判定をさかのぼる期間。導入時に過去の判定をまとめて送らないため。 */
export const ASSESSMENT_B_WINDOW_MS = 3 * 86_400_000;
/** 人に回した・AI が再提出にした提出が続いたとみなす件数。 */
export const REVIEW_ESCALATION_STREAK = 3;
/**
 * 知らせる続きの、判定が当たった時刻 (`ai_reviews.applied_at`) の期間。続きの中で最後に当たった
 * 判定がこの期間に入るときだけ知らせる。導入時に過去の判定をまとめて送らないため。
 */
export const REVIEW_ESCALATION_WINDOW_MS = 3 * 86_400_000;
/** 続きを数えるためにさかのぼる、提出の日時 (`submitted_at`) の期間。これより前の提出は数えない。 */
export const REVIEW_ESCALATION_LOOKBACK_MS = 30 * 86_400_000;
/**
 * 受講者の取り組みに関わる、人に回した理由。AI や教材の都合 (AI が判定できない・必須の評価項目が
 * 無い・所見の位置ずれ・返信と解答例の重なり) だけで回った提出は、続きに数えも切りもしない。
 * 講師への相談は受講者が自分で選ぶ支援なので、相談の提出はそもそも見ない。
 * 配布したテストに合わせた決め打ちの疑いは、受講者の取り組みに関わる理由として数える。
 * CI の照合は、食い違い (失敗した実行・別のコミット・別のワークフロー) だけを数える。照合できない
 * (GitHub の回数制限・不調など) は受講者の取り組みと限らない (07 §5.5)。
 */
export const LEARNER_ESCALATION_REASONS: readonly RouteReason[] = [
  "machine-check",
  "ci-mismatch",
  "unallowed-support",
  "rubric-unmet",
  "rubric-undetermined",
  "test-fitting",
  "low-confidence",
  "task-condition",
];
/**
 * ヒントを最後まで開く: 最後の段に届いた時刻 (最後の段以上を合格前に初めて開いた時刻) の期間。
 * 導入時に過去の記録をまとめて送らないため (確認 B・人に回る提出と同じ 3 日)。
 */
export const HINTS_EXHAUSTED_WINDOW_MS = 3 * 86_400_000;

interface Learner {
  learnerId: string;
  learnerName: string;
  /** 最後に学習した日 (日本時間の YYYY-MM-DD)。記録がなければ空文字。 */
  lastActive: string;
  active: number;
}

/** 有効な受講者と、最後に学習した日。検知は受講者ごとに 1 回。 */
async function activeLearners(db: Db): Promise<Learner[]> {
  // drizzle の sql 断片は profiles.id を "id" とだけ出すので、副問い合わせの中では表名を付ける。
  const learner = sql`profiles.id`;
  return db
    .select({
      learnerId: profiles.id,
      learnerName: profiles.displayName,
      // 視聴・完了・手元の確認・提出・復習・受講開始のどれもない日を、学習の記録がない日とする。
      lastActive: lastLearningDate(learner),
      active: sql<number>`exists (select 1 from enrollments where user_id = ${learner} and status = 'active')`,
    })
    .from(profiles)
    .where(and(eq(profiles.role, "student"), eq(profiles.disabled, false)))
    .groupBy(profiles.id)
    .orderBy(asc(profiles.id));
}

/** `from` の翌日から `to` の前日までの平日の数。`limit` まで数えたら止める。 */
export function weekdaysBetween(from: string, to: string, limit = 31): number {
  let n = 0;
  for (let d = addStudyDays(from, 1), i = 0; d < to && i < 400; d = addStudyDays(d, 1), i++) {
    const w = studyDateWeekday(d);
    if (w !== 0 && w !== 6 && ++n >= limit) break;
  }
  return n;
}

/**
 * 通知 ID の種類の部分。手元の失敗だけは種類の名前 (`local-failures`) と違う `local` のまま
 * (導入時の ID。変えると送った通知を引けなくなり、同じ日に 2 通目を送ってしまう)。
 */
const SIGNAL_ID_SEGMENT: Record<StumbleSignal, string> = {
  "local-failures": "local",
  idle: "idle",
  "assessment-b": "assessment-b",
  "review-escalations": "review-escalations",
  "hints-exhausted": "hints-exhausted",
};

/** 管理者ごとに届く通知から、受講者とシグナルごとに最新の 1 件を採る。 */
export async function loadRecentStumbleConcerns(db: Db, userIds: readonly string[], now: Date) {
  const rows = await db.all<{
    userId: string;
    signal: string;
    title: string;
    body: string;
    createdAt: number;
  }>(sql`
    with recent as (
      select id, case when json_valid(payload) then json_extract(payload, '$.learner_id') end userId,
        case when json_valid(payload) then json_extract(payload, '$.signal') end signal,
        title, body, created_at createdAt
      from notifications
      where type = 'learner_stumble' and created_at between ${now.getTime() - 14 * 86_400_000} and ${now.getTime()}
    ), ranked as (
      select *, row_number() over (partition by userId, signal order by createdAt desc, id) rank
      from recent
      where userId in (select value from json_each(${JSON.stringify(userIds)}))
        and typeof(signal) = 'text' and signal <> ''
    )
    select userId, signal, title, body, createdAt from ranked
    where rank = 1 order by createdAt desc, signal
  `);
  return rows.map(({ createdAt, ...row }) => ({
    ...row,
    created_at: new Date(createdAt).toISOString(),
  }));
}

/**
 * 受講者 1 人・種類 1 つのつまずきの通知 ID の接頭辞 (`stumble:<種類>:<受講者>:`)。
 * 育成メモの材料もこの接頭辞で引く (作る側と読む側で文字列を書き写さない)。
 */
export const stumbleIdPrefix = (signal: StumbleSignal, learnerId: string) =>
  `stumble:${SIGNAL_ID_SEGMENT[signal]}:${learnerId}:`;

const stumbleId = (signal: StumbleSignal, learnerId: string, recipientId: string, key: string) =>
  `${stumbleIdPrefix(signal, learnerId)}${recipientId}:${key}`;

/**
 * 通知 ID から宛先を除いた出来事の鍵。宛先が複数でも、同じ出来事は 1 回だけ数える。
 * 形は `stumble:<種類>:<受講者>:<宛先>:<鍵>`。
 */
export function stumbleEventKey(id: string, signal: StumbleSignal, learnerId: string): string {
  const prefix = stumbleIdPrefix(signal, learnerId);
  const rest = id.startsWith(prefix) ? id.slice(prefix.length) : id;
  const split = rest.indexOf(":");
  return split === -1 ? rest : rest.slice(split + 1);
}

/** 受講者 1 人・種類 1 つのつまずきの通知を、主キーの範囲で引く条件 (接頭辞の次の文字の手前まで)。 */
export function stumbleIdRange(signal: StumbleSignal, learnerId: string) {
  const prefix = stumbleIdPrefix(signal, learnerId);
  return and(gte(notifications.id, prefix), lt(notifications.id, `${prefix.slice(0, -1)};`));
}

/** 既に送った通知の ID。主キーで引くだけで、過去の通知は読まない。 */
async function sentIds(db: Db, ids: string[]): Promise<Set<string>> {
  const sent = new Set<string>();
  for (const part of chunk([...new Set(ids)], D1_MAX_BOUND_PARAMS - 10)) {
    const rows = await db
      .select({ id: notifications.id })
      .from(notifications)
      .where(and(eq(notifications.type, "learner_stumble"), inIds(notifications.id, part)));
    for (const row of rows) sent.add(row.id);
  }
  return sent;
}

/** 通知を 1 件入れる。同時に動いた cron が先に入れていれば false。 */
async function insertOnce(db: Db, values: typeof notifications.$inferInsert): Promise<boolean> {
  const inserted = await db
    .insert(notifications)
    .values(values)
    .onConflictDoNothing({ target: notifications.id })
    .returning({ id: notifications.id });
  return inserted.length > 0;
}

async function notifyLocalFailures(
  db: Db,
  learners: Map<string, Learner>,
  staffIds: string[],
  now: Date,
  today: string,
) {
  const rows = await db
    .select({
      learnerId: taskLocalRuns.userId,
      taskId: taskLocalRuns.taskId,
      title: tasks.title,
      streak: taskLocalRuns.failureStreak,
      startedAt: taskLocalRuns.streakStartedAt,
    })
    .from(taskLocalRuns)
    .innerJoin(tasks, eq(tasks.id, taskLocalRuns.taskId))
    .where(
      and(
        gte(taskLocalRuns.failureStreak, LOCAL_FAILURE_STREAK),
        isNull(taskLocalRuns.streakAlertedAt),
        lte(taskLocalRuns.streakStartedAt, new Date(now.getTime() - LOCAL_FAILURE_MIN_SPAN_MS)),
      ),
    )
    .orderBy(asc(taskLocalRuns.userId), asc(taskLocalRuns.streakStartedAt));
  const byLearner = new Map<string, { learner: Learner; rows: typeof rows }>();
  for (const row of rows) {
    const learner = learners.get(row.learnerId);
    if (!learner) continue;
    const entry = byLearner.get(row.learnerId) ?? { learner, rows: [] };
    entry.rows.push(row);
    byLearner.set(row.learnerId, entry);
  }
  // 1 日 1 通まで (宛先ごと)。今日すでに送った宛先は飛ばし、残りの課題は翌日に回す。
  const sent = await sentIds(
    db,
    [...byLearner.values()].flatMap(({ learner }) =>
      staffIds.map((staffId) => stumbleId("local-failures", learner.learnerId, staffId, today)),
    ),
  );
  for (const { learner, rows: list } of byLearner.values()) {
    const [first] = list;
    if (!first) continue;
    const pending = staffIds.filter(
      (staffId) => !sent.has(stumbleId("local-failures", learner.learnerId, staffId, today)),
    );
    // 今日の分が全宛先に届いていれば、あとから条件を満たした課題には印を付けず翌日に回す。
    if (pending.length === 0) continue;
    try {
      const rest = list.length - 1;
      let inserted = false;
      for (const staffId of pending) {
        const id = stumbleId("local-failures", learner.learnerId, staffId, today);
        const ok = await insertOnce(db, {
          id,
          userId: staffId,
          type: "learner_stumble",
          title: `${learner.learnerName}さんが同じ課題でつまずいています`,
          body: `「${first.title}」で手元の確認が${first.streak}回続けて失敗しています${rest > 0 ? `(ほか${rest}件の課題でも続いています)` : ""}。声を掛けるか、管理者への相談を勧めてください。`,
          payload: {
            learner_id: learner.learnerId,
            signal: "local-failures",
            task_ids: list.map((r) => r.taskId),
          },
        });
        if (ok) inserted = true;
      }
      if (!inserted) continue;
      // 連続の始まりで照合する。知らせる間に合格して数え直した連続には印を付けない。
      const [head, ...tail] = list.flatMap((r) =>
        r.startedAt
          ? [
              db
                .update(taskLocalRuns)
                .set({ streakAlertedAt: now })
                .where(
                  and(
                    eq(taskLocalRuns.userId, learner.learnerId),
                    eq(taskLocalRuns.taskId, r.taskId),
                    eq(taskLocalRuns.streakStartedAt, r.startedAt),
                  ),
                ),
            ]
          : [],
      );
      if (head) await db.batch([head, ...tail]);
    } catch (e) {
      console.error(
        "[cron] stumble notification failed",
        { learnerId: learner.learnerId, signal: "local" },
        e,
      );
    }
  }
}

async function notifyIdle(db: Db, learners: Learner[], staffIds: string[], today: string) {
  const idle = learners.filter(
    (learner) =>
      learner.active &&
      learner.lastActive &&
      weekdaysBetween(learner.lastActive, today, IDLE_WEEKDAYS) >= IDLE_WEEKDAYS,
  );
  // 止まった期間ごとに、宛先 1 通。学習を再開して再び止まれば、最後の日が変わるので新しい通知になる。
  const sent = await sentIds(
    db,
    idle.flatMap((learner) =>
      staffIds.map((staffId) => stumbleId("idle", learner.learnerId, staffId, learner.lastActive)),
    ),
  );
  for (const learner of idle) {
    try {
      for (const staffId of staffIds) {
        const id = stumbleId("idle", learner.learnerId, staffId, learner.lastActive);
        if (sent.has(id)) continue;
        await insertOnce(db, {
          id,
          userId: staffId,
          type: "learner_stumble",
          title: `${learner.learnerName}さんの学習が止まっています`,
          body: `最後の学習の記録は${learner.lastActive}で、平日${IDLE_WEEKDAYS}日以上記録がありません。声を掛けるか、ペースを相談してください。`,
          payload: {
            learner_id: learner.learnerId,
            signal: "idle",
            last_active: learner.lastActive,
          },
        });
      }
    } catch (e) {
      console.error(
        "[cron] stumble notification failed",
        { learnerId: learner.learnerId, signal: "idle" },
        e,
      );
    }
  }
}

async function notifyAssessmentB(
  db: Db,
  learners: Map<string, Learner>,
  staffIds: string[],
  now: Date,
) {
  const later = alias(submissions, "later");
  const rows = await db
    .select({
      id: submissions.id,
      learnerId: submissions.studentId,
      taskId: submissions.taskId,
      title: tasks.title,
      verdict: submissions.verdict,
    })
    .from(submissions)
    .innerJoin(tasks, eq(tasks.id, submissions.taskId))
    .where(
      and(
        eq(submissions.taskKind, "assessment-b"),
        gte(submissions.reviewedAt, new Date(now.getTime() - ASSESSMENT_B_WINDOW_MS)),
        inArray(submissions.verdict, ["resubmit", "fail"]),
        // 同じ課題の後の試行で合格していれば知らせない。課題の進捗 (task_progress) は
        // 一度でも合格すると合格のまま残るので、合格した後に落ちた (後退した) ことを見落とす。
        // 試行の順は提出の保存がロックの中で振る attempt で決める (レビューの確定と同じ順)。
        notExists(
          db
            .select({ one: sql`1` })
            .from(later)
            .where(
              and(
                eq(later.studentId, submissions.studentId),
                eq(later.taskId, submissions.taskId),
                eq(later.verdict, "pass"),
                gt(later.attempt, submissions.attempt),
              ),
            ),
        ),
      ),
    );
  const candidates = rows.flatMap((row) => {
    const learner = row.learnerId ? learners.get(row.learnerId) : undefined;
    return learner ? [{ row, learner }] : [];
  });
  const sent = await sentIds(
    db,
    candidates.flatMap(({ row, learner }) =>
      staffIds.map((staffId) => stumbleId("assessment-b", learner.learnerId, staffId, row.id)),
    ),
  );
  for (const { row, learner } of candidates) {
    try {
      for (const staffId of staffIds) {
        const id = stumbleId("assessment-b", learner.learnerId, staffId, row.id);
        if (sent.has(id)) continue;
        await insertOnce(db, {
          id,
          userId: staffId,
          type: "learner_stumble",
          title: `${learner.learnerName}さんが確認Bで${row.verdict === "fail" ? "不合格" : "再提出"}になりました`,
          body: `「${row.title}」の定着を確認できませんでした。補習の小問題と、翌日以降の未見の問題で確かめてください。`,
          payload: {
            learner_id: learner.learnerId,
            signal: "assessment-b",
            task_id: row.taskId,
            submission_id: row.id,
          },
        });
      }
    } catch (e) {
      console.error(
        "[cron] stumble notification failed",
        { learnerId: learner.learnerId, signal: "assessment-b" },
        e,
      );
    }
  }
}

/**
 * 新形式の提出 (相談を除く) の一次レビューを提出の新しい順にたどる。AI の合格に当たるまでに、
 * 受講者の取り組みを理由に人に回した・AI が再提出にした提出が
 * `REVIEW_ESCALATION_STREAK` 件以上続いていれば知らせる。
 *
 * 続きごとに 1 度。続きの境目は、受講者が最後に AI で合格した提出 (提出の順。30 日より前でも引く)
 * で決める。その境目より後の提出を含む知らせを、この宛先にすでに送っていれば送らない (知らせに
 * 続きの最後の提出の日時を残しておき、境目と比べる)。続きの最初の提出で ID を決めると、続きが
 * 30 日の期間を超えたときに最初の提出が期間から落ち、同じ続きを知らせ直してしまう。続きが伸びても
 * 知らせ直さず、AI で合格して切れたあとの新しい続きは改めて知らせる。
 *
 * 時間の軸は 2 つを使い分ける。続きの並びと 30 日の期間は受講者の提出の順 (`submitted_at`) で、
 * 判定がやり直しなどで遅れて当たっても、提出の順は変わらない。「直近 3 日」だけは判定が当たった時刻
 * (`applied_at`) で見る。前の提出の判定が遅れて当たり、そこで続きがそろうこともあるので、続きの中で
 * 最後に当たった判定を起点にする (最新の提出の判定の時刻で見ると、そろった続きを取りこぼす)。
 */
async function notifyReviewEscalations(
  db: Db,
  learnersById: Map<string, Learner>,
  staffIds: string[],
  now: Date,
) {
  const applied = and(
    eq(aiReviews.disposition, "applied"),
    eq(submissions.submissionMode, "submit"),
  );
  // 直近に人に回した・AI が再提出にした提出の受講者だけを見る (15分ごとに全員の履歴を読まない)。
  const recent = await db
    .selectDistinct({ learnerId: submissions.studentId })
    .from(aiReviews)
    .innerJoin(submissions, eq(submissions.id, aiReviews.submissionId))
    .where(
      and(
        applied,
        or(eq(aiReviews.outcome, "escalated"), eq(aiReviews.proposedVerdict, "resubmit")),
        gte(aiReviews.appliedAt, new Date(now.getTime() - REVIEW_ESCALATION_WINDOW_MS)),
      ),
    );
  const learners = recent.flatMap((r) => {
    const learner = r.learnerId ? learnersById.get(r.learnerId) : undefined;
    return learner ? [learner] : [];
  });
  const candidates: {
    learner: Learner;
    /** 続きの境目 (最後に AI で合格した提出の日時、ミリ秒)。無ければ 0。 */
    segmentStart: number;
    streak: {
      submissionId: string;
      taskId: string | null;
      title: string;
      reasons: RouteReason[];
      submittedAt: Date;
    }[];
  }[] = [];
  // 受講者を 50 人ずつ引く。
  for (const part of chunk(learners, 50)) {
    const rows = await db
      .select({
        learnerId: submissions.studentId,
        submissionId: submissions.id,
        taskId: submissions.taskId,
        title: submissions.assignmentTitle,
        outcome: aiReviews.outcome,
        proposedVerdict: aiReviews.proposedVerdict,
        reasons: aiReviews.routeReasons,
        appliedAt: aiReviews.appliedAt,
        submittedAt: submissions.submittedAt,
      })
      .from(aiReviews)
      .innerJoin(submissions, eq(submissions.id, aiReviews.submissionId))
      .where(
        and(
          applied,
          inIds(
            submissions.studentId,
            part.map((p) => p.learnerId),
          ),
          gte(submissions.submittedAt, new Date(now.getTime() - REVIEW_ESCALATION_LOOKBACK_MS)),
        ),
      )
      .orderBy(desc(submissions.submittedAt), desc(aiReviews.appliedAt));
    // 続きの境目 = 受講者が最後に AI で合格した提出の日時。30 日の期間の外にあっても引く。
    const cuts = new Map(
      (
        await db
          .select({
            learnerId: submissions.studentId,
            at: sql<number | null>`max(${submissions.submittedAt})`,
          })
          .from(aiReviews)
          .innerJoin(submissions, eq(submissions.id, aiReviews.submissionId))
          .where(
            and(
              applied,
              eq(aiReviews.outcome, "confirmed"),
              sql`coalesce(${aiReviews.proposedVerdict}, 'pass') = 'pass'`,
              inIds(
                submissions.studentId,
                part.map((p) => p.learnerId),
              ),
            ),
          )
          .groupBy(submissions.studentId)
      ).flatMap((r) =>
        r.learnerId && r.at !== null ? [[r.learnerId, Number(r.at)] as const] : [],
      ),
    );
    // AI の判定待ち (`queued`) の新形式の提出のうち、いちばん新しいものの日時。判定は提出ごとに別の
    // ジョブで当たるので、提出の順と違う順で当たる。判定待ちを飛び越えて数えると、あとでそれが
    // AI の合格になったとき、続きが無かったことになる。そこで判定待ちに当たったら止め、判定が
    // 当たったあとの cron で改めて数える。置き換え済み (`superseded`) と、人が先に確定した提出
    // (`human`) は判定が当たらないので待たない。提出時に人に回すと決まった提出 (照合の食い違いなど)
    // は `escalated` で、判定が当たっても合格にはならないので、待たずに当たってから数える。
    const waiting = new Map(
      (
        await db
          .select({
            learnerId: submissions.studentId,
            at: sql<number | null>`max(${submissions.submittedAt})`,
          })
          .from(submissions)
          .where(
            and(
              inIds(
                submissions.studentId,
                part.map((p) => p.learnerId),
              ),
              eq(submissions.submissionMode, "submit"),
              eq(submissions.aiReviewStatus, "queued"),
              gte(submissions.submittedAt, new Date(now.getTime() - REVIEW_ESCALATION_LOOKBACK_MS)),
            ),
          )
          .groupBy(submissions.studentId)
      ).flatMap((r) =>
        r.learnerId && r.at !== null ? [[r.learnerId, Number(r.at)] as const] : [],
      ),
    );
    // 受講者ごとに振り分ける (並びは保つ)。
    const byLearner = new Map<string, typeof rows>();
    for (const row of rows) {
      if (!row.learnerId) continue;
      const list = byLearner.get(row.learnerId) ?? [];
      list.push(row);
      byLearner.set(row.learnerId, list);
    }
    for (const learner of part) {
      // 新しい順。AI の合格で続きが切れる。AI や教材の都合だけで回った提出は飛ばす。
      // 判定待ちの提出より前 (提出の順) には進まない。
      const stopAt = waiting.get(learner.learnerId) ?? Number.NEGATIVE_INFINITY;
      const streak: typeof rows = [];
      const seen = new Set<string>();
      for (const row of byLearner.get(learner.learnerId) ?? []) {
        if (row.submittedAt.getTime() <= stopAt) break;
        if (seen.has(row.submissionId)) continue;
        seen.add(row.submissionId);
        const verdict = aiConfirmedVerdict(row);
        if (verdict === "pass") break;
        // AI が再提出を確定すると routeReasons は空になる。通知には未達があったことを残す。
        if (verdict === "resubmit") streak.push({ ...row, reasons: ["rubric-unmet"] });
        else if (row.reasons.some((r) => LEARNER_ESCALATION_REASONS.includes(r))) streak.push(row);
      }
      // 続きがそろった時刻 = 続きの中で最後に当たった判定の時刻。
      const completedAt = Math.max(0, ...streak.map((r) => r.appliedAt?.getTime() ?? 0));
      if (
        streak.length < REVIEW_ESCALATION_STREAK ||
        completedAt < now.getTime() - REVIEW_ESCALATION_WINDOW_MS
      )
        continue;
      candidates.push({
        learner,
        segmentStart: cuts.get(learner.learnerId) ?? 0,
        streak: streak.reverse(),
      });
    }
  }
  for (const { learner, segmentStart, streak } of candidates) {
    const latest = streak[streak.length - 1];
    if (!latest) continue;
    const reasons = LEARNER_ESCALATION_REASONS.filter((r) =>
      streak.some((s) => s.reasons.includes(r)),
    ).map((r) => ROUTE_REASON_LABELS[r]);
    try {
      for (const staffId of staffIds) {
        // 同じ続き (境目より後の提出) をこの宛先にすでに知らせていれば送らない。
        const [already] = await db
          .select({ one: sql`1` })
          .from(notifications)
          .where(
            and(
              stumbleIdRange("review-escalations", learner.learnerId),
              eq(notifications.type, "learner_stumble"),
              eq(notifications.userId, staffId),
              sql`json_extract(${notifications.payload}, '$.last_submitted_at') > ${segmentStart}`,
            ),
          )
          .limit(1);
        if (already) continue;
        // ID は続きの最後の提出で決める (同時に動いた cron の二重の挿入を主キーで防ぐ)。
        const id = stumbleId("review-escalations", learner.learnerId, staffId, latest.submissionId);
        await insertOnce(db, {
          id,
          userId: staffId,
          type: "learner_stumble",
          title: `${learner.learnerName}さんの提出で続けて確認や修正が必要になっています`,
          body: `直近の提出${streak.length}件 (最新は「${latest.title}」) は、人に回した・AI が再提出にした提出です。理由: ${reasons.join("、")}。課題文やコーディング規則のどこで迷っているかを聞いてください。`,
          payload: {
            learner_id: learner.learnerId,
            signal: "review-escalations",
            submission_ids: streak.map((s) => s.submissionId),
            task_ids: [...new Set(streak.flatMap((s) => (s.taskId ? [s.taskId] : [])))],
            // 続きの最後の提出の日時。次の cron が、同じ続きを知らせたかを境目と比べて決める。
            last_submitted_at: latest.submittedAt.getTime(),
          },
        });
      }
    } catch (e) {
      console.error(
        "[cron] stumble notification failed",
        { learnerId: learner.learnerId, signal: "review-escalations" },
        e,
      );
    }
  }
}

/** 課題の定義の `support` (json_extract の結果) を読む。読めなければいちばん厳しい設定 (ヒント 0 段)。 */
function supportOfJson(raw: string | null): TaskSupportConfig {
  try {
    return supportConfigOf({ support: raw === null ? undefined : JSON.parse(raw) });
  } catch {
    return supportConfigOf(undefined);
  }
}

/** ヒントを最後まで開いた課題 1 つ。 */
interface HintsExhausted {
  taskId: string;
  title: string;
  /** 今の版のヒントの段の数 (= 最後の段)。 */
  levels: number;
  /** 最後の段の次が解答例 (`after-hints`) か。 */
  solutionNext: boolean;
  /** 最後の段に届いた時刻 (最後の段以上を合格前に初めて開いた時刻、ミリ秒)。 */
  reachedAt: number;
}

/**
 * ヒントを最後まで開く。合格前に、課題の今の版のヒントの最後の段 (`support.hintLevels` 段目) まで
 * 開いたら知らせる。罰ではなく、行き詰まっているかもしれない合図として送る。
 *
 * - 段の進み具合は、解放の判定 (`taskHelpAccess`) と同じく版をまたいで引き継ぐ。前の版で 2 段目まで、
 *   今の版で 3 段目を開いても最後まで開いたことになる。段の数は今の版の定義で数える (`hints.md` の
 *   段の数とそろうことは `content:check` が確かめている)。
 * - 最後の段に届いた時刻 = 最後の段以上を合格前に初めて開いた時刻 (版を問わない)。同じ段を新しい
 *   版で開き直しても時刻は変わらないので、版が変わっただけでは知らせ直さない。
 * - ヒントが 0 段の課題 (統合・確認A・B と、段を持たない課題) は見ない。解答例を開いたことは数えない
 *   (`after-hints` の解答例は最後の段の後でしか開けず、自力・修正の解答例は挑戦の回数で開く。回数は
 *   手元の失敗の合図が見る)。合格後に開いた段 (`after_pass`) は数えず、今は合格している課題も除く。
 * - 最後の段に届いた時刻が `HINTS_EXHAUSTED_WINDOW_MS` の中の課題だけを知らせる (導入時に過去の
 *   記録をまとめて送らないため)。
 * - 手元の失敗と同じく、受講者 1 人につき宛先ごとに 1 日 1 通にまとめる。同じ受講者・課題は、期間の中に
 *   その宛先へ送った知らせ (`task_ids`) に入っていれば送らない。今日すでに送っていれば、残りは翌日に回す。
 */
async function notifyHintsExhausted(
  db: Db,
  learners: Map<string, Learner>,
  staffIds: string[],
  now: Date,
  today: string,
) {
  const windowStart = new Date(now.getTime() - HINTS_EXHAUSTED_WINDOW_MS);
  // 直近に合格前のヒントを開いた受講者・課題 (開いた時刻の索引で引き、表を全部読まない)。
  const recent = db
    .selectDistinct({
      userId: taskHelpOpens.userId,
      taskId: taskHelpOpens.taskId,
    })
    .from(taskHelpOpens)
    .where(
      and(
        gte(taskHelpOpens.openedAt, windowStart),
        eq(taskHelpOpens.item, "hint"),
        eq(taskHelpOpens.afterPass, false),
      ),
    )
    .as("recent");
  const opens = alias(taskHelpOpens, "opens");
  // その受講者・課題の合格前のヒントを、期間の前の分も段ごとに引く (最後の段に届いた時刻を決めるため)。
  const rows = await db
    .select({
      learnerId: recent.userId,
      taskId: recent.taskId,
      level: opens.level,
      firstOpenedAt: sql<number>`min(${opens.openedAt})`,
      title: tasks.title,
      kind: tasks.kind,
      support: sql<string | null>`json_extract(${tasks.definition}, '$.support')`,
    })
    .from(recent)
    .innerJoin(
      opens,
      and(
        eq(opens.userId, recent.userId),
        eq(opens.taskId, recent.taskId),
        eq(opens.item, "hint"),
        eq(opens.afterPass, false),
      ),
    )
    .innerJoin(tasks, eq(tasks.id, recent.taskId))
    .where(
      // 今は合格している課題は知らせない (合格は版が変わっても合格のまま。`task-help` と同じ)。
      notExists(
        db
          .select({ one: sql`1` })
          .from(taskProgress)
          .where(
            and(
              eq(taskProgress.userId, recent.userId),
              eq(taskProgress.taskId, recent.taskId),
              inArray(taskProgress.status, ["passed", "ai-passed"]),
            ),
          ),
      ),
    )
    .groupBy(recent.userId, recent.taskId, opens.level);

  // 受講者・課題ごとに段をまとめる。有効な受講者の記録だけ。
  const byTask = new Map<string, { learner: Learner; rows: typeof rows }>();
  for (const row of rows) {
    const learner = learners.get(row.learnerId);
    if (!learner) continue;
    const key = `${row.learnerId}\n${row.taskId}`;
    const entry = byTask.get(key) ?? { learner, rows: [] };
    entry.rows.push(row);
    byTask.set(key, entry);
  }
  const byLearner = new Map<string, { learner: Learner; list: HintsExhausted[] }>();
  for (const { learner, rows: levels } of byTask.values()) {
    const [head] = levels;
    if (!head || !(TASK_KINDS as readonly string[]).includes(head.kind)) continue;
    const kind = head.kind as TaskKind;
    const support = supportOfJson(head.support);
    const last = effectiveHintLevels(kind, support);
    if (last < 1) continue;
    const reachedAt = Math.min(
      ...levels.filter((r) => r.level >= last).map((r) => Number(r.firstOpenedAt)),
    );
    if (!Number.isFinite(reachedAt) || reachedAt < windowStart.getTime()) continue;
    const entry = byLearner.get(learner.learnerId) ?? { learner, list: [] };
    entry.list.push({
      taskId: head.taskId,
      title: head.title,
      levels: last,
      solutionNext:
        support.solutionUnlock === "after-hints" &&
        TASK_HELP_POLICIES[kind].solutionUnlocks.includes("after-hints"),
      reachedAt,
    });
    byLearner.set(learner.learnerId, entry);
  }
  if (byLearner.size === 0) return;

  // 期間の中に送った知らせ。ID の末尾は送った日なので、期間の始まりの日より前は数えない
  // (期間の中に届いた課題を知らせるのは、届いた日以降)。宛先ごとに、その宛先へ送った課題だけを除く。
  const fromDate = toStudyDate(windowStart);
  const notifiedByStaff = new Map<string, Set<string>>();
  const sentIdSet = new Set<string>();
  for (const part of chunk([...byLearner.values()], Math.floor((D1_MAX_BOUND_PARAMS - 10) / 2))) {
    const sent = await db
      .select({
        id: notifications.id,
        userId: notifications.userId,
        payload: notifications.payload,
      })
      .from(notifications)
      .where(
        and(
          eq(notifications.type, "learner_stumble"),
          or(...part.map(({ learner }) => stumbleIdRange("hints-exhausted", learner.learnerId))),
        ),
      );
    for (const row of sent) {
      const date = row.id.slice(-10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < fromDate) continue;
      const learnerId = row.payload.learner_id;
      const taskIds = row.payload.task_ids;
      if (typeof learnerId !== "string" || !Array.isArray(taskIds)) continue;
      const notified = notifiedByStaff.get(row.userId) ?? new Set<string>();
      for (const taskId of taskIds) notified.add(`${learnerId}\n${taskId}`);
      notifiedByStaff.set(row.userId, notified);
      sentIdSet.add(row.id);
    }
  }
  for (const { learner, list } of byLearner.values()) {
    for (const staffId of staffIds) {
      const id = stumbleId("hints-exhausted", learner.learnerId, staffId, today);
      // 1 日 1 通まで。今日すでに送っていれば、残りの課題は翌日に回す (期間の中にあれば)。
      if (sentIdSet.has(id)) continue;
      const notified = notifiedByStaff.get(staffId);
      const fresh = list
        .filter((e) => !notified?.has(`${learner.learnerId}\n${e.taskId}`))
        .sort((a, b) => a.reachedAt - b.reachedAt);
      const [first] = fresh;
      if (!first) continue;
      try {
        const rest = fresh.length - 1;
        await insertOnce(db, {
          id,
          userId: staffId,
          type: "learner_stumble",
          title: `${learner.learnerName}さんがヒントを最後まで開きました`,
          body: `「${first.title}」で、合格前にヒントを最後の段 (${first.levels}段目) まで開きました${rest > 0 ? `(ほか${rest}件の課題でも最後まで開いています)` : ""}。${first.solutionNext ? "次は解答例を開ける段です。" : ""}ヒントを使うのは悪いことではありませんが、行き詰まっているかもしれません。責めずに、どこで迷っているかを聞くか、管理者への相談を勧めてください。`,
          payload: {
            learner_id: learner.learnerId,
            signal: "hints-exhausted",
            task_ids: fresh.map((e) => e.taskId),
          },
        });
      } catch (e) {
        console.error(
          "[cron] stumble notification failed",
          { learnerId: learner.learnerId, signal: "hints-exhausted" },
          e,
        );
      }
    }
  }
}

/** 15分の cron から呼ぶ。1 つの合図が失敗しても、ほかの合図は続ける。 */
export async function notifyStumbles(db: Db, now = new Date()) {
  const staffIds = await loadActiveStaffIds(db);
  if (staffIds.length === 0) return;
  const list = await activeLearners(db);
  if (list.length === 0) return;
  const learners = new Map(list.map((learner) => [learner.learnerId, learner]));
  const today = toStudyDate(now);
  const results = await Promise.allSettled([
    notifyLocalFailures(db, learners, staffIds, now, today),
    notifyIdle(db, list, staffIds, today),
    notifyAssessmentB(db, learners, staffIds, now),
    notifyReviewEscalations(db, learners, staffIds, now),
    notifyHintsExhausted(db, learners, staffIds, now, today),
  ]);
  for (const r of results)
    if (r.status === "rejected") console.error("[cron] stumble detection failed", r.reason);
}
