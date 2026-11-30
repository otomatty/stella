/**
 * 通知・お知らせ API (旧 announcements / notifications + RLS + トリガーの置き換え / Issue #25)。
 *
 * 旧トリガー / RLS のアプリ層での再現:
 *   - お知らせ作成: author を caller から確定し、 対象受講者へ通知を fan-out する
 *     (stage 指定 → 受講登録者、 未指定 → 全 student、 発信者自身は除外)。
 *   - お知らせ read: stage 全体は全員、 stage 指定は staff か当該ステージ受講者のみ。
 *   - 通知は本人のみ read / 既読化。 生成はサーバ内ロジックからのみ (捏造防止)。
 */

import { Hono } from "hono";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { and, desc, eq, isNull, or, sql } from "drizzle-orm";

import { announcements, enrollments, notifications, profiles } from "../db/schema.js";
import {
  errorResponse,
  getCaller,
  requireAdmin,
  ApiError,
  isStaffRole,
  requireReturning,
} from "../lib/authz.js";
import { inIds } from "../lib/sql-in.js";
import type { Caller } from "../lib/authz.js";
import type { Db } from "../db/client.js";
import type { Env } from "../env.js";

export const notificationsRoute = new Hono<{ Bindings: Env }>();

const A_COLS = {
  id: announcements.id,
  stage_id: announcements.stageId,
  author_id: announcements.authorId,
  author_name: announcements.authorName,
  title: announcements.title,
  body: announcements.body,
  published_at: announcements.publishedAt,
  created_at: announcements.createdAt,
} as const;

const N_COLS = {
  id: notifications.id,
  user_id: notifications.userId,
  type: notifications.type,
  title: notifications.title,
  body: notifications.body,
  payload: notifications.payload,
  read: notifications.read,
  created_at: notifications.createdAt,
} as const;

/** caller が受講登録しているステージ ID の集合。 */
async function enrolledStageIds(db: Db, userId: string): Promise<string[]> {
  const rows = await db
    .select({ stageId: enrollments.stageId })
    .from(enrollments)
    .where(eq(enrollments.userId, userId));
  return rows.map((r) => r.stageId);
}

/** 公開順 (published_at 降順) でお知らせを取得する。 */
notificationsRoute.get("/api/announcements", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const stageId = c.req.query("stageId");
    const limit = Math.min(Number(c.req.query("limit")) || 20, 100);
    const offset = Number(c.req.query("offset") ?? 0);
    if (!Number.isInteger(limit) || limit < 1 || !Number.isSafeInteger(offset) || offset < 0) {
      throw new ApiError("limit / offset は有効な整数で指定してください", 400);
    }
    const isStaff = isStaffRole(caller.role);

    const conds = [stageId ? eq(announcements.stageId, stageId) : undefined];

    if (!isStaff) {
      // 受講者: 全体 (stage_id null) か、 登録済みステージのお知らせのみ。
      const ids = await enrolledStageIds(db, caller.id);
      const visible = ids.length
        ? or(isNull(announcements.stageId), inIds(announcements.stageId, ids))
        : isNull(announcements.stageId);
      if (visible) conds.push(visible);
    }

    const rows = await db
      .select(A_COLS)
      .from(announcements)
      .where(and(...conds))
      .orderBy(desc(announcements.publishedAt), desc(announcements.id))
      .limit(limit + 1)
      .offset(offset);
    return c.json({
      rows: rows.slice(0, limit),
      nextOffset: rows.length > limit ? offset + limit : null,
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** お知らせを作成し、 対象受講者へ通知を fan-out する (staff のみ)。 */
notificationsRoute.post("/api/announcements", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    const body = (await c.req.json()) as {
      stageId?: string | null;
      title: string;
      body: string;
    };
    if (!body.title || !body.body) throw new ApiError("title / body が必要です", 400);

    const id = crypto.randomUUID();
    const insert = db
      .insert(announcements)
      .values({
        id,
        stageId: body.stageId ?? null,
        authorId: caller.id,
        authorName: caller.name,
        title: body.title,
        body: body.body,
      })
      .returning(A_COLS);
    const [inserted] = await db.batch([insert, fanoutAnnouncement(db, caller, id)]);
    const row = requireReturning(inserted, "announcement insert");
    return c.json({ row });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** お知らせを対象受講者 (発信者除く) へ通知として fan-out する。 */
function fanoutAnnouncement(db: Db, caller: Caller, announcementId: string) {
  // 宛先を一意にしてから、Drizzle の既定値と同じ形式の UUID v4 を宛先ごとに作る。
  return db.insert(notifications).select(sql`
    select lower(hex(randomblob(4)) || '-' || hex(randomblob(2)) || '-4' ||
        substr(hex(randomblob(2)), 2) || '-' || substr('89ab', 1 + (random() & 3), 1) ||
        substr(hex(randomblob(2)), 2) || '-' || hex(randomblob(6))),
      recipients.user_id, ${LEGACY_TENANT_ID}, 'announcement', recipients.title, recipients.body,
      json_object('announcement_id', recipients.announcement_id, 'stage_id', recipients.stage_id),
      0, recipients.created_at
    from (
      select distinct ${profiles.id} as user_id, ${announcements.id} as announcement_id,
        ${announcements.title}, ${announcements.body}, ${announcements.stageId},
        ${announcements.createdAt}
      from ${profiles}
      inner join ${announcements} on ${announcements.id} = ${announcementId}
      where ${profiles.role} = 'student' and ${profiles.id} <> ${caller.id}
        and (${announcements.stageId} is null or ${announcements.stageId} = '' or exists (
          select 1 from ${enrollments}
          where ${enrollments.userId} = ${profiles.id}
            and ${enrollments.stageId} = ${announcements.stageId}
        ))
    ) as recipients
  `);
}

/** 自分宛の通知を新着順で取得する。 */
notificationsRoute.get("/api/notifications", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const unreadOnly = c.req.query("unreadOnly") === "true";
    const limit = Math.min(Number(c.req.query("limit")) || 30, 200);

    const conds = [eq(notifications.userId, caller.id)];
    if (unreadOnly) conds.push(eq(notifications.read, false));

    const rows = await db
      .select(N_COLS)
      .from(notifications)
      .where(and(...conds))
      .orderBy(desc(notifications.createdAt))
      .limit(limit);
    return c.json({ rows });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 通知を既読にする (本人のみ)。 */
notificationsRoute.patch("/api/notifications/:id/read", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const id = c.req.param("id");
    const updated = await db
      .update(notifications)
      .set({ read: true })
      .where(and(eq(notifications.id, id), eq(notifications.userId, caller.id)))
      .returning({ id: notifications.id });
    if (!updated[0]) {
      throw new ApiError("対象の通知が見つからないか、 更新権限がありません", 404);
    }
    return c.json({ ok: true });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 自分宛の未読通知をすべて既読にする。 */
notificationsRoute.post("/api/notifications/read-all", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    await db
      .update(notifications)
      .set({ read: true })
      .where(and(eq(notifications.userId, caller.id), eq(notifications.read, false)));
    return c.json({ ok: true });
  } catch (err) {
    return errorResponse(c, err);
  }
});
