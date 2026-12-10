import type { AuditAction } from "@stella/shared/admin/audit-actions";
import { and, eq, sql, type SQL } from "drizzle-orm";
import { Hono, type Context } from "hono";
import type { Db } from "../db/client.js";
import {
  groupMembers,
  groups,
  groupStages,
  integrationClients,
  profiles,
  stages,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { clientIp, recordAudit } from "../lib/audit.js";
import { googleAvatarUrl } from "../lib/auth-users.js";
import { ApiError, errorResponse, getCaller, requireAdmin, type Caller } from "../lib/authz.js";
import { loadGroupReflections } from "../lib/group-reflections.js";
import { readAdminWeeklyGoal, setGroupWeeklyGoal } from "../lib/group-weekly-goals.js";
import {
  createOrRenameGroup,
  deleteAdminGroup,
  joinGroupAsAdmin,
  leaveGroupAsAdmin,
  patchAdminGroupMembers,
  replaceGroupStages,
  setGroupMemberHidden,
  setGroupPeerName,
} from "../lib/groups.js";
import { readGroupProgress } from "../lib/integration-read.js";
import { groupMemberRole } from "../lib/learner-scope.js";

type AdminGroupsEnv = { Bindings: Env; Variables: { caller: Caller; db: Db } };
export const adminGroupsRoute = new Hono<AdminGroupsEnv>();

const ROOT = "/api/admin/groups";

adminGroupsRoute.onError((err, c) => errorResponse(c, err));
adminGroupsRoute.use(`${ROOT}/*`, async (c, next) => {
  c.header("Cache-Control", "no-store");
  const { caller, db } = await getCaller(c);
  requireAdmin(caller);
  c.set("caller", caller);
  c.set("db", db);
  await next();
});

function groupSummaries(db: Db, filter?: SQL) {
  return db
    .select({
      id: groups.id,
      name: groups.name,
      kind: sql<
        "admin" | "integration"
      >`case when ${groups.clientId} is null then 'admin' else 'integration' end`,
      clientName: integrationClients.name,
      key: groups.externalKey,
      memberCount: sql<number>`(select count(*) from ${groupMembers}
        where ${groupMembers.groupId} = ${groups.id} and ${groupMemberRole(groupMembers.profileId)})`,
      stageCount: sql<number>`(select count(*) from ${groupStages} where ${groupStages.groupId} = ${groups.id})`,
      shareProgress: groups.shareProgress,
      shareActivity: groups.shareActivity,
      allowArticles: groups.allowArticles,
      updatedAt: groups.updatedAt,
    })
    .from(groups)
    .leftJoin(integrationClients, eq(integrationClients.id, groups.clientId))
    .where(filter)
    .orderBy(groups.name, groups.id);
}

async function requireGroup(db: Db, id: string) {
  const [group] = await db
    .select({ id: groups.id, clientId: groups.clientId })
    .from(groups)
    .where(eq(groups.id, id));
  if (!group) throw new ApiError("Not found", 404);
  return group;
}

function requireAdminOwnedGroup(group: { clientId: string | null }) {
  if (group.clientId !== null) throw new ApiError("連携のグループは連携 API で編集します", 403);
}

async function readBody(c: Context<AdminGroupsEnv>) {
  const body = await c.req.json<Record<string, unknown>>().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw new ApiError("変更内容はオブジェクトで指定してください", 400);
  return body;
}

function readOptionalBoolean(value: unknown, label: string): boolean | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== "boolean") throw new ApiError(`${label} は真偽値で指定してください`, 400);
  return value;
}

function readName(value: unknown, limit: number, label: string) {
  const name = typeof value === "string" ? value.trim() : "";
  if (!name || [...name].length > limit || name.includes("\0"))
    throw new ApiError(`${label}は1〜${limit}文字で指定してください`, 400);
  return name;
}

function readProfileIds(value: unknown): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || !value.every((id) => typeof id === "string"))
    throw new ApiError("プロフィール ID は文字列の配列で指定してください", 400);
  return value;
}

function auditGroup(
  c: Context<AdminGroupsEnv>,
  action: AuditAction,
  id: string,
  metadata?: Record<string, unknown>,
) {
  return recordAudit(c.get("db"), c.get("caller"), {
    action,
    targetType: "group",
    targetId: id,
    ip: clientIp(c),
    metadata,
  });
}

