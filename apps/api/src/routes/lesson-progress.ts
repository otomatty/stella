/**
 * レッスン進捗 API (旧 lesson_progress テーブル直アクセス + upsert_lesson_progress RPC)。
 *
 * 旧 RLS の置き換え (アプリ層認可):
 *   - 受講者は自分の進捗のみ read/write   … user_id = caller.id を強制
 *   - 管理者は read                     … requireAdmin
 *
 * 端末間 Last-Write-Wins は upsert の setWhere (excluded.updated_at > 既存) で担保する
 * (旧 upsert_lesson_progress RPC と同じ意味論)。
 *
 * upsert 時は日別学習ログ (`study_activity`) の当日分もサーバ側で加算する (Issue #73)。
 */

import { Hono } from "hono";
import { eq, sql } from "drizzle-orm";
import { normalizeProgressRows, type ProgressSyncInput } from "@stella/shared/study/progress-sync";

import { getCaller, errorResponse, requireAdmin } from "../lib/authz.js";
import { clientIp } from "../lib/audit.js";
import { lessonProgress } from "../db/schema.js";
import {
  executeLessonProgressWrites,
  assertProgressSyncSize,
  isProblemStepLesson,
  isProblemTaskOverviewLesson,
  loadCompletedProblemSteps,
  loadPassedOverviewLessons,
  loadServerDecidedLessonIds,
} from "../lib/lesson-progress-write.js";
import {
  autoCompleteStagesIfMet,
  reclaimAutoCertificatesIfUnmet,
  stageIdsOfLessons,
} from "../lib/stage-auto-complete.js";
import type { Env } from "../env.js";

import { reviewedProgressRows, storedCompletedLessonIds } from "../lib/reviewed-progress.js";

export const lessonProgressRoute = new Hono<{ Bindings: Env }>();

const SELECT = {
  user_id: lessonProgress.userId,
  lesson_id: lessonProgress.lessonId,
  completed: lessonProgress.completed,
  last_page: lessonProgress.lastPage,
  viewed_pages: lessonProgress.viewedPages,
  watched_sec: lessonProgress.watchedSec,
  updated_at: lessonProgress.updatedAt,
} as const;

/** 受講者本人の全進捗。 */
lessonProgressRoute.get("/api/lesson-progress", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const [stored, completedSteps, passedOverviews, touchedDecided] = await Promise.all([
      db
        .select({
          ...SELECT,
          problemStep: isProblemStepLesson(sql`lesson_progress.lesson_id`),
          problemOverview: isProblemTaskOverviewLesson(sql`lesson_progress.lesson_id`),
        })
        .from(lessonProgress)
        .where(eq(lessonProgress.userId, caller.id)),
      loadCompletedProblemSteps(db, [caller.id]),
      loadPassedOverviewLessons(db, [caller.id]),
      loadServerDecidedLessonIds(db, caller.id),
    ]);
    // 完了をサーバーが決めるレッスン。Web はこの ID の完了を手元の値と合わせず、
    // 応答の行 (無ければ未完了) で置き換える (#288)。
    const serverDecided = new Set(touchedDecided);
    const derivedByLesson = new Map(
      [...passedOverviews, ...completedSteps].map((row) => [row.lessonId, row]),
    );
    const rows = stored.map(({ problemStep, problemOverview, ...row }) => {
      if (problemStep || problemOverview) {
        row.completed = derivedByLesson.delete(row.lesson_id);
        serverDecided.add(row.lesson_id);
      }
      return row;
    });
    for (const row of derivedByLesson.values()) {
      serverDecided.add(row.lessonId);
      rows.push({
        user_id: row.userId,
        lesson_id: row.lessonId,
        completed: true,
        last_page: null,
        viewed_pages: [],
        watched_sec: null,
        updated_at: new Date(row.updatedAt),
      });
    }
    return c.json({ rows, server_decided_lesson_ids: [...serverDecided].sort() });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 管理者: 進捗 (可視化のデータ経路)。 */
lessonProgressRoute.get("/api/lesson-progress/tenant", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    const rows = await db.select(SELECT).from(lessonProgress);
    return c.json({ rows });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 受講者本人の進捗を一括 upsert (端末間 LWW)。 */
lessonProgressRoute.post("/api/lesson-progress", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const body = (await c.req.json()) as { rows?: ProgressSyncInput[] };
    const inputs = Array.isArray(body.rows) ? body.rows : [];
    if (inputs.length === 0) return c.json({ ok: true, written: 0 });
    assertProgressSyncSize(inputs.length);

    // 不正行の除去と同一 lesson_id の集約 (SQLite の upsert は 1 文で同じ行を 2 度
    // 更新できないため、 重複を残すとリクエストごと失敗する)。
    const { rows, reviewedLessonIds } = await reviewedProgressRows(
      db,
      caller.id,
      normalizeProgressRows(inputs),
    );
    if (rows.length === 0) return c.json({ ok: true, written: 0 });
    assertProgressSyncSize(rows.length);

    // 合格や提出が無いので未完了に揃えたレッスンのうち、いま完了で保存されて
    // いるもの (= レビュー必須になる前に自己申告で完了した行)。 この同期で完了が外れうる。
    const completedBefore = await storedCompletedLessonIds(
      db,
      caller.id,
      rows.filter((r) => reviewedLessonIds.has(r.lessonId) && !r.completed).map((r) => r.lessonId),
    );

    await executeLessonProgressWrites(db, caller.id, rows);

    // 実際に完了が外れた (LWW で勝った) レッスンのステージは、 添削の verdict 訂正と
    // 同じく修了条件を再判定し、 満たさなくなった自動発行の修了証と completed の
    // 受講登録を巻き戻す。 staff 発行・revoke 済み・条件を満たしたままのものは触らない。
    // 外れるのはレッスンごとに一度きり (以後は未完了で保存済み) で、 巻き戻しには
    // 発行のような読み出し時の再判定も無いため、 ここで取りこぼさない。 best-effort。
    if (completedBefore.length > 0) {
      try {
        const stillCompleted = new Set(
          await storedCompletedLessonIds(db, caller.id, completedBefore),
        );
        const cleared = completedBefore.filter((id) => !stillCompleted.has(id));
        if (cleared.length > 0) {
          await reclaimAutoCertificatesIfUnmet(db, {
            actor: caller,
            userId: caller.id,
            stageIds: await stageIdsOfLessons(db, cleared),
            ip: clientIp(c),
          });
        }
      } catch (e) {
        console.error("[lesson-progress] 完了が取り消された教材の巻き戻しに失敗 (同期は継続)", e);
      }
    }

    // 完了レッスンを含む同期は修了条件の自動判定を掛ける (満たしていれば修了証を
    // 自動発行してクリアになる)。cleared_stages を画面が読んでクリアダイアログを出す。
    const completedLessonIds = rows.filter((r) => r.completed).map((r) => r.lessonId);
    const clearedStages =
      completedLessonIds.length > 0
        ? await autoCompleteStagesIfMet(db, {
            actor: caller,
            userId: caller.id,
            stageIds: await stageIdsOfLessons(db, completedLessonIds),
            ip: clientIp(c),
          })
        : [];

    return c.json({ ok: true, written: rows.length, cleared_stages: clearedStages });
  } catch (err) {
    return errorResponse(c, err);
  }
});
