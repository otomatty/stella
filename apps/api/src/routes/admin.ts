/**
 * 管理 API (ユーザー管理)。
 *
 * 呼び出し元は admin であることを必須とする。
 *
 *   GET  /api/admin/users          一覧
 *   GET  /api/admin/users/overview  学習状況の一覧
 *   GET  /api/admin/users/:userId   ユーザー詳細
 *   GET  /api/admin/users/:userId/activity-hours  学習の曜日・時間帯集計
 *   POST /api/admin/users/invite   招待 (Google ログイン)
 *   POST /api/admin/users/role     ロール変更
 *   POST /api/admin/users/disable  無効化 / 復帰 (getCaller の disabled ゲートで即時有効)
 *   POST /api/admin/users/delete   受講者の削除 (提出・認証まで)
 *
 * 無効化は profiles.disabled を立てるだけで、 API 経由の全アクセスが getCaller の
 * disabled チェックで遮断される。
 *
 * 受講者の削除は、外部キーの無い提出・接続・問い合わせと、受講者の id を含む通知、
 * プロフィール、auth_users を 1 つの batch で消す。
 */

import { isAssignableProfileRole, validateInviteUsersRequest } from "@stella/shared/admin/types";
import type { AssignableProfileRole, InviteResult } from "@stella/shared/admin/types";
import { COMMENT_NOTIFICATION_TYPES } from "@stella/shared/lessons/comments";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { and, count, eq, exists, inArray, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/sqlite-core";
import { Hono, type Context } from "hono";

import type { Db } from "../db/client.js";
import {
  auditLogs,
  authUsers,
  authVscodeLinks,
  lessonComments,
  notifications,
  profiles,
  submissions,
  supportInquiries,
  taskProblemStyleAttempts,
} from "../db/schema.js";
import type { Env } from "../env.js";
import {
  loadAdminUserDetail,
  loadAdminUserOverview,
  loadAdminUserProfiles,
} from "../lib/admin-users.js";
import { inIds, inSubquery } from "../lib/sql-in.js";
import { auditLogInsert, clientIp, recordAudit } from "../lib/audit.js";
import { googleAvatarUrl, inviteUser } from "../lib/auth-users.js";
import {
  ApiError,
  errorResponse,
  getCaller,
  requireAdmin,
  STAFF_ROLES,
  type Caller,
} from "../lib/authz.js";
import { hasReflectionText } from "../lib/group-reflections.js";
import { loadStudyActivityHours } from "../lib/study-activity.js";

export const adminRoute = new Hono<{ Bindings: Env }>();
const ADMIN_ACCESS_CHANGED =
  "権限が変わったため、操作できませんでした。画面を読み込み直してください";

/** ユーザー管理用: admin + caller 解決。 */
async function requireAdminCtx(c: Context<{ Bindings: Env }>): Promise<{ caller: Caller; db: Db }> {
  const { caller, db } = await getCaller(c);
  requireAdmin(caller);
  return { caller, db };
}

/** 操作対象が存在することを保証する (自己昇格を防ぐ材料)。無ければ 404。 */
async function requireTarget(db: Db, targetId: string): Promise<{ id: string; role: string }> {
  const rows = await db
    .select({ id: profiles.id, role: profiles.role })
    .from(profiles)
    .where(eq(profiles.id, targetId))
    .limit(1);
  if (!rows[0]) throw new ApiError("対象ユーザーが見つかりません", 404);
  return rows[0];
}

/** 同時に互いを降格・無効化しても、先に権限を失った管理者の更新は通さない。 */
export async function updateProfileAsAdmin(
  db: Db,
  callerId: string,
  targetId: string,
  changes: { role: AssignableProfileRole } | { disabled: boolean } | { booksEnabled: boolean },
): Promise<boolean> {
  const callerProfile = alias(profiles, "caller_profile");
  const [updated] = await db
    .update(profiles)
    .set(changes)
    .where(
      and(
        eq(profiles.id, targetId),
        exists(
          db
            .select({ one: sql`1` })
            .from(callerProfile)
            .where(
              and(
                eq(callerProfile.id, callerId),
                inArray(callerProfile.role, [...STAFF_ROLES]),
                eq(callerProfile.disabled, false),
              ),
            ),
        ),
      ),
    )
    .returning({ id: profiles.id });
  return updated !== undefined;
}

// ---------------------------------------------------------------
// ユーザー一覧
// ---------------------------------------------------------------
adminRoute.get("/api/admin/users", async (c) => {
  try {
    const { db } = await requireAdminCtx(c);
    const rows = await loadAdminUserProfiles(db, c.req.query("groupId"));
    return c.json({
      rows: rows.map((r) => ({
        id: r.id,
        role: r.role,
        display_name: r.displayName,
        initials: r.initials,
        avatar_url: googleAvatarUrl(r.avatarUrl),
        email: r.email,
        disabled: r.disabled,
        created_at: r.createdAt,
      })),
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});

adminRoute.get("/api/admin/users/overview", async (c) => {
  try {
    const { db } = await requireAdminCtx(c);
    const users = await loadAdminUserProfiles(db, c.req.query("groupId"));
    return c.json(await loadAdminUserOverview(db, users));
  } catch (err) {
    return errorResponse(c, err);
  }
});

adminRoute.get("/api/admin/users/:userId", async (c) => {
  try {
    const { db } = await requireAdminCtx(c);
    const [user] = await db
      .select()
      .from(profiles)
      .where(eq(profiles.id, c.req.param("userId")))
      .limit(1);
    if (!user) throw new ApiError("対象ユーザーが見つかりません", 404);
    return c.json(await loadAdminUserDetail(db, user));
  } catch (err) {
    return errorResponse(c, err);
  }
});

adminRoute.get("/api/admin/users/:userId/activity-hours", async (c) => {
  try {
    const { db } = await requireAdminCtx(c);
    const weeks = c.req.query("weeks") ?? "12";
    if (weeks !== "4" && weeks !== "12" && weeks !== "26") {
      return c.json({ error: "weeks は 4、12、26 のいずれかを指定してください" }, 400);
    }
    const userId = c.req.param("userId");
    await requireTarget(db, userId);
    return c.json(await loadStudyActivityHours(db, userId, Number(weeks)));
  } catch (err) {
    return errorResponse(c, err);
  }
});

// ---------------------------------------------------------------
// 招待 (Google ログイン)
// ---------------------------------------------------------------

adminRoute.post("/api/admin/users/invite", async (c) => {
  try {
    const { caller, db } = await requireAdminCtx(c);
    const raw = await c.req.json().catch(() => null);
    const validated = validateInviteUsersRequest(raw);
    if (!validated.ok) return c.json({ error: validated.message }, validated.status);

    const ip = clientIp(c);

    // 既に登録済みのメールは招待しない。
    const emails = validated.invites.map((i) => i.email);
    if (emails.length === 0) return c.json({ results: [] });
    const existingRows = await db
      .select({ email: profiles.email })
      .from(profiles)
      .where(inIds(profiles.email, emails));
    const existingEmails = new Set(existingRows.map((r) => r.email));

    const results: InviteResult[] = [];
    for (const inv of validated.invites) {
      try {
        if (existingEmails.has(inv.email)) {
          results.push({
            email: inv.email,
            ok: false,
            error: "このメールアドレスは既に登録されています",
          });
          continue;
        }
        const userId = await inviteUser(db, inv);
        existingEmails.add(inv.email);

        await recordAudit(db, caller, {
          action: "user_invite",
          targetType: "user",
          targetId: userId,
          ip,
          metadata: {
            email: inv.email,
            role: inv.role,
          },
        });
        results.push({ email: inv.email, ok: true, userId });
      } catch (rowErr) {
        const msg = rowErr instanceof ApiError ? rowErr.message : "招待に失敗しました";
        results.push({ email: inv.email, ok: false, error: msg });
      }
    }
    return c.json({ results });
  } catch (err) {
    return errorResponse(c, err);
  }
});

// ---------------------------------------------------------------
// ロール変更
// ---------------------------------------------------------------
adminRoute.post("/api/admin/users/role", async (c) => {
  try {
    const { caller, db } = await requireAdminCtx(c);
    const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
    const userId = typeof body.userId === "string" ? body.userId : "";
    if (!userId) return c.json({ error: "userId は必須です" }, 400);
    if (!isAssignableProfileRole(body.role)) return c.json({ error: "role が不正です" }, 400);
    if (userId === caller.id) {
      return c.json({ error: "自分自身のロールは変更できません" }, 400);
    }
    await requireTarget(db, userId);
    if (!(await updateProfileAsAdmin(db, caller.id, userId, { role: body.role }))) {
      return c.json({ error: ADMIN_ACCESS_CHANGED }, 409);
    }
    await recordAudit(db, caller, {
      action: "user_role_change",
      targetType: "user",
      targetId: userId,
      ip: clientIp(c),
      metadata: { new_role: body.role },
    });
    return c.json({ ok: true });
  } catch (err) {
    return errorResponse(c, err);
  }
});

adminRoute.post("/api/admin/users/books", async (c) => {
  try {
    const { caller, db } = await requireAdminCtx(c);
    const body = await c.req
      .json<{ userId?: unknown; enabled?: unknown } | null>()
      .catch(() => null);
    const userId = typeof body?.userId === "string" ? body.userId : "";
    if (!userId) return c.json({ error: "userId は必須です" }, 400);
    if (typeof body?.enabled !== "boolean") {
      return c.json({ error: "enabled は真偽値である必要があります" }, 400);
    }
    const { enabled } = body;
    await requireTarget(db, userId);
    if (!(await updateProfileAsAdmin(db, caller.id, userId, { booksEnabled: enabled }))) {
      return c.json({ error: ADMIN_ACCESS_CHANGED }, 409);
    }
    await recordAudit(db, caller, {
      action: "user_books_toggle",
      targetType: "user",
      targetId: userId,
      ip: clientIp(c),
      metadata: { enabled },
    });
    return c.json({ ok: true });
  } catch (err) {
    return errorResponse(c, err);
  }
});

// ---------------------------------------------------------------
// 無効化 / 復帰
// ---------------------------------------------------------------
adminRoute.post("/api/admin/users/disable", async (c) => {
  try {
    const { caller, db } = await requireAdminCtx(c);
    const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
    const userId = typeof body.userId === "string" ? body.userId : "";
    if (!userId) return c.json({ error: "userId は必須です" }, 400);
    if (typeof body.disabled !== "boolean") {
      return c.json({ error: "disabled は真偽値である必要があります" }, 400);
    }
    if (userId === caller.id) return c.json({ error: "自分自身は無効化できません" }, 400);
    await requireTarget(db, userId);

    if (!(await updateProfileAsAdmin(db, caller.id, userId, { disabled: body.disabled }))) {
      return c.json({ error: ADMIN_ACCESS_CHANGED }, 409);
    }
    await recordAudit(db, caller, {
      action: body.disabled ? "user_disable" : "user_enable",
      targetType: "user",
      targetId: userId,
      ip: clientIp(c),
      metadata: { disabled: body.disabled },
    });
    return c.json({ ok: true });
  } catch (err) {
    return errorResponse(c, err);
  }
});

// ---------------------------------------------------------------
// 受講者の削除
// ---------------------------------------------------------------

/** 確認用メールを、一覧 API と同じ profiles.email と比べる形にそろえる。 */
function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

adminRoute.post("/api/admin/users/delete", async (c) => {
  try {
    const { caller, db } = await requireAdminCtx(c);
    const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
    const userId = typeof body.userId === "string" ? body.userId : "";
    if (!userId) return c.json({ error: "userId は必須です" }, 400);
    if (userId === caller.id) return c.json({ error: "自分自身は削除できません" }, 400);
    const target = await requireTarget(db, userId);
    if (target.role !== "student") {
      return c.json({ error: "削除できるのは受講者だけです" }, 400);
    }
    const emailRow = (
      await db
        .select({ email: profiles.email })
        .from(profiles)
        .where(eq(profiles.id, userId))
        .limit(1)
    )[0];
    // 一覧 (GET /api/admin/users) が出すのは profiles.email。
    // 空の確認と NULL・空のメールが両方とも空文字になり、一致してしまうのを止める。
    const targetEmail = normalizeEmail(emailRow?.email);
    if (targetEmail === "") {
      return c.json({ error: "メールアドレスの無い受講者は削除できません" }, 400);
    }
    if (normalizeEmail(body.confirmEmail) !== targetEmail) {
      return c.json({ error: "確認のメールアドレスが一致しません" }, 400);
    }

    // 書き方のレビューの目印の行 (submissions.id = task_problem_style_attempts.id、studentId なし)。
    // プロフィール削除で attempts が CASCADE する前に消さないと、ai_reviews の抜粋が残る。
    const styleAnchorIds = db
      .select({ id: taskProblemStyleAttempts.id })
      .from(taskProblemStyleAttempts)
      .where(eq(taskProblemStyleAttempts.userId, userId));
    const submissionCount = (
      await db.select({ value: count() }).from(submissions).where(eq(submissions.studentId, userId))
    )[0];
    const anchorCount = (
      await db
        .select({ value: count() })
        .from(submissions)
        .where(inSubquery(submissions.id, styleAnchorIds))
    )[0];
    const deleted = {
      submissions: Number(submissionCount?.value ?? 0) + Number(anchorCount?.value ?? 0),
    };
    const authoredComments = db
      .select({ id: lessonComments.id })
      .from(lessonComments)
      .where(eq(lessonComments.userId, userId));
    // audit_logs.metadata は NOT NULL (既定 '{}') なので、空オブジェクトにしてメールなどを外す。
    await db.batch([
      db.delete(submissions).where(eq(submissions.studentId, userId)),
      db.delete(submissions).where(inSubquery(submissions.id, styleAnchorIds)),
      db.delete(authVscodeLinks).where(eq(authVscodeLinks.userId, userId)),
      db.delete(supportInquiries).where(eq(supportInquiries.userId, userId)),
      db.delete(notifications).where(sql`instr(payload, ${userId}) > 0`),
      db.delete(notifications).where(
        and(
          inArray(notifications.type, [...COMMENT_NOTIFICATION_TYPES]),
          sql`case when json_valid(${notifications.payload}) then
            json_extract(${notifications.payload}, '$.thread_id') in ${authoredComments}
            or json_extract(${notifications.payload}, '$.comment_id') in ${authoredComments}
          end`,
        ),
      ),
      db
        .update(auditLogs)
        .set({ metadata: {} })
        .where(and(eq(auditLogs.targetType, "user"), eq(auditLogs.targetId, userId))),
      db
        .update(auditLogs)
        .set({ actorName: "削除したユーザー", metadata: {} })
        .where(eq(auditLogs.actorId, userId)),
      db.delete(profiles).where(eq(profiles.id, userId)),
      db.delete(authUsers).where(eq(authUsers.id, userId)),
      // 個人情報を外す UPDATE より後。この行の actor は削除する受講者ではなく管理者。
      auditLogInsert(db, caller, {
        action: "user_delete",
        targetType: "user",
        targetId: userId,
        ip: clientIp(c),
        metadata: deleted,
      }),
    ]);
    return c.json({ ok: true, deleted });
  } catch (err) {
    return errorResponse(c, err);
  }
});

adminRoute.patch("/api/admin/submissions/:id/reflection", async (c) => {
  try {
    const { caller, db } = await requireAdminCtx(c);
    const id = c.req.param("id");
    const body = await c.req.json<{ hidden?: unknown }>().catch(() => null);
    const hidden = body?.hidden;
    if (typeof hidden !== "boolean") throw new ApiError("hidden は真偽値で指定してください", 400);

    const eligible = and(
      eq(submissions.id, id),
      eq(submissions.shareReflection, true),
      hasReflectionText(sql`${submissions.explanation}`),
    );
    const now = new Date();
    const action = hidden ? "reflection_hide" : "reflection_unhide";
    const [[updated]] = await db.batch([
      db
        .update(submissions)
        .set({
          reflectionHiddenAt: hidden ? now : null,
          reflectionHiddenBy: hidden ? caller.id : null,
        })
        .where(eligible)
        .returning({ id: submissions.id }),
      db.insert(auditLogs).select(sql`
        select ${crypto.randomUUID()}, ${LEGACY_TENANT_ID}, ${caller.id}, ${caller.name},
          ${caller.role}, ${action}, 'submission', ${submissions.id}, ${clientIp(c)}, '{}', ${now.getTime()}
        from ${submissions} where ${eligible}
      `),
    ]);
    if (!updated) throw new ApiError("Not found", 404);
    return c.json({ ok: true });
  } catch (err) {
    return errorResponse(c, err);
  }
});