adminGroupsRoute.get(ROOT, async (c) => {
  const clientId = c.req.query("clientId");
  return c.json({
    groups: await groupSummaries(
      c.get("db"),
      clientId === undefined ? undefined : eq(groups.clientId, clientId),
    ),
  });
});

adminGroupsRoute.post(ROOT, async (c) => {
  const db = c.get("db");
  const body = await readBody(c);
  const saved = await createOrRenameGroup(db, {
    name: readName(body.name, 200, "グループ名"),
    createdBy: c.get("caller").id,
  });
  await auditGroup(c, "group_create", saved.id);
  return c.json(
    {
      group: {
        id: saved.id,
        name: saved.name,
        kind: "admin" as const,
        clientName: null,
        key: null,
        memberCount: 0,
        stageCount: 0,
        shareProgress: saved.shareProgress,
        shareActivity: saved.shareActivity,
        allowArticles: saved.allowArticles,
        updatedAt: saved.updatedAt,
      },
    },
    201,
  );
});

adminGroupsRoute.get(`${ROOT}/:id`, async (c) => {
  const db = c.get("db");
  const id = c.req.param("id");
  const [group] = await groupSummaries(db, eq(groups.id, id));
  if (!group) throw new ApiError("Not found", 404);
  const [members, settings] = await Promise.all([
    db
      .select({
        id: profiles.id,
        displayName: profiles.displayName,
        avatarUrl: profiles.avatarUrl,
        email: profiles.email,
        peerName: groupMembers.peerName,
        hidden: groupMembers.hidden,
        role: profiles.role,
        externalId: groupMembers.externalId,
        joinedAt: groupMembers.joinedAt,
      })
      .from(groupMembers)
      .innerJoin(profiles, eq(profiles.id, groupMembers.profileId))
      .where(and(eq(groupMembers.groupId, id), groupMemberRole(profiles.id)))
      .orderBy(profiles.displayName, profiles.id),
    db
      .select({
        id: stages.id,
        slug: stages.slug,
        title: stages.title,
        dueAt: groupStages.dueAt,
        message: groupStages.message,
      })
      .from(groupStages)
      .innerJoin(stages, eq(stages.id, groupStages.stageId))
      .where(eq(groupStages.groupId, id))
      .orderBy(stages.title, stages.id),
  ]);
  return c.json({
    group,
    // 呼び出した管理者自身がメンバーか (画面の「参加する」「抜ける」の切り替え)。
    selfMember: members.some((member) => member.id === c.get("caller").id),
    members: members.map((member) => ({ ...member, avatarUrl: googleAvatarUrl(member.avatarUrl) })),
    stages: settings,
  });
});

adminGroupsRoute.patch(`${ROOT}/:id`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  const { name, shareProgress, shareActivity, allowArticles } = await readBody(c);
  // 名前の変更だけ、管理者作成のグループに限る。公開設定は連携のグループでも変える。
  if (name !== undefined) requireAdminOwnedGroup(group);
  const progress = readOptionalBoolean(shareProgress, "shareProgress");
  const activity = readOptionalBoolean(shareActivity, "shareActivity");
  const articles = readOptionalBoolean(allowArticles, "allowArticles");
  if (name !== undefined) {
    await createOrRenameGroup(db, {
      id: group.id,
      name: readName(name, 200, "グループ名"),
      shareProgress: progress,
      shareActivity: activity,
      allowArticles: articles,
    });
  } else if (progress !== undefined) {
    await createOrRenameGroup(db, {
      id: group.id,
      shareProgress: progress,
      shareActivity: activity,
      allowArticles: articles,
    });
  } else if (activity !== undefined) {
    await createOrRenameGroup(db, {
      id: group.id,
      shareActivity: activity,
      allowArticles: articles,
    });
  } else if (articles !== undefined) {
    await createOrRenameGroup(db, { id: group.id, allowArticles: articles });
  } else {
    throw new ApiError("変更内容を指定してください", 400);
  }
  await auditGroup(c, "group_update", group.id, {
    renamed: name !== undefined,
    shareProgress: progress,
    shareActivity: activity,
    allowArticles: articles,
  });
  return c.json({ ok: true });
});

adminGroupsRoute.delete(`${ROOT}/:id`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  requireAdminOwnedGroup(group);
  await deleteAdminGroup(db, group.id);
  await auditGroup(c, "group_delete", group.id);
  return c.json({ ok: true });
});

adminGroupsRoute.patch(`${ROOT}/:id/members`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  requireAdminOwnedGroup(group);
  const body = await readBody(c);
  const add = readProfileIds(body.add);
  const remove = readProfileIds(body.remove);
  if (add.length + remove.length > 100) throw new ApiError("追加と削除は合計100件までです", 400);
  const addedIds = new Set(add);
  const { invalidIds, added, removed } = await patchAdminGroupMembers(
    db,
    group.id,
    [...addedIds],
    remove.filter((id) => !addedIds.has(id)),
  );
  if (invalidIds.length)
    return c.json({ error: "追加できない受講者が含まれています", invalidIds }, 400);
  if (added || removed) await auditGroup(c, "group_members_update", group.id, { added, removed });
  return c.json({ ok: true });
});

adminGroupsRoute.patch(`${ROOT}/:id/members/:profileId`, async (c) => {
  const db = c.get("db");
  const id = c.req.param("id");
  const profileId = c.req.param("profileId");
  const { peerName: name, hidden } = await readBody(c);
  if (hidden !== undefined && typeof hidden !== "boolean")
    throw new ApiError("hidden は真偽値で指定してください", 400);
  const peerName = name === undefined || name === null ? name : readName(name, 50, "呼び名");
  if (hidden !== undefined) {
    const changed = await setGroupMemberHidden(db, id, profileId, hidden, peerName);
    if (changed) await auditGroup(c, "group_member_hidden_update", id, { profileId, hidden });
  } else if (peerName !== undefined) {
    await setGroupPeerName(db, id, profileId, peerName);
  } else {
    throw new ApiError("変更内容を指定してください", 400);
  }
  if (peerName !== undefined)
    await auditGroup(c, "group_peer_name_update", id, { profileId, cleared: peerName === null });
  return c.json({ ok: true });
});

// 管理者は自分自身だけを、管理者作成・連携のどちらのグループにも参加・離脱できる。
adminGroupsRoute.post(`${ROOT}/:id/self-membership`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  const joined = await joinGroupAsAdmin(db, group.id, c.get("caller").id);
  if (joined) await auditGroup(c, "group_self_join", group.id);
  return c.json({ ok: true });
});

adminGroupsRoute.delete(`${ROOT}/:id/self-membership`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  const left = await leaveGroupAsAdmin(db, group.id, c.get("caller").id);
  if (left) await auditGroup(c, "group_self_leave", group.id);
  return c.json({ ok: true });
});

adminGroupsRoute.put(`${ROOT}/:id/stages`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  requireAdminOwnedGroup(group);
  const body = await readBody(c);
  if (!Array.isArray(body.stages)) throw new ApiError("stages must be an array", 400);
  const result = await replaceGroupStages(db, group, body.stages);
  if (!result.ok) return c.json({ error: "Invalid stages", errors: result.errors }, 400);
  await auditGroup(c, "group_stages_replace", group.id, { count: result.stages.length });
  return c.json({ stages: result.stages });
});

adminGroupsRoute.get(`${ROOT}/:id/progress`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  return c.json(
    await readGroupProgress(db, group.id, {
      stage: c.req.query("stage"),
      includeAvatars: true,
      cursor: c.req.query("cursor"),
    }),
  );
});

adminGroupsRoute.get(`${ROOT}/:id/weekly-goal`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  return c.json(await readAdminWeeklyGoal(db, group.id));
});

adminGroupsRoute.put(`${ROOT}/:id/weekly-goal`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  const { target } = await readBody(c);
  if (
    target !== null &&
    (typeof target !== "number" || !Number.isInteger(target) || target < 1 || target > 1000)
  ) {
    throw new ApiError("目標は1〜1000の整数または null で指定してください", 400);
  }
  const now = new Date();
  await setGroupWeeklyGoal(db, group.id, target, c.get("caller").id, now);
  await auditGroup(c, "group_weekly_goal", group.id, { target });
  return c.json(await readAdminWeeklyGoal(db, group.id, now));
});

adminGroupsRoute.get(`${ROOT}/:id/reflections`, async (c) => {
  const db = c.get("db");
  const group = await requireGroup(db, c.req.param("id"));
  return c.json(await loadGroupReflections(db, group.id, c.req.query("cursor")));
});
