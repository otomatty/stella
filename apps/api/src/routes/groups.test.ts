import { GROUP_REACTION_EMOJIS } from "@stella/shared/groups/reactions";
import type {
  AdminGroupProgress,
  AdminGroupWeeklyGoal,
  GroupPeerProgress,
  GroupReflections,
  GroupTimeline,
  GroupTimelineEvent,
  LearnerGroup,
} from "@stella/shared/groups/types";
import type { IntegrationProgress } from "@stella/shared/integrations/types";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getDb } from "../db/client.js";
import {
  enrollments,
  integrationClients,
  lessonProgress,
  lessons,
  notifications,
  sections,
  stageGrants,
  stages,
  submissions,
  taskProblemResults,
  taskProgress,
  tasks,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { runGroupWeeklyGoals } from "../lib/group-weekly-goals.js";
import { encodePosition } from "../lib/integration-read.js";
import { newIntegrationToken } from "../lib/integrations.js";
import { manualTaskPassWrites } from "../lib/task-problem-submission.js";
import { json, mountTestApp, request, type RouteApp } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { adminGroupsRoute } from "./admin-groups.js";
import { adminRoute } from "./admin.js";
import { cmsRoute } from "./cms.js";
import { enrollmentsRoute } from "./enrollments.js";
import { groupsRoute } from "./groups.js";
import { integrationsRoute } from "./integrations.js";

const ADMIN = "/api/admin/groups";
const LEARNER = "/api/groups";
const INTEGRATION = "/api/integrations/v1/groups/term";
const GOOGLE_AVATAR = "https://lh3.googleusercontent.com/avatar";
const SECRET = "groups-test-secret";

describe("グループ API (実 SQLite)", () => {
  let fixture: ReturnType<typeof sqliteD1>;
  let env: Env;
  let app: RouteApp;
  let admin: string;
  let learner: string;
  let disabled: string;
  let integration: string;

  beforeEach(async () => {
    fixture = sqliteD1();
    env = { DB: fixture.binding, AUTH_JWT_SECRET: SECRET } as Env;
    app = mountTestApp(env, groupsRoute).app;
    app.route("/", adminGroupsRoute);
    app.route("/", adminRoute);
    app.route("/", cmsRoute);
    app.route("/", enrollmentsRoute);
    app.route("/", integrationsRoute);
    const { token, ...stored } = await newIntegrationToken();
    integration = token;
    fixture.sqlite.exec(`
      insert into tenants (id, name, active_count, active, created_at, updated_at)
        values ('ses', 'fixture', 0, 1, 1, 1);
      insert into profiles (id, tenant_id, display_name, email, role, disabled, created_at) values
        ('profile-admin', 'ses', 'Admin', 'admin@example.test', 'admin', 0, 1),
        ('profile-me', 'ses', 'Zoe', 'me@example.test', 'student', 0, 1),
        ('profile-peer-a', 'ses', 'Secret display name', 'peer-a@example.test', 'student', 0, 1),
        ('profile-peer-b', 'ses', 'Amy', 'peer-b@example.test', 'student', 0, 1),
        ('profile-disabled', 'ses', 'A Disabled', 'disabled@example.test', 'student', 1, 1),
        ('profile-outside', 'ses', 'Outside', 'outside@example.test', 'student', 0, 1);
      update profiles set avatar_url = '${GOOGLE_AVATAR}' where id = 'profile-peer-a';
      update profiles set avatar_url = 'https://example.test/avatar' where id = 'profile-peer-b';
    `);
    await getDb(env)
      .insert(integrationClients)
      .values({
        ...stored,
        id: "client",
        name: "Partner",
        scopes: ["progress:read", "stages:write", "groups:write"],
        allowedStagePrefixes: ["extra-"],
      });
    fixture.sqlite.exec(`
      insert into groups (id, name, share_progress, client_id, external_key, created_at, updated_at) values
        ('shared', 'Zoo Group', 1, 'client', 'term', 1, 1),
        ('another', 'Art Group', 1, null, null, 1, 1),
        ('private', 'Private Group', 0, null, null, 1, 1),
        ('outside', 'Other Group', 1, null, null, 1, 1);
      insert into group_members (group_id, profile_id, peer_name, external_id, joined_at) values
        ('shared', 'profile-me', null, 'external-me', 1),
        ('shared', 'profile-peer-a', 'Amy', 'external-other', 1),
        ('shared', 'profile-peer-b', null, null, 1),
        ('shared', 'profile-disabled', null, null, 1),
        ('another', 'profile-me', null, null, 1),
        ('private', 'profile-me', null, null, 1),
        ('outside', 'profile-outside', null, null, 1);
    `);
    [admin, learner, disabled] = await Promise.all([
      signAccessToken(SECRET, "profile-admin", "admin@example.test"),
      signAccessToken(SECRET, "profile-me", "me@example.test"),
      signAccessToken(SECRET, "profile-disabled", "disabled@example.test"),
    ]);
  });

  afterEach(() => fixture.sqlite.close());

  const call = (token: string, path: string, method = "GET", body?: object) =>
    request(app, env, path, { token, method, body: body && JSON.stringify(body) });

  async function seedStages() {
    const db = getDb(env);
    await db.insert(stages).values([
      {
        id: "stage-a",
        slug: "extra-parent",
        title: "Intro",
        audience: "granted",
        status: "published",
        // 仲間の進捗はスキルツリーに載るステージだけを返す。カタログの親があると載る。
        parent: "basic",
      },
      {
        id: "stage-b",
        slug: "extra-child",
        title: "Intro",
        audience: "granted",
        status: "published",
        parent: "extra-parent",
        prerequisites: '["extra-parent"]',
      },
      { id: "stage-z", slug: "extra-draft", title: "Hidden draft", audience: "granted" },
      { id: "stage-basic", slug: "basic", title: "Basic", status: "published" },
      {
        id: "stage-free",
        slug: "no-prefix",
        title: "Other Extra",
        audience: "granted",
        status: "published",
      },
    ]);
    fixture.sqlite.exec(`
      insert into group_stages (group_id, stage_id) values
        ('shared', 'stage-b'), ('shared', 'stage-z'), ('shared', 'stage-a');
    `);
  }

  async function seedProgress() {
    await seedStages();
    const db = getDb(env);
    await db.insert(sections).values([
      { id: "unit-one", stageId: "stage-a", title: "First unit" },
      { id: "unit-two", stageId: "stage-a", title: "Second unit" },
    ]);
    await db.insert(lessons).values([
      { id: "lesson-slides", sectionId: "unit-one", title: "Slides", type: "slides", public: true },
      { id: "lesson-task", sectionId: "unit-two", title: "Task instructions", type: "text" },
    ]);
    await db.insert(lessonProgress).values([
      { userId: "profile-me", lessonId: "lesson-slides", completed: true },
      { userId: "profile-me", lessonId: "lesson-task", completed: false },
      { userId: "profile-me", lessonId: "lesson-removed", completed: true },
      { userId: "profile-peer-a", lessonId: "lesson-slides", completed: true },
      { userId: "profile-peer-a", lessonId: "lesson-task", completed: true },
    ]);
    await db.insert(tasks).values(
      ["task-one", "task-two", "task-inactive", "task-variant"].map((id) => ({
        id,
        sectionId: "unit-one",
        title: id,
        kind: "practice",
        pattern: "example",
        estimatedMinutes: 5,
        order: 1,
        contentHash: "current",
        definition: "{}",
        bundle: "{}",
        active: id !== "task-inactive",
        variantOf: id === "task-variant" ? "task-one" : null,
      })),
    );
    await db.insert(taskProgress).values([
      { userId: "profile-me", taskId: "task-one", status: "ai-passed", contentHash: "previous" },
      { userId: "profile-me", taskId: "task-two", status: "local-passed", contentHash: "current" },
      { userId: "profile-me", taskId: "task-inactive", status: "passed", contentHash: "current" },
      { userId: "profile-me", taskId: "task-variant", status: "passed", contentHash: "current" },
      { userId: "profile-peer-a", taskId: "task-one", status: "passed", contentHash: "current" },
      { userId: "profile-peer-a", taskId: "task-two", status: "passed", contentHash: "current" },
    ]);
    await db.insert(enrollments).values([
      { userId: "profile-me", stageId: "stage-a" },
      { userId: "profile-me", stageId: "stage-b", completedAt: new Date(1), status: "completed" },
    ]);
  }

  function addRoster() {
    fixture.sqlite.exec(`
      with recursive numbers(n) as (values (1) union all select n + 1 from numbers where n < 200)
      insert into profiles (id, tenant_id, display_name, created_at)
      select printf('roster-%03d', n), 'ses', printf('Roster %03d', n), 1 from numbers;
      insert into group_members (group_id, profile_id, joined_at)
      select 'shared', id, 1 from profiles where id like 'roster-%';
    `);
  }

  it("公開中の所属グループだけを名前順に返し、有効な受講者だけを数える", async () => {
    fixture.sqlite.exec("update groups set share_activity = 1 where id in ('private', 'outside')");
    const res = await call(learner, `${LEARNER}/mine`);
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(await res.json()).toEqual({
      groups: [
        {
          id: "another",
          name: "Art Group",
          memberCount: 1,
          shareProgress: true,
          shareActivity: false,
        },
        {
          id: "private",
          name: "Private Group",
          memberCount: 1,
          shareProgress: false,
          shareActivity: true,
        },
        {
          id: "shared",
          name: "Zoo Group",
          memberCount: 3,
          shareProgress: true,
          shareActivity: false,
        },
      ],
    });
  });

  it("所属外・公開オフ・不存在は同じ 404。所属していない管理者は空、無効な受講者は使えない", async () => {
    for (const id of ["outside", "private", "unknown"]) {
      const res = await call(learner, `${LEARNER}/${id}/peers`);
      expect(res.status).toBe(404);
      expect(res.headers.get("cache-control")).toBe("no-store");
      expect(await res.json()).toEqual({ error: "Not found" });
    }
    for (const path of [`${LEARNER}/mine`, `${LEARNER}/shared/peers`]) {
      expect((await call(disabled, path)).status).toBe(403);
    }
    // 所属していない管理者は、受講者の画面に切り替えても何も得られない。
    expect(await (await call(admin, `${LEARNER}/mine`)).json()).toEqual({ groups: [] });
    expect((await call(admin, `${LEARNER}/shared/peers`)).status).toBe(404);
  });

  describe("管理者のメンバー", () => {
    const self = `${ADMIN}/shared/self-membership`;

    it("管理者は自分自身だけを連携のグループにも参加・離脱でき、監査ログに残る", async () => {
      expect((await call(admin, self, "POST")).status).toBe(200);
      expect((await call(admin, self, "POST")).status).toBe(200);
      const members = () =>
        fixture.sqlite
          .prepare(
            "select profile_id from group_members where group_id = 'shared' and profile_id = 'profile-admin'",
          )
          .all();
      expect(members()).toHaveLength(1);
      const detail = await json<{ selfMember: boolean; members: { id: string; role: string }[] }>(
        await call(admin, `${ADMIN}/shared`),
      );
      expect(detail.selfMember).toBe(true);
      expect(detail.members).toContainEqual(
        expect.objectContaining({ id: "profile-admin", role: "admin" }),
      );
      expect((await call(admin, self, "DELETE")).status).toBe(200);
      expect((await call(admin, self, "DELETE")).status).toBe(200);
      expect(members()).toHaveLength(0);
      expect(
        fixture.sqlite
          .prepare("select action from audit_logs where action like 'group_self_%' order by rowid")
          .all(),
      ).toEqual([{ action: "group_self_join" }, { action: "group_self_leave" }]);
    });

    it("受講者は 403、存在しないグループは 404、降格された管理者は加えない", async () => {
      expect((await call(learner, self, "POST")).status).toBe(403);
      expect((await call(learner, self, "DELETE")).status).toBe(403);
      expect((await call(admin, `${ADMIN}/unknown/self-membership`, "POST")).status).toBe(404);
      expect((await call(admin, `${ADMIN}/unknown/self-membership`, "DELETE")).status).toBe(404);
      fixture.sqlite.exec("update profiles set disabled = 1 where id = 'profile-admin'");
      expect((await call(admin, self, "POST")).status).toBe(403);
    });

    it("所属している管理者は受講者の画面で所属グループと仲間の進捗を見られ、全ステージが見える", async () => {
      await seedProgress();
      expect((await call(admin, self, "POST")).status).toBe(200);
      const mine = await json<{ groups: LearnerGroup[] }>(await call(admin, `${LEARNER}/mine`));
      expect(mine.groups).toEqual([expect.objectContaining({ id: "shared", memberCount: 4 })]);
      const peers = await json<GroupPeerProgress>(await call(admin, `${LEARNER}/shared/peers`));
      expect(peers.hasHiddenStages).toBe(false);
      expect(peers.stages.length).toBeGreaterThanOrEqual(2);
      expect(peers.members.some((member) => member.isMe)).toBe(true);
      // 受講者からも仲間として見える。
      const asLearner = await json<{ groups: LearnerGroup[] }>(
        await call(learner, `${LEARNER}/mine`),
      );
      expect(asLearner.groups.find((group) => group.id === "shared")?.memberCount).toBe(4);
      // 既存の hidden で隠せる。
      expect(
        (await call(admin, `${ADMIN}/shared/members/profile-admin`, "PATCH", { hidden: true }))
          .status,
      ).toBe(200);
      const hidden = await json<{ groups: LearnerGroup[] }>(await call(learner, `${LEARNER}/mine`));
      expect(hidden.groups.find((group) => group.id === "shared")?.memberCount).toBe(3);
    });
  });

  it("呼び名・アバター・進捗・修了を公開し、同名のときは内部 ID 順に並べる", async () => {
    await seedProgress();
    const res = await call(learner, `${LEARNER}/shared/peers`);
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const payload = await res.text();
    expect(payload).not.toMatch(/@example\.test|profile-|external-|Secret display name/);
    expect(JSON.parse(payload)).toEqual({
      group: { id: "shared", name: "Zoo Group" },
      showsRecent: false,
      hasHiddenStages: false,
      stages: [
        { id: "stage-a", title: "Intro" },
        { id: "stage-b", title: "Intro" },
      ],
      members: [
        {
          name: "Amy",
          avatarUrl: GOOGLE_AVATAR,
          isMe: false,
          ahead: false,
          recent: null,
          stages: [
            { id: "stage-a", percent: 100, percentDayAgo: 100, cleared: false },
            { id: "stage-b", percent: 0, percentDayAgo: 0, cleared: false },
          ],
        },
        {
          name: "Amy",
          avatarUrl: null,
          isMe: false,
          ahead: false,
          recent: null,
          stages: [
            { id: "stage-a", percent: 0, percentDayAgo: 0, cleared: false },
            { id: "stage-b", percent: 0, percentDayAgo: 0, cleared: false },
          ],
        },
        {
          name: "Zoe",
          avatarUrl: null,
          isMe: true,
          ahead: false,
          recent: null,
          stages: [
            { id: "stage-a", percent: 50, percentDayAgo: 50, cleared: false },
            { id: "stage-b", percent: 100, percentDayAgo: 100, cleared: true },
          ],
        },
      ],
    });
  });

  it("公開ステージがなくても名前順で先頭200人を返す", async () => {
    addRoster();
    const res = await call(learner, `${LEARNER}/shared/peers`);
    expect(res.status).toBe(200);
    const { members, stages, hasHiddenStages } = await json<GroupPeerProgress>(res);
    expect(stages).toEqual([]);
    expect(hasHiddenStages).toBe(false);
    expect(members).toHaveLength(200);
    expect(members.slice(0, 2).map((member) => member.name)).toEqual(["Amy", "Amy"]);
    expect(members[199]).toEqual({
      name: "Roster 198",
      avatarUrl: null,
      isMe: false,
      ahead: false,
      recent: null,
      stages: [],
    });
  });

  it("本人のステージ詳細と受講一覧で使うレッスン・課題を数える", async () => {
    await seedProgress();
    const [detail, mine, peers] = await Promise.all([
      call(learner, "/api/cms/stages/stage-a"),
      call(learner, "/api/enrollments/mine"),
      call(learner, `${LEARNER}/shared/peers`),
    ]);
    expect([detail.status, mine.status, peers.status]).toEqual([200, 200, 200]);
    const { stage } = await json<{ stage: { sections: { lessons: { id: string }[] }[] } }>(detail);
    const lessonIds = stage.sections.flatMap((section) =>
      section.lessons.map((lesson) => lesson.id),
    );
    expect(lessonIds.sort()).toEqual(["lesson-slides", "lesson-task"]);
    const { rows } = await json<{
      rows: { stage_id: string; tasks_total: number; tasks_passed: number }[];
    }>(mine);
    const enrollment = rows.find((row) => row.stage_id === "stage-a");
    expect(enrollment).toMatchObject({ tasks_total: 2, tasks_passed: 1 });
    const { members } = await json<{
      members: { isMe: boolean; stages: { id: string; percent: number }[] }[];
    }>(peers);
    expect(members.find((member) => member.isMe)?.stages).toContainEqual({
      id: "stage-a",
      percent: 50,
      percentDayAgo: 50,
      cleared: false,
    });
  });

  it("動画 1 本と提出済みの問題 1 問を 2/2 として数える", async () => {
    await seedStages();
    const db = getDb(env);
    await db.insert(sections).values({ id: "unit-mix", stageId: "stage-a", title: "Mix" });
    await db.insert(lessons).values([
      { id: "lesson-video", sectionId: "unit-mix", title: "動画", type: "video" },
      {
        id: "lesson-problem",
        sectionId: "unit-mix",
        title: "問1",
        type: "text",
        problemTaskId: "task-prob",
        problemId: "q01",
      },
    ]);
    await db.insert(lessonProgress).values({
      userId: "profile-me",
      lessonId: "lesson-video",
      completed: true,
    });
    await db.insert(tasks).values({
      id: "task-prob",
      sectionId: "unit-mix",
      title: "問題",
      kind: "practice",
      pattern: "example",
      estimatedMinutes: 5,
      order: 1,
      contentHash: "hash",
      definition: "{}",
      bundle: "{}",
      active: false,
    });
    await db.insert(taskProblemResults).values({
      userId: "profile-me",
      taskId: "task-prob",
      problemId: "q01",
      contentHash: "hash",
      path: "src/q01.ts",
      code: "code",
      sha256: "sha",
      firstPassedAt: new Date(1),
      updatedAt: new Date(1),
    });
    const res = await call(learner, `${LEARNER}/shared/peers`);
    expect(res.status).toBe(200);
    const { members } = await json<{
      members: { isMe: boolean; stages: { id: string; percent: number; cleared: boolean }[] }[];
    }>(res);
    expect(members.find((member) => member.isMe)?.stages).toContainEqual({
      id: "stage-a",
      percent: 100,
      percentDayAgo: 100,
      cleared: false,
    });
  });

  it("活動共有の設定に従って直近24時間の完了と前日の割合を返す", async () => {
    await seedProgress();
    const db = getDb(env);
    const now = Date.now();
    const recent = now - 60_000;
    const old = now - 25 * 60 * 60 * 1000;
    const future = now + 60_000;
    fixture.sqlite.exec(`
      update groups set share_activity = 1 where id = 'shared';
      update profiles set hide_group_activity = 1 where id in ('profile-me', 'profile-peer-a');
      update lesson_progress set completed_at = ${recent}
        where lesson_id in ('lesson-slides', 'lesson-removed');
      update task_progress set passed_at = ${recent};
      update task_progress set passed_at = ${future}
        where user_id = 'profile-peer-a' and task_id = 'task-two';
    `);
    await db.insert(lessons).values([
      { id: "overview", sectionId: "unit-two", title: "問題の一覧", type: "text" },
      ...["q01", "q02", "q03"].map((id) => ({
        id,
        sectionId: "unit-two",
        title: id,
        type: "text" as const,
        problemTaskId: "problem-task",
        problemId: id,
      })),
    ]);
    await db.insert(tasks).values({
      id: "problem-task",
      sectionId: "unit-two",
      title: "問題つき課題",
      kind: "practice",
      pattern: "example",
      estimatedMinutes: 5,
      order: 1,
      contentHash: "current",
      definition: '{"problems":[{}]}',
      bundle: "{}",
      lessonId: "overview",
    });
    await db.insert(taskProgress).values({
      userId: "profile-me",
      taskId: "problem-task",
      status: "passed",
      contentHash: "current",
      passedAt: new Date(recent),
    });
    await db.insert(taskProblemResults).values(
      ["q01", "q02", "q03"].map((id) => ({
        userId: "profile-me",
        taskId: "problem-task",
        problemId: id,
        contentHash: "current",
        path: `src/${id}.ts`,
        code: "code",
        sha256: "sha",
        source: id === "q02" ? ("manual" as const) : ("tests" as const),
        firstPassedAt: new Date(id === "q03" ? old : recent),
        updatedAt: new Date(recent),
      })),
    );
    await db.insert(enrollments).values({
      userId: "profile-peer-b",
      stageId: "stage-b",
      status: "completed",
      completedAt: new Date(recent),
    });

    const read = async () => {
      const response = await call(learner, `${LEARNER}/shared/peers`);
      expect(response.status).toBe(200);
      return json<GroupPeerProgress>(response);
    };
    const shared = await read();
    expect(shared.showsRecent).toBe(true);
    const [privatePeer, peer, self] = shared.members;
    expect(privatePeer?.recent).toBeNull();
    expect(privatePeer?.stages[0]).toMatchObject({ percent: 44, percentDayAgo: 44 });
    expect(peer?.recent).toEqual({ lessons: 0, problems: 0, tasks: 0 });
    expect(peer?.stages[1]).toMatchObject({ cleared: true, percent: 100, percentDayAgo: 0 });
    expect(self?.recent).toEqual({ lessons: 2, problems: 1, tasks: 2 });
    expect(self?.stages[0]).toMatchObject({ percent: 77, percentDayAgo: 22 });
    expect(self?.stages[1]).toMatchObject({ cleared: true, percent: 100, percentDayAgo: 100 });

    fixture.sqlite.exec("update profiles set hide_group_activity = 0 where id = 'profile-peer-a'");
    expect((await read()).members[0]?.recent).toEqual({ lessons: 1, problems: 0, tasks: 1 });

    fixture.sqlite.exec("update groups set share_activity = 0 where id = 'shared'");
    const paused = await read();
    expect(paused.showsRecent).toBe(false);
    for (const member of paused.members) {
      expect(member.recent).toBeNull();
      expect(member.stages.map((stage) => stage.percentDayAgo)).toEqual(
        member.stages.map((stage) => stage.percent),
      );
    }
  });

  it("管理者だけが済みにした課題と問題一覧レッスンは合計の進捗に数える", async () => {
    await seedStages();
    const db = getDb(env);
    fixture.sqlite.exec("update groups set share_activity = 1 where id = 'shared'");
    await db.insert(sections).values({ id: "unit-manual", stageId: "stage-a", title: "Manual" });
    await db
      .insert(lessons)
      .values({ id: "overview", sectionId: "unit-manual", title: "問題の一覧", type: "text" });
    const task = {
      sectionId: "unit-manual",
      kind: "practice",
      pattern: "example",
      estimatedMinutes: 5,
      order: 1,
      contentHash: "current",
      bundle: "{}",
    } as const;
    await db.insert(tasks).values([
      { ...task, id: "regular-task", title: "通常課題", definition: "{}" },
      {
        ...task,
        id: "problem-task",
        title: "問題つき課題",
        definition: '{"problems":[{}]}',
        lessonId: "overview",
      },
    ]);
    const recent = new Date(Date.now() - 60_000);
    for (const taskId of ["regular-task", "problem-task"]) {
      await db.batch(
        manualTaskPassWrites(
          db,
          "profile-me",
          taskId,
          {
            taskContentHash: task.contentHash,
            taskKind: task.kind,
            stageTitle: "Intro",
            sectionTitle: "Manual",
            assignmentTitle: taskId,
          },
          "profile-admin",
          "引き継ぎ",
          recent,
        ),
      );
    }

    const res = await call(learner, `${LEARNER}/shared/peers`);
    expect(res.status).toBe(200);
    const { members } = await json<GroupPeerProgress>(res);
    const self = members.find((member) => member.isMe);
    expect(self?.recent).toEqual({ lessons: 0, problems: 0, tasks: 0 });
    expect(self?.stages).toContainEqual({
      id: "stage-a",
      percent: 100,
      percentDayAgo: 100,
      cleared: false,
    });
  });

  it("見えないステージの題名と割合は返さず、先に進んだ人だけ ahead にする", async () => {
    await seedProgress();
    const db = getDb(env);
    const now = Date.now();
    const recent = new Date(now - 60_000);
    const old = new Date(now - 25 * 60 * 60 * 1000);
    await db.insert(stages).values({
      id: "stage-locked",
      slug: "extra-locked",
      title: "Locked Title XYZ",
      audience: "granted",
      status: "published",
      parent: "extra-parent",
      prerequisites: '["extra-parent"]',
    });
    fixture.sqlite.exec(`
      update task_progress set passed_at = 1 where status in ('passed', 'ai-passed');
      update groups set share_activity = 1 where id = 'shared';
      insert into group_stages (group_id, stage_id) values ('shared', 'stage-locked');
      insert into profiles (id, tenant_id, display_name, email, role, disabled, created_at) values
        ('profile-lesson', 'ses', 'Lesson Person', 'lesson@example.test', 'student', 0, 1),
        ('profile-task', 'ses', 'Task Person', 'task@example.test', 'student', 0, 1);
      insert into group_members (group_id, profile_id, peer_name, joined_at) values
        ('shared', 'profile-lesson', 'Lesson', 1),
        ('shared', 'profile-task', 'Task', 1);
    `);
    await db
      .insert(sections)
      .values({ id: "unit-locked", stageId: "stage-locked", title: "Locked unit" });
    await db.insert(lessons).values({
      id: "lesson-locked",
      sectionId: "unit-locked",
      title: "Locked lesson",
      type: "text",
    });
    await db.insert(lessonProgress).values({
      userId: "profile-lesson",
      lessonId: "lesson-locked",
      completed: true,
      completedAt: recent,
    });
    await db.insert(tasks).values({
      id: "task-locked",
      sectionId: "unit-locked",
      title: "task-locked",
      kind: "practice",
      pattern: "example",
      estimatedMinutes: 5,
      order: 1,
      contentHash: "current",
      definition: "{}",
      bundle: "{}",
      active: true,
    });
    await db.insert(taskProgress).values({
      userId: "profile-task",
      taskId: "task-locked",
      status: "passed",
      passedAt: recent,
      contentHash: "current",
    });
    await db.insert(lessons).values(
      ["q01", "q02", "q03"].map((id) => ({
        id: `locked-${id}`,
        sectionId: "unit-locked",
        title: id,
        type: "text" as const,
        problemTaskId: "task-locked",
        problemId: id,
      })),
    );
    await db.insert(taskProblemResults).values(
      ["q01", "q02", "q03"].map((id) => ({
        userId: "profile-task",
        taskId: "task-locked",
        problemId: id,
        contentHash: "current",
        path: `src/${id}.ts`,
        code: "code",
        sha256: "sha",
        source: id === "q02" ? ("manual" as const) : ("tests" as const),
        firstPassedAt: id === "q03" ? old : recent,
        updatedAt: recent,
      })),
    );
    await db.insert(enrollments).values({ userId: "profile-peer-a", stageId: "stage-locked" });

    const res = await call(learner, `${LEARNER}/shared/peers`);
    expect(res.status).toBe(200);
    const payload = await res.text();
    expect(payload).not.toContain("stage-locked");
    expect(payload).not.toContain("Locked Title XYZ");
    expect(payload).not.toContain("lesson@example.test");
    expect(payload).not.toContain("task@example.test");
    const body = JSON.parse(payload) as GroupPeerProgress;
    expect(body.showsRecent).toBe(true);
    expect(body.hasHiddenStages).toBe(true);
    expect(body.stages.map((stage) => stage.id)).toEqual(["stage-a", "stage-b"]);
    for (const member of body.members) {
      expect(member.recent).toEqual({
        lessons: member.name === "Lesson" ? 1 : 0,
        problems: member.name === "Task" ? 1 : 0,
        tasks: member.name === "Task" ? 1 : 0,
      });
      expect(member.stages.map((stage) => stage.id)).toEqual(["stage-a", "stage-b"]);
    }
    const enrolled = body.members.find(
      (member) => member.name === "Amy" && member.stages.some((stage) => stage.percent === 100),
    );
    const idle = body.members.find(
      (member) => member.name === "Amy" && member.stages.every((stage) => stage.percent === 0),
    );
    expect(enrolled?.ahead).toBe(true);
    expect(idle?.ahead).toBe(false);
    expect(body.members.find((member) => member.name === "Lesson")?.ahead).toBe(true);
    expect(body.members.find((member) => member.name === "Task")?.ahead).toBe(true);
    expect(body.members.find((member) => member.isMe)?.ahead).toBe(false);

    fixture.sqlite.exec(`
      update profiles set hide_group_activity = 1 where id in ('profile-lesson', 'profile-task');
    `);
    const privateRes = await call(learner, `${LEARNER}/shared/peers`);
    expect(privateRes.status).toBe(200);
    const privateBody = await json<GroupPeerProgress>(privateRes);
    expect(privateBody.showsRecent).toBe(true);
    for (const name of ["Lesson", "Task"]) {
      expect(privateBody.members.find((member) => member.name === name)?.recent).toBeNull();
    }

    fixture.sqlite.exec(`
      update profiles set hide_group_activity = 0 where id in ('profile-lesson', 'profile-task');
      update groups set share_activity = 0 where id = 'shared';
    `);
    const pausedRes = await call(learner, `${LEARNER}/shared/peers`);
    expect(pausedRes.status).toBe(200);
    const pausedBody = await json<GroupPeerProgress>(pausedRes);
    expect(pausedBody.showsRecent).toBe(false);
    for (const member of pausedBody.members) {
      expect(member.recent).toBeNull();
    }
  });

  it("一度に 1 つずつ見せるコースでは、前の章を終えると次の章が見える", async () => {
    const db = getDb(env);
    await db.insert(stages).values([
      {
        id: "stage-lab-0",
        slug: "lab-00",
        title: "Later 00章",
        category: "開発ラボG",
        audience: "granted",
        status: "published",
        prerequisites: "[]",
      },
      {
        id: "stage-lab-1",
        slug: "lab-01",
        title: "Earlier 01章",
        category: "開発ラボG",
        audience: "granted",
        status: "published",
        parent: "lab-00",
        prerequisites: '["lab-00"]',
      },
      {
        id: "stage-lab-2",
        slug: "lab-02",
        title: "Concealed 02章",
        category: "開発ラボG",
        audience: "granted",
        status: "published",
        parent: "lab-01",
        prerequisites: '["lab-01"]',
      },
    ]);
    fixture.sqlite.exec(`
      insert into group_members (group_id, profile_id, peer_name, joined_at)
        values ('another', 'profile-peer-a', 'Mina', 1);
      insert into group_stages (group_id, stage_id) values
        ('another', 'stage-lab-0'), ('another', 'stage-lab-1'), ('another', 'stage-lab-2');
    `);
    await db.insert(enrollments).values({ userId: "profile-peer-a", stageId: "stage-lab-1" });

    const before = await call(learner, `${LEARNER}/another/peers`);
    expect(before.status).toBe(200);
    const beforeText = await before.text();
    expect(beforeText).not.toContain("stage-lab-1");
    expect(beforeText).not.toContain("Earlier 01章");
    expect(beforeText).not.toContain("stage-lab-2");
    expect(beforeText).not.toContain("Concealed 02章");
    const hidden = JSON.parse(beforeText) as {
      hasHiddenStages: boolean;
      stages: { id: string }[];
      members: { name: string; isMe: boolean; ahead: boolean }[];
    };
    expect(hidden.hasHiddenStages).toBe(true);
    expect(hidden.stages.map((stage) => stage.id)).toEqual(["stage-lab-0"]);
    expect(hidden.members.find((member) => member.name === "Mina")?.ahead).toBe(true);
    expect(hidden.members.find((member) => member.isMe)?.ahead).toBe(false);

    await db.insert(enrollments).values({
      userId: "profile-me",
      stageId: "stage-lab-0",
      status: "completed",
      completedAt: new Date(1),
    });
    const after = await call(learner, `${LEARNER}/another/peers`);
    expect(after.status).toBe(200);
    const afterText = await after.text();
    expect(afterText).not.toContain("stage-lab-2");
    expect(afterText).not.toContain("Concealed 02章");
    const opened = JSON.parse(afterText) as {
      hasHiddenStages: boolean;
      stages: { id: string; title: string }[];
      members: { name: string; ahead: boolean; stages: { id: string }[] }[];
    };
    expect(opened.stages.map((stage) => stage.id)).toEqual(["stage-lab-0", "stage-lab-1"]);
    expect(opened.stages.map((stage) => stage.title)).toEqual(["Later 00章", "Earlier 01章"]);
    expect(opened.hasHiddenStages).toBe(true);
    expect(opened.members.find((member) => member.name === "Mina")?.ahead).toBe(false);
    for (const member of opened.members) {
      expect(member.stages.map((stage) => stage.id)).toEqual(["stage-lab-0", "stage-lab-1"]);
    }
  });

  describe("グループの週次目標", () => {
    const week = "2026-11-23";
    const previous = "2026-11-16";
    const next = "2026-11-30";
    const start = Date.parse("2026-11-22T15:00:00Z");
    const end = Date.parse("2026-11-29T15:00:00Z");
    const now = new Date(start + 60_000);
    const adminPath = `${ADMIN}/shared/weekly-goal`;
    const learnerPath = `${LEARNER}/shared/weekly-goal`;

    async function setDate(date: Date) {
      vi.setSystemTime(date);
      [admin, learner, disabled] = await Promise.all([
        signAccessToken(SECRET, "profile-admin", "admin@example.test"),
        signAccessToken(SECRET, "profile-me", "me@example.test"),
        signAccessToken(SECRET, "profile-disabled", "disabled@example.test"),
      ]);
    }

    beforeEach(async () => {
      vi.useFakeTimers({ toFake: ["Date"] });
      await setDate(now);
    });
    afterEach(() => vi.useRealTimers());

    const read = async (token = learner, path = learnerPath) => {
      const res = await call(token, path);
      expect(res.status).toBe(200);
      return res.json();
    };
    const put = (target: unknown) => call(admin, adminPath, "PUT", { target });

    it("変更した週から引き継ぎ、null の行で止める", async () => {
      expect(await read()).toEqual({
        weekStart: week,
        target: null,
        count: 0,
        achieved: false,
        previous: null,
      });
      fixture.sqlite.exec(`
        insert into group_weekly_goals (group_id, week_start, target, created_at) values
          ('shared', '${previous}', 20, 1), ('shared', '${next}', 30, 1);
      `);
      expect(await read(admin, adminPath)).toMatchObject({ target: 20, setThisWeek: false });
      expect((await put(null)).status).toBe(200);
      expect(await read(admin, adminPath)).toMatchObject({ target: null, setThisWeek: true });
      await setDate(new Date(end - 1));
      expect(await read()).toMatchObject({ weekStart: week, target: null });
      await setDate(new Date(end));
      expect(await read()).toMatchObject({ weekStart: next, target: 30 });
    });

    it("参加後にグループの公開ステージで合格した有効な受講者を日本時間で集計する", async () => {
      await seedProgress();
      fixture.sqlite.exec(`
        insert into group_weekly_goals (group_id, week_start, target, created_at) values
          ('shared', '${previous}', 20, 1);
        update profiles set hide_group_activity = 1 where id = 'profile-peer-b';
        update group_members set joined_at = ${start + 1} where profile_id = 'profile-peer-a';
        update task_progress set passed_at = ${start};
        update task_progress set passed_at = ${start - 1}
          where user_id = 'profile-peer-a' and task_id = 'task-two';
        update task_progress set status = 'passed'
          where user_id = 'profile-me' and task_id = 'task-two';
        insert into submissions
          (id, tenant_id, student_id, task_id, stage_title, assignment_title, code, verdict, review_source, submitted_at)
          values ('manual', 'ses', 'profile-me', 'task-two', 'stage', 'task', '', 'pass', 'manual', ${start});
        insert into task_progress (user_id, task_id, status, content_hash, updated_at, passed_at) values
          ('profile-peer-b', 'task-one', 'passed', 'current', ${start}, ${start}),
          ('profile-peer-b', 'task-two', 'passed', 'current', ${end}, ${end}),
          ('profile-disabled', 'task-one', 'passed', 'current', ${start}, ${start}),
          ('profile-admin', 'task-one', 'passed', 'current', ${start}, ${start}),
          ('profile-outside', 'task-one', 'passed', 'current', ${start}, ${start});
      `);
      const db = getDb(env);
      for (const stageId of ["stage-basic", "stage-z"]) {
        await db.insert(sections).values({ id: stageId, stageId, title: stageId });
        await db.insert(tasks).values({
          id: stageId,
          sectionId: stageId,
          title: stageId,
          kind: "practice",
          pattern: "example",
          estimatedMinutes: 5,
          order: 1,
          contentHash: "current",
          definition: "{}",
          bundle: "{}",
        });
        await db.insert(taskProgress).values({
          userId: "profile-me",
          taskId: stageId,
          status: "passed",
          contentHash: "current",
          passedAt: new Date(start),
        });
      }
      expect(await read()).toEqual({
        weekStart: week,
        target: 20,
        count: 2,
        achieved: false,
        previous: null,
      });
      await setDate(new Date(end));
      expect(await read()).toMatchObject({ weekStart: next, count: 1 });
    });

    it("今週の合格数が目標に届くと達成時刻の記録前でも両方の API が達成を返す", async () => {
      await seedProgress();
      fixture.sqlite.exec("update task_progress set passed_at = null");
      const saved = await put(1);
      expect(saved.status).toBe(200);
      expect(await saved.json()).toMatchObject({ target: 1, count: 0, achieved: false });
      fixture.sqlite.exec(`
        update task_progress set passed_at = ${start}
          where user_id = 'profile-me' and task_id = 'task-one';
      `);

      const expected = { weekStart: week, target: 1, count: 1, achieved: true };
      expect(await read()).toMatchObject(expected);
      expect(await read(admin, adminPath)).toMatchObject(expected);
      expect(
        fixture.sqlite
          .prepare("select achieved_at from group_weekly_goal_results where group_id = 'shared'")
          .get(),
      ).toEqual({ achieved_at: null });
      expect(await getDb(env).select().from(notifications)).toEqual([]);
    });

    it("隠したメンバーの合格をどちらの API でも数えず、達成の通知は送る", async () => {
      await seedProgress();
      fixture.sqlite.exec(`
        update group_members set hidden = 1 where group_id = 'shared' and profile_id = 'profile-peer-a';
        update task_progress set passed_at = null;
        update task_progress set passed_at = ${start}
          where user_id in ('profile-me', 'profile-peer-a') and task_id = 'task-one';
      `);
      const hidden = await signAccessToken(SECRET, "profile-peer-a", "peer-a@example.test");
      const saved = await put(2);
      expect(saved.status).toBe(200);
      const expected = { target: 2, count: 1, achieved: false };
      expect(await saved.json()).toMatchObject(expected);
      expect(await read()).toMatchObject(expected);
      expect(await read(hidden)).toMatchObject(expected);
      expect(await read(admin, adminPath)).toMatchObject(expected);

      const db = getDb(env);
      await runGroupWeeklyGoals(db, now);
      expect(await db.select().from(notifications)).toEqual([]);
      expect((await put(1)).status).toBe(200);
      const notices = await db.select().from(notifications);
      expect(notices).toContainEqual(
        expect.objectContaining({ userId: "profile-peer-a", type: "group_goal_achieved" }),
      );
      expect(
        fixture.sqlite
          .prepare("select count from group_weekly_goal_results where group_id = 'shared'")
          .get(),
      ).toEqual({ count: 1 });
    });

    it("cron は現在の有効な受講者全員に一度だけ通知し、先週の最終値を固定する", async () => {
      await seedProgress();
      addRoster();
      const db = getDb(env);
      fixture.sqlite.exec(`
        update profiles set hide_group_activity = 1 where id = 'profile-peer-b';
        insert into group_weekly_goals (group_id, week_start, target, created_at) values
          ('shared', '${previous}', 1, 1), ('another', '${previous}', 2, 1);
        update task_progress set passed_at = null;
        update task_progress set passed_at = ${start}
          where user_id = 'profile-me' and task_id = 'task-one';
        insert into group_weekly_goal_results (group_id, week_start, target, count)
          values ('another', '${previous}', 2, 999);
        update task_progress set passed_at = ${start - 1}
          where user_id = 'profile-peer-a' and task_id = 'task-one';
      `);
      await runGroupWeeklyGoals(db, now);
      // 翌実行までに加わった人にも、達成済みの通知は送らない。
      fixture.sqlite.exec(`
        insert into group_members (group_id, profile_id, joined_at)
          values ('shared', 'profile-outside', ${start});
        delete from task_progress where user_id = 'profile-peer-a';
      `);
      await runGroupWeeklyGoals(db, new Date(now.getTime() + 900_000));
      const notices = await db.select().from(notifications).orderBy(notifications.id);
      expect(notices).toHaveLength(203);
      expect(notices.slice(0, 3).map((n) => n.userId)).toEqual([
        "profile-me",
        "profile-peer-a",
        "profile-peer-b",
      ]);
      expect(notices[0]).toMatchObject({
        id: `group-goal:shared:${week}:profile-me`,
        type: "group_goal_achieved",
        title: "グループの週次目標を達成しました",
        body: "今週の目標「課題の合格 1 件」をグループで達成しました 🎉",
        payload: { group_id: "shared", week_start: week },
      });
      const rows = fixture.sqlite.prepare(`
        select group_id, target, count, achieved_at, closed_at from group_weekly_goal_results
        where week_start = ? order by group_id
      `);
      expect(rows.all(previous)).toEqual([
        { group_id: "another", target: 2, count: 0, achieved_at: null, closed_at: now.getTime() },
        {
          group_id: "shared",
          target: 1,
          count: 1,
          achieved_at: start - 1,
          closed_at: now.getTime(),
        },
      ]);
      await setDate(new Date(end));
      await runGroupWeeklyGoals(db, new Date(end));
      expect(await read()).toMatchObject({
        previous: { weekStart: week, target: 1, count: 1, achieved: true },
      });
    });

    it("進捗とタイムラインが両方非公開のグループは達成を記録するだけ", async () => {
      await seedProgress();
      fixture.sqlite.exec(`
        update groups set share_progress = 0, share_activity = 0 where id = 'shared';
        insert into group_weekly_goals (group_id, week_start, target, created_at)
          values ('shared', '${week}', 1, 1);
        update task_progress set passed_at = ${start}
          where user_id = 'profile-me' and task_id = 'task-one';
      `);
      const db = getDb(env);
      await runGroupWeeklyGoals(db, now);

      expect(
        fixture.sqlite
          .prepare(
            "select achieved_at from group_weekly_goal_results where group_id = 'shared' and week_start = ?",
          )
          .get(week),
      ).toEqual({ achieved_at: now.getTime() });
      expect(await db.select().from(notifications)).toHaveLength(0);
    });

    it("cron は 50 グループまで処理し、次の回に残りにも進む", async () => {
      fixture.sqlite.exec(`
        with recursive numbers(n) as (values (1) union all select n + 1 from numbers where n < 51)
        insert into groups (id, name, created_at, updated_at)
        select printf('batch-%02d', n), 'Batch', 1, 1 from numbers;
        insert into group_weekly_goals (group_id, week_start, target, created_at)
        select id, '${week}', 1, 1 from groups where id like 'batch-%';
      `);
      const db = getDb(env);
      const slot = new Date(Math.floor(start / 1_800_000) * 1_800_000);
      const rows = fixture.sqlite.prepare("select count(*) count from group_weekly_goal_results");
      await runGroupWeeklyGoals(db, slot);
      expect(rows.get()).toEqual({ count: 50 });
      await runGroupWeeklyGoals(db, new Date(slot.getTime() + 900_000));
      expect(rows.get()).toEqual({ count: 51 });
    });

    it("管理者が連携グループの今週を上書きし、目標を下げるとその場で達成する", async () => {
      await seedProgress();
      fixture.sqlite.exec(`
        update task_progress set passed_at = null;
        update task_progress set passed_at = ${start}
          where user_id = 'profile-me' and task_id = 'task-one';
        insert into group_weekly_goals (group_id, week_start, target, created_at)
          values ('shared', '${previous}', 30, 1);
      `);
      for (const target of [0, -1, 1001, 1.5, "1", undefined, [], {}]) {
        expect((await put(target)).status).toBe(400);
      }
      expect((await call(learner, adminPath)).status).toBe(403);
      expect((await call(admin, `${ADMIN}/unknown/weekly-goal`)).status).toBe(404);
      expect(await (await put(2)).json()).toMatchObject({
        target: 2,
        count: 1,
        achieved: false,
        setThisWeek: true,
      });
      expect((await put(null)).status).toBe(200);
      const results = fixture.sqlite.prepare("select target, count from group_weekly_goal_results");
      expect(results.all()).toEqual([]);
      expect((await put(2)).status).toBe(200);
      expect(await (await put(1)).json()).toMatchObject({ target: 1, count: 1, achieved: true });
      expect(await getDb(env).select().from(notifications)).toHaveLength(3);
      expect((await put(null)).status).toBe(200);
      expect(results.all()).toEqual([{ target: 1, count: 1 }]);
      expect(
        fixture.sqlite
          .prepare(`
        select target, set_by from group_weekly_goals order by week_start
      `)
          .all(),
      ).toEqual([
        { target: 30, set_by: null },
        { target: null, set_by: "profile-admin" },
      ]);
      expect(
        fixture.sqlite
          .prepare(`
        select json_extract(metadata, '$.target') target from audit_logs
        where action = 'group_weekly_goal' order by rowid
      `)
          .all(),
      ).toEqual([2, null, 2, 1, null].map((target) => ({ target })));
    });

    it("受講者には公開中の所属グループと先週の結果、管理者には過去の直近 12 週を返す", async () => {
      for (const id of ["outside", "private", "unknown"]) {
        const res = await call(learner, `${LEARNER}/${id}/weekly-goal`);
        expect(res.status).toBe(404);
        expect(res.headers.get("cache-control")).toBe("no-store");
      }
      expect((await call(admin, learnerPath)).status).toBe(404);
      expect((await call(disabled, learnerPath)).status).toBe(403);
      fixture.sqlite.exec(`
        update groups set share_progress = 0, share_activity = 1 where id = 'shared';
        with recursive weeks(n, week) as (
          values (0, '${week}') union all select n + 1, date(week, '-7 days') from weeks where n < 13
        )
        insert into group_weekly_goal_results (group_id, week_start, target, count, achieved_at)
        select 'shared', week, 2, n, case when n = 1 then 42 end from weeks;
      `);
      expect(await read()).toEqual({
        weekStart: week,
        target: null,
        count: 0,
        achieved: false,
        previous: { weekStart: previous, target: 2, count: 1, achieved: true },
      });
      const detail = await json<AdminGroupWeeklyGoal>(await call(admin, adminPath));
      expect(detail.history.map((result) => result.count)).toEqual(
        Array.from({ length: 12 }, (_, i) => i + 1),
      );
    });

    it("週次目標を読む直前に公開がオフになると 404 を返す", async () => {
      fixture.sqlite.exec(`
        insert into group_weekly_goal_results (group_id, week_start, target, count)
          values ('shared', '${previous}', 2, 1);
      `);
      const prepare = fixture.binding.prepare;
      const spy = vi.spyOn(fixture.binding, "prepare").mockImplementation((query) => {
        if (query.includes("group_weekly_goal_results")) {
          fixture.sqlite.exec(
            "update groups set share_progress = 0, share_activity = 0 where id = 'shared'",
          );
        }
        return prepare(query);
      });
      try {
        const res = await call(learner, learnerPath);
        expect(res.status).toBe(404);
        expect(await res.json()).toEqual({ error: "Not found" });
      } finally {
        spy.mockRestore();
      }
    });

    it("達成の節目は参加前でも並びに入り、スタンプ API では 404 になる", async () => {
      await seedProgress();
      const path = `${LEARNER}/shared/timeline`;
      fixture.sqlite.exec(`
        delete from task_progress;
        delete from enrollments where stage_id <> 'stage-a';
        update group_members set joined_at = ${start + 1000} where profile_id = 'profile-me';
        insert into group_weekly_goal_results (group_id, week_start, target, count, achieved_at)
          values ('shared', '${week}', 3, 4, ${start});
      `);
      expect((await call(learner, path)).status).toBe(404);
      fixture.sqlite.exec("update groups set share_activity = 1 where id = 'shared'");
      const { events } = await json<GroupTimeline>(await call(learner, path));
      expect(events.map((event) => event.kind)).toEqual(["stage_start", "goal_achieved"]);
      expect(events[1]).toEqual({
        key: `goal_achieved:group:${week}`,
        kind: "goal_achieved",
        at: start,
        date: week,
        member: null,
        goal: { weekStart: week, target: 3, count: 4 },
        stage: null,
        task: null,
        reflection: null,
        reactions: [],
      });
      for (const method of ["POST", "DELETE"]) {
        const res = await call(learner, `${path}/reactions`, method, {
          key: `goal_achieved:group:${week}`,
          emoji: "👏",
        });
        expect(res.status).toBe(404);
      }
    });
  });

  describe("タイムラインとスタンプ", () => {
    const path = `${LEARNER}/shared/timeline`;
    const reactionPath = `${path}/reactions`;
    const readTimeline = async (query = "") => {
      const res = await call(learner, path + query);
      expect(res.status).toBe(200);
      return json<GroupTimeline>(res);
    };
    const stamp = (key: string, emoji: string, token = learner) =>
      call(token, reactionPath, "POST", { key, emoji });

    function shareTimeline() {
      fixture.sqlite.exec("update groups set share_activity = 1 where id = 'shared'");
    }

    it("隠したメンバーの人数・進捗・節目・スタンプは本人にだけ表示する", async () => {
      shareTimeline();
      await seedProgress();
      await getDb(env).insert(enrollments).values({ userId: "profile-peer-a", stageId: "stage-a" });
      fixture.sqlite.exec(`
        update group_members set peer_name = 'Subaru'
          where group_id = 'shared' and profile_id = 'profile-peer-a';
        update task_progress set passed_at = 200 where task_id = 'task-one';
      `);
      const hidden = await signAccessToken(SECRET, "profile-peer-a", "peer-a@example.test");
      const before = await readTimeline();
      const peerEvent = before.events.find(
        (event) => event.member?.name === "Subaru" && event.kind === "task_pass",
      );
      const ownEvent = before.events.find(
        (event) => event.kind === "task_pass" && event.member?.isMe,
      );
      if (!peerEvent || !ownEvent) throw new Error("テストに必要な節目がありません");
      expect((await stamp(ownEvent.key, "👏", hidden)).status).toBe(200);
      fixture.sqlite.exec(`
        update group_members set hidden = 1 where group_id = 'shared' and profile_id = 'profile-peer-a';
      `);

      for (const [token, memberCount, expectedNames] of [
        [learner, 2, ["Amy", "Zoe"]],
        [hidden, 3, ["Amy", "Subaru", "Zoe"]],
      ] as const) {
        const mine = await call(token, `${LEARNER}/mine`);
        expect(mine.status).toBe(200);
        const { groups } = await json<{ groups: LearnerGroup[] }>(mine);
        expect(groups).toContainEqual(expect.objectContaining({ id: "shared", memberCount }));
        const peers = await call(token, `${LEARNER}/shared/peers`);
        expect(peers.status).toBe(200);
        const data = await json<GroupPeerProgress>(peers);
        expect(data.members.map(({ name }) => name)).toEqual(expectedNames);
        expect(data.members.find(({ isMe }) => isMe)?.name).toBe(
          token === learner ? "Zoe" : "Subaru",
        );
      }
      const timeline = await readTimeline();
      expect(timeline.events.some((event) => event.member?.name === "Subaru")).toBe(false);
      expect(timeline.events.find((event) => event.key === ownEvent.key)?.reactions).toEqual([]);
      expect((await stamp(peerEvent.key, "👏")).status).toBe(404);
      const hiddenTimeline = await call(hidden, path);
      expect(hiddenTimeline.status).toBe(200);
      expect((await json<GroupTimeline>(hiddenTimeline)).events).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            key: peerEvent.key,
            member: expect.objectContaining({ name: "Subaru", isMe: true }),
          }),
          expect.objectContaining({
            key: ownEvent.key,
            reactions: [
              {
                emoji: "👏",
                count: 1,
                mine: true,
                reactors: [{ name: "Subaru", avatarUrl: GOOGLE_AVATAR }],
              },
            ],
          }),
        ]),
      );
    });

    it("公開オフ・所属外・不存在は同じ 404。有効な受講者だけが使える", async () => {
      fixture.sqlite.exec("update groups set share_activity = 1 where id = 'outside'");
      for (const id of ["shared", "outside", "unknown"]) {
        for (const [suffix, method] of [
          ["", "GET"],
          ["/reactions", "POST"],
          ["/reactions", "DELETE"],
          ["/reflection", "DELETE"],
        ]) {
          const res = await call(
            learner,
            `${LEARNER}/${id}/timeline${suffix}`,
            method,
            method === "GET" ? undefined : { key: "invalid", emoji: "👏" },
          );
          expect(res.status).toBe(404);
          expect(res.headers.get("cache-control")).toBe("no-store");
          expect(await res.json()).toEqual({ error: "Not found" });
        }
      }
      shareTimeline();
      expect((await call(admin, path)).status).toBe(404);
      expect((await call(disabled, path)).status).toBe(403);
    });

    function insertReflection(id: string, options: Partial<typeof submissions.$inferInsert> = {}) {
      return getDb(env)
        .insert(submissions)
        .values({
          id,
          studentId: "profile-me",
          taskId: "task-one",
          stageTitle: "Intro",
          assignmentTitle: "task-one",
          code: "",
          explanation: id,
          verdict: "pass",
          shareReflection: true,
          submittedAt: new Date(100),
          ...options,
        });
    }

    it("合格の節目に最新の共有を添え、空・非共有・非表示と問題つきの課題は除く", async () => {
      shareTimeline();
      await seedProgress();
      fixture.sqlite.exec(`
        update task_progress set passed_at = 200;
        update tasks set definition = '{"problems":[{"id":"q01"}]}' where id = 'task-two';
        update task_progress set status = 'local-passed'
          where user_id = 'profile-me' and task_id = 'task-one';
      `);
      const original = "  1行目\n<em>2行目</em>  ";
      await insertReflection("older-time", { attempt: 9, submittedAt: new Date(99) });
      await insertReflection("older", { attempt: 1 });
      await insertReflection("latest", { attempt: 2, explanation: original });
      await insertReflection("unshared", { submittedAt: new Date(101), shareReflection: false });
      await insertReflection("hidden", {
        submittedAt: new Date(102),
        reflectionHiddenAt: new Date(103),
      });
      await insertReflection("empty", { submittedAt: new Date(104), explanation: " \n\t　" });
      await insertReflection("problem", { studentId: "profile-peer-a", taskId: "task-two" });

      const before = await readTimeline();
      expect(before.events.some((event) => event.member?.isMe && event.kind === "task_pass")).toBe(
        false,
      );
      expect(before.events.every((event) => event.reflection === null)).toBe(true);

      fixture.sqlite.exec(`
        update task_progress set status = 'passed'
          where user_id = 'profile-me' and task_id = 'task-one';
      `);
      const after = await readTimeline();
      expect(after.events.filter((event) => event.reflection !== null)).toMatchObject([
        {
          kind: "task_pass",
          member: { isMe: true },
          task: { id: "task-one" },
          reflection: original,
        },
      ]);
    });

    it("共有を選んだ提出が合格したときだけ、その振り返りを表示する", async () => {
      shareTimeline();
      await seedProgress();
      fixture.sqlite.exec("update task_progress set passed_at = 200");
      await insertReflection("shared-resubmit", { attempt: 1, verdict: "resubmit" });
      await insertReflection("unshared-pass", { attempt: 2, shareReflection: false });
      const ownPass = async () =>
        (await readTimeline()).events.find(
          (event) =>
            event.kind === "task_pass" && event.member?.isMe && event.task?.id === "task-one",
        );
      expect(await ownPass()).toMatchObject({ reflection: null });
      await insertReflection("shared-pass", { attempt: 3 });
      expect(await ownPass()).toMatchObject({ reflection: "shared-pass" });
    });

    it("本人は公開オフでもすべての提出の共有を取り消せ、ほかのグループからも消える", async () => {
      shareTimeline();
      await seedProgress();
      fixture.sqlite.exec(`
        update task_progress set passed_at = 200;
        update groups set share_activity = 1 where id = 'another';
        insert into group_stages (group_id, stage_id) values ('another', 'stage-a');
      `);
      await insertReflection("earlier");
      await insertReflection("later", { attempt: 2, reflectionHiddenAt: new Date(101) });
      await insertReflection("peer", { studentId: "profile-peer-a" });
      const { events } = await readTimeline();
      const own = events.find((event) => event.reflection === "earlier");
      const peer = events.find((event) => event.reflection === "peer");
      if (!own || !peer) throw new Error("共有された節目がありません");
      const url = `${path}/reflection`;
      expect((await call(learner, url, "DELETE", { key: peer.key })).status).toBe(404);
      expect(
        (await call(learner, url, "DELETE", { key: own.key.replace(/task-one$/, "missing") }))
          .status,
      ).toBe(404);
      expect((await call(admin, url, "DELETE", { key: own.key })).status).toBe(404);
      expect((await call(disabled, url, "DELETE", { key: own.key })).status).toBe(403);
      const another = `${LEARNER}/another/timeline`;
      expect(
        (await json<GroupTimeline>(await call(learner, another))).events.some(
          (event) => event.reflection === "earlier",
        ),
      ).toBe(true);

      fixture.sqlite.exec("update groups set share_activity = 0 where id = 'shared'");
      const removed = await call(learner, url, "DELETE", { key: own.key });
      expect(removed.status).toBe(200);
      expect(await removed.json()).toEqual({ ok: true });
      expect(
        (await call(learner, `${url}?${new URLSearchParams({ key: own.key })}`, "DELETE")).status,
      ).toBe(200);
      shareTimeline();
      expect(
        (await readTimeline()).events.find((event) => event.key === own.key)?.reflection,
      ).toBeNull();
      expect(
        (await json<GroupTimeline>(await call(learner, another))).events.every(
          (event) => event.reflection === null,
        ),
      ).toBe(true);
      expect(
        fixture.sqlite.prepare("select id, share_reflection from submissions order by id").all(),
      ).toEqual([
        { id: "earlier", share_reflection: 0 },
        { id: "later", share_reflection: 0 },
        { id: "peer", share_reflection: 1 },
      ]);
      fixture.sqlite.exec(
        "delete from group_members where group_id = 'shared' and profile_id = 'profile-me'",
      );
      expect((await call(learner, url, "DELETE", { key: own.key })).status).toBe(404);
    });

    it("管理者は公開オフでも参加時刻以降の共有を一覧し、隠す・戻す操作を監査する", async () => {
      await seedProgress();
      fixture.sqlite.exec(`
        update task_progress set passed_at = 200;
        update group_members set joined_at = 50 where group_id = 'shared';
        update group_members set joined_at = 120
          where group_id = 'shared' and profile_id = 'profile-me';
      `);
      await insertReflection("moderate", {
        submittedAt: new Date(120),
        explanation: "監査に残さない本文",
      });
      await insertReflection("before-joining", {
        studentId: "profile-peer-a",
        submittedAt: new Date(49),
      });
      await insertReflection("non-member", { studentId: "profile-outside" });
      await getDb(env)
        .insert(sections)
        .values({ id: "unshared-unit", stageId: "stage-basic", title: "Unshared unit" });
      fixture.sqlite.exec(
        "update tasks set section_id = 'unshared-unit' where id = 'task-inactive'",
      );
      await insertReflection("not-in-group", {
        taskId: "task-inactive",
        submittedAt: new Date(130),
      });
      await insertReflection("blank", { explanation: "", submittedAt: new Date(130) });
      await insertReflection("private", { shareReflection: false, submittedAt: new Date(130) });
      for (let i = 0; i < 30; i++) {
        await insertReflection(`peer-${String(i).padStart(2, "0")}`, {
          studentId: "profile-peer-a",
          taskId: "task-two",
          verdict: "resubmit",
        });
      }
      const url = `${ADMIN}/shared/reflections`;
      const patch = "/api/admin/submissions/moderate/reflection";
      expect((await call(learner, url)).status).toBe(403);
      expect((await call(learner, patch, "PATCH", { hidden: true })).status).toBe(403);
      expect((await call(admin, patch, "PATCH", { hidden: "true" })).status).toBe(400);
      for (const id of ["missing", "private", "blank"]) {
        const url = `/api/admin/submissions/${id}/reflection`;
        expect((await call(admin, url, "PATCH", { hidden: true })).status).toBe(404);
      }
      const result = await call(admin, url);
      expect(result.status).toBe(200);
      expect(result.headers.get("cache-control")).toBe("no-store");
      const first = await json<GroupReflections>(result);
      expect(first.reflections).toHaveLength(30);
      expect(first.reflections[0]).toEqual({
        submissionId: "moderate",
        name: "Zoe",
        avatarUrl: null,
        stageTitle: "Intro",
        taskTitle: "task-one",
        submittedAt: 120,
        reflection: "監査に残さない本文",
        hidden: false,
      });
      expect(first.reflections[1]).toMatchObject({
        submissionId: "peer-29",
        name: "Amy",
        avatarUrl: GOOGLE_AVATAR,
      });
      expect(first.nextCursor).toBeTruthy();
      const next = await call(admin, `${url}?cursor=${first.nextCursor}`);
      expect(await json<GroupReflections>(next)).toMatchObject({
        reflections: [{ submissionId: "peer-00" }],
        nextCursor: null,
      });

      shareTimeline();
      const peerPass = (await readTimeline()).events.find(
        (event) =>
          event.kind === "task_pass" &&
          event.member?.name === "Amy" &&
          event.task?.id === "task-one",
      );
      expect(peerPass).toMatchObject({ reflection: null });
      const ownPass = async () =>
        (await readTimeline()).events.find(
          (event) => event.member?.isMe && event.kind === "task_pass",
        )?.reflection;
      expect(await ownPass()).toBe("監査に残さない本文");
      expect((await call(admin, patch, "PATCH", { hidden: true })).status).toBe(200);
      expect(await ownPass()).toBeNull();
      expect((await json<GroupReflections>(await call(admin, url))).reflections[0]?.hidden).toBe(
        true,
      );
      const hidden = fixture.sqlite.prepare(
        "select reflection_hidden_at, reflection_hidden_by from submissions where id = 'moderate'",
      );
      expect(hidden.get()).toEqual({
        reflection_hidden_at: expect.any(Number),
        reflection_hidden_by: "profile-admin",
      });
      expect((await call(admin, patch, "PATCH", { hidden: false })).status).toBe(200);
      expect(await ownPass()).toBe("監査に残さない本文");
      expect(hidden.get()).toEqual({ reflection_hidden_at: null, reflection_hidden_by: null });
      expect(
        fixture.sqlite
          .prepare("select action, target_id, metadata from audit_logs order by rowid")
          .all(),
      ).toEqual([
        { action: "reflection_hide", target_id: "moderate", metadata: "{}" },
        { action: "reflection_unhide", target_id: "moderate", metadata: "{}" },
      ]);
    });

    it("監査ログを書けないと振り返りの表示設定も更新しない", async () => {
      await seedProgress();
      await insertReflection("moderate");
      fixture.sqlite.exec(`
        create trigger reject_reflection_audit before insert on audit_logs
        when new.action = 'reflection_hide'
        begin select raise(abort, 'audit insert failed'); end;
      `);
      const url = "/api/admin/submissions/moderate/reflection";
      expect((await call(admin, url, "PATCH", { hidden: true })).status).toBe(500);
      expect(
        fixture.sqlite
          .prepare(
            "select reflection_hidden_at, reflection_hidden_by from submissions where id = 'moderate'",
          )
          .get(),
      ).toEqual({ reflection_hidden_at: null, reflection_hidden_by: null });
    });

    it("グループに残ったメンバーが管理者に変わっても共有された振り返りの一覧に残る", async () => {
      await seedProgress();
      await insertReflection("learner");
      await insertReflection("promoted", {
        studentId: "profile-peer-a",
        submittedAt: new Date(101),
      });
      const url = `${ADMIN}/shared/reflections`;
      const before = await json<GroupReflections>(await call(admin, url));
      expect(before.reflections.map((row) => row.submissionId)).toEqual(["promoted", "learner"]);

      fixture.sqlite.exec("update profiles set role = 'admin' where id = 'profile-peer-a'");

      const after = await json<GroupReflections>(await call(admin, url));
      expect(after.reflections.map((row) => row.submissionId)).toEqual(["promoted", "learner"]);
    });

    it("参加後の通常の節目だけを出し、見えないステージは日本時間の日付ごとにまとめる", async () => {
      shareTimeline();
      await seedProgress();
      const boundary = Date.parse("2026-11-27T15:00:00Z");
      const db = getDb(env);
      fixture.sqlite.exec(`
        update stages set title = 'Confidential stage', color = 'private-color',
          thumbnail_path = 'private-thumb.webp' where id = 'stage-b';
        update stages set color = 'amber', thumbnail_path = 'visible-thumb.webp' where id = 'stage-a';
        update profiles set hide_group_activity = 1 where id = 'profile-peer-b';
        update group_members set joined_at = ${boundary - 10}
          where group_id = 'shared' and profile_id = 'profile-peer-a';
        update enrollments set status = 'expired', completed_at = null, enrolled_at = ${boundary}
          where user_id = 'profile-me';
        update task_progress set passed_at = ${boundary};
        update task_progress set status = 'passed'
          where user_id = 'profile-me' and task_id = 'task-two';
      `);
      await db.insert(submissions).values({
        studentId: "profile-me",
        taskId: "task-two",
        stageTitle: "Intro",
        assignmentTitle: "task-two",
        code: "",
        status: "passed",
        verdict: "pass",
        reviewSource: "manual",
      });
      await db.insert(enrollments).values([
        {
          userId: "profile-peer-a",
          stageId: "stage-a",
          enrolledAt: new Date(boundary - 11),
          completedAt: new Date(boundary),
        },
        {
          userId: "profile-peer-a",
          stageId: "stage-b",
          enrolledAt: new Date(boundary - 1),
          completedAt: new Date(boundary + 1),
        },
        { userId: "profile-peer-a", stageId: "stage-z", enrolledAt: new Date(boundary) },
        { userId: "profile-peer-a", stageId: "stage-basic", enrolledAt: new Date(boundary) },
        { userId: "profile-peer-b", stageId: "stage-a", enrolledAt: new Date(boundary) },
        { userId: "profile-disabled", stageId: "stage-a", enrolledAt: new Date(boundary) },
        { userId: "profile-admin", stageId: "stage-a", enrolledAt: new Date(boundary) },
      ]);
      await db
        .insert(sections)
        .values({ id: "hidden-unit", stageId: "stage-b", title: "Hidden unit" });
      await db.insert(tasks).values({
        id: "hidden-task",
        sectionId: "hidden-unit",
        title: "Confidential task",
        kind: "practice",
        pattern: "example",
        estimatedMinutes: 5,
        order: 1,
        contentHash: "current",
        definition: "{}",
        bundle: "{}",
      });
      await db.insert(taskProgress).values({
        userId: "profile-peer-a",
        taskId: "hidden-task",
        status: "passed",
        contentHash: "current",
        passedAt: new Date(boundary),
      });

      const { events, nextCursor } = await readTimeline();
      expect(nextCursor).toBeNull();
      expect(
        events.map(({ kind, task, member, date }) => [kind, task?.id, member?.name, date]),
      ).toEqual([
        ["ahead", undefined, "Amy", "2026-11-28"],
        ["stage_clear", undefined, "Amy", "2026-11-28"],
        ["stage_start", undefined, "Zoe", "2026-11-28"],
        ["task_pass", "task-one", "Zoe", "2026-11-28"],
        ["task_pass", "task-one", "Amy", "2026-11-28"],
        ["task_pass", "task-two", "Amy", "2026-11-28"],
        ["ahead", undefined, "Amy", "2026-11-27"],
      ]);
      expect(events.filter((event) => event.kind === "ahead")).toEqual(
        ["2026-11-28", "2026-11-27"].map((date, i) => ({
          key: expect.stringMatching(new RegExp(`^ahead:[a-f0-9]{24}:${date}$`)),
          kind: "ahead",
          at: i === 0 ? boundary + 1 : boundary - 1,
          goal: null,
          date,
          member: { name: "Amy", avatarUrl: GOOGLE_AVATAR, isMe: false },
          stage: null,
          task: null,
          reflection: null,
          reactions: [],
        })),
      );
      for (const event of events.filter((event) => event.kind !== "ahead")) {
        expect(event.at).toBe(boundary);
        expect(event.stage).toEqual({
          id: "stage-a",
          title: "Intro",
          color: "amber",
          thumbnailPath: "visible-thumb.webp",
        });
      }
      expect(JSON.stringify(events)).not.toMatch(
        /profile-|@example\.test|stage-b|hidden-task|Confidential|private-color|private-thumb|Hidden draft|task-inactive|task-variant|Secret display name/,
      );
    });

    it("同時刻が複数ページをまたいでも、古い節目まで重複や欠落なく返す", async () => {
      shareTimeline();
      await seedStages();
      const at = Date.parse("2026-11-28T00:00:00Z");
      const older = Date.parse("2001-01-01T00:00:00Z");
      addRoster();
      fixture.sqlite.exec(`
        insert into enrollments (id, tenant_id, user_id, stage_id, enrolled_at)
        select id, 'ses', id, 'stage-a', case when id = 'roster-061' then ${older} else ${at} end
        from profiles where id between 'roster-001' and 'roster-061';
      `);
      const first = await readTimeline();
      expect(first.events).toHaveLength(30);
      expect(first.nextCursor).toMatch(/^[A-Za-z0-9_-]+$/);
      const second = await readTimeline(`?cursor=${first.nextCursor}`);
      expect(second.events).toHaveLength(30);
      const third = await readTimeline(`?cursor=${second.nextCursor}`);
      expect(third.events).toHaveLength(1);
      expect(third.events[0]?.date).toBe("2001-01-01");
      expect(third.events[0]?.at).toBe(older);
      expect(third.events[0]?.stage).toMatchObject({
        id: "stage-a",
        color: "indigo",
        thumbnailPath: null,
      });
      expect(third.nextCursor).toBeNull();
      const events = [...first.events, ...second.events, ...third.events];
      expect(new Set(events.map((event) => event.key)).size).toBe(61);
      expect(events.map((event) => event.member?.name)).toEqual(
        Array.from({ length: 61 }, (_, i) => `Roster ${String(i + 1).padStart(3, "0")}`),
      );
      for (const cursor of ["", "%%%INVALID"]) {
        expect((await call(learner, `${path}?cursor=${encodeURIComponent(cursor)}`)).status).toBe(
          400,
        );
      }
      const valid = { at: 1, kind: "stage_start", ref: "stage-a", memberRow: 1 };
      expect((await call(learner, `${path}?cursor=${encodePosition(valid)}`)).status).toBe(200);
      for (const position of [
        { at: 1, count: 1 },
        { at: 1, kind: "stage_start", ref: "stage-a", count: 1 },
        { ...valid, count: 1 },
        { ...valid, unexpected: true },
        { ...valid, kind: "unknown" },
        { ...valid, ref: "" },
        { ...valid, memberRow: 0 },
        { ...valid, memberRow: 1.5 },
        null,
      ]) {
        const res = await call(learner, `${path}?cursor=${encodePosition(position)}`);
        expect(res.status, JSON.stringify(position)).toBe(400);
      }
    });

    it("同時刻・同じ種類と対象の節目を 30 件取得したあと、そのうち 1 件が消えても残りの 2 件を返す", async () => {
      shareTimeline();
      await seedStages();
      addRoster();
      const at = Date.parse("2026-11-28T00:00:00Z");
      fixture.sqlite.exec(`
        insert into enrollments (id, tenant_id, user_id, stage_id, enrolled_at)
        select id, 'ses', id, 'stage-a', ${at}
        from profiles where id between 'roster-001' and 'roster-032';
      `);
      const first = await readTimeline();
      expect(first.events).toHaveLength(30);
      expect(first.events.at(-1)?.member?.name).toBe("Roster 030");
      expect(first.nextCursor).toBeTruthy();

      fixture.sqlite.exec("update profiles set hide_group_activity = 1 where id = 'roster-030'");
      const next = await readTimeline(`?cursor=${first.nextCursor}`);
      expect(next.events.map((event) => event.member?.name)).toEqual(["Roster 031", "Roster 032"]);
      expect(next.nextCursor).toBeNull();
    });

    it("取得済みの別の種類・対象の節目が非表示になっても、同時刻の続きが欠けない", async () => {
      shareTimeline();
      await seedProgress();
      addRoster();
      const at = Date.parse("2026-11-28T00:00:00Z");
      fixture.sqlite.exec(`
        update enrollments set enrolled_at = ${at} where stage_id = 'stage-a';
        delete from enrollments where stage_id <> 'stage-a';
        update task_progress set passed_at = null;
        update task_progress set passed_at = ${at}
          where user_id = 'profile-me' and task_id = 'task-one';
        insert into task_progress (user_id, task_id, status, content_hash, passed_at, updated_at)
        select id, 'task-two', 'passed', 'current', ${at}, ${at}
        from profiles where id between 'roster-001' and 'roster-032';
      `);
      const first = await readTimeline();
      expect(first.events.slice(0, 2).map(({ kind, task }) => [kind, task?.id])).toEqual([
        ["stage_start", undefined],
        ["task_pass", "task-one"],
      ]);
      expect(first.nextCursor).toBeTruthy();
      const cursor = atob(first.nextCursor?.replaceAll("-", "+").replaceAll("_", "/") ?? "");
      const member = fixture.sqlite
        .prepare("select rowid memberRow from group_members where group_id = ? and profile_id = ?")
        .get("shared", "roster-028");
      expect(JSON.parse(cursor)).toEqual({
        at,
        kind: "task_pass",
        ref: "task-two",
        memberRow: member?.memberRow,
      });

      fixture.sqlite.exec("update profiles set hide_group_activity = 1 where id = 'profile-me'");
      const next = await readTimeline(`?cursor=${first.nextCursor}`);
      expect(next.events.map((event) => event.member?.name)).toEqual([
        "Roster 029",
        "Roster 030",
        "Roster 031",
        "Roster 032",
      ]);
      expect(next.nextCursor).toBeNull();
    });

    it("一覧にある他の受講者の節目だけに押せる", async () => {
      shareTimeline();
      await seedStages();
      await getDb(env)
        .insert(enrollments)
        .values([
          { userId: "profile-me", stageId: "stage-a" },
          { userId: "profile-peer-a", stageId: "stage-b" },
        ]);
      const { events } = await readTimeline();
      const own = events.find((event) => event.member?.isMe);
      const ahead = events.find((event) => event.kind === "ahead");
      if (!own || !ahead) throw new Error("Expected own start and peer ahead");
      const handle = ahead.key.split(":")[1];
      expect((await stamp(ahead.key, "👎")).status).toBe(400);
      expect((await stamp(own.key, "👏")).status).toBe(400);
      for (const key of [
        `stage_start:${handle}:stage-b`,
        `task_pass:${handle}:missing`,
        "invalid",
      ]) {
        expect((await stamp(key, "👏")).status).toBe(404);
      }
      expect((await stamp(ahead.key, "👏")).status).toBe(200);
      fixture.sqlite.exec(
        "update profiles set hide_group_activity = 1 where id = 'profile-peer-a'",
      );
      expect((await stamp(ahead.key, "👏")).status).toBe(404);
    });

    it("スタンプの上限・冪等性・集計・取り消しを扱う", async () => {
      shareTimeline();
      await seedStages();
      fixture.sqlite.exec(`
        update group_members set peer_name = 'Mina'
          where group_id = 'shared' and profile_id = 'profile-peer-b';
        update profiles set avatar_url = '${GOOGLE_AVATAR}' where id = 'profile-me';
      `);
      await getDb(env).insert(enrollments).values({ userId: "profile-peer-a", stageId: "stage-a" });
      const event = (await readTimeline()).events[0];
      if (!event) throw new Error("Expected peer start");
      const readReactions = async (res: Response) => {
        expect(res.status).toBe(200);
        return (await json<Pick<GroupTimelineEvent, "reactions">>(res)).reactions;
      };
      const zoe = { name: "Zoe", avatarUrl: GOOGLE_AVATAR };
      const mina = { name: "Mina", avatarUrl: null };
      expect(await readReactions(await stamp(event.key, "👏"))).toEqual([
        { emoji: "👏", count: 1, reactors: [zoe], mine: true },
      ]);
      expect(await readReactions(await stamp(event.key, "👏"))).toHaveLength(1);
      const peerToken = await signAccessToken(SECRET, "profile-peer-b", "peer-b@example.test");
      expect(await readReactions(await stamp(event.key, "👏", peerToken))).toEqual([
        { emoji: "👏", count: 2, reactors: [zoe, mina], mine: true },
      ]);
      for (const emoji of GROUP_REACTION_EMOJIS.slice(1, 10)) {
        expect((await stamp(event.key, emoji)).status).toBe(200);
      }
      expect((await stamp(event.key, "👏")).status).toBe(200);
      expect((await stamp(event.key, GROUP_REACTION_EMOJIS[10])).status).toBe(409);
      const reactions = (await readTimeline()).events[0]?.reactions;
      expect(reactions?.map((reaction) => reaction.emoji)).toEqual(
        GROUP_REACTION_EMOJIS.slice(0, 10),
      );
      expect(reactions?.[0]).toEqual({ emoji: "👏", count: 2, reactors: [zoe, mina], mine: true });

      const removed = await readReactions(
        await call(learner, reactionPath, "DELETE", { key: event.key, emoji: "👏" }),
      );
      expect(removed[0]).toEqual({ emoji: "👏", count: 1, reactors: [mina], mine: false });
      const query = new URLSearchParams({ key: event.key, emoji: "👏" });
      expect((await call(peerToken, `${reactionPath}?${query}`, "DELETE")).status).toBe(200);
      expect((await readTimeline()).events[0]?.reactions).toHaveLength(9);
      const concurrent = await Promise.all(
        GROUP_REACTION_EMOJIS.slice(10, 12).map((emoji) => stamp(event.key, emoji)),
      );
      expect(concurrent.map((res) => res.status).sort()).toEqual([200, 409]);
      expect((await stamp(event.key, "👏", peerToken)).status).toBe(200);
      fixture.sqlite.exec(
        "delete from group_members where group_id = 'shared' and profile_id = 'profile-peer-b'",
      );
      expect(
        (await readTimeline()).events[0]?.reactions.some((reaction) => reaction.emoji === "👏"),
      ).toBe(false);
    });

    it.each([false, true])(
      "集計前にスタンプが外れても追加は成功する (押し済み: %s)",
      async (existing) => {
        shareTimeline();
        await seedStages();
        await getDb(env)
          .insert(enrollments)
          .values({ userId: "profile-peer-a", stageId: "stage-a" });
        const event = (await readTimeline()).events[0];
        if (!event) throw new Error("Expected peer start");
        if (existing) expect((await stamp(event.key, "👏")).status).toBe(200);

        const prepare = fixture.binding.prepare;
        let removed = 0;
        const spy = vi.spyOn(fixture.binding, "prepare").mockImplementation((query) => {
          if (query.includes("select r.kind, r.ref, r.target_profile_id profileId")) {
            removed = Number(
              fixture.sqlite
                .prepare("delete from group_activity_reactions where emoji = ?")
                .run("👏").changes,
            );
          }
          return prepare(query);
        });
        try {
          const res = await stamp(event.key, "👏");
          expect(removed).toBe(1);
          expect(res.status).toBe(200);
          expect(await res.json()).toEqual({ reactions: [] });
        } finally {
          spy.mockRestore();
        }
      },
    );
  });

  it("管理 API の全操作を管理者に限定する", async () => {
    for (const [method, suffix] of [
      ["GET", ""],
      ["POST", ""],
      ["GET", "/shared"],
      ["PATCH", "/shared"],
      ["DELETE", "/shared"],
      ["PATCH", "/shared/members"],
      ["PATCH", "/shared/members/profile-me"],
      ["PUT", "/shared/stages"],
      ["GET", "/shared/progress"],
    ])
      expect((await call(learner, ADMIN + suffix, method)).status).toBe(403);
  });

  it("連携グループの公開と呼び名を変更できる", async () => {
    for (const [method, path, body] of [
      ["PATCH", "/shared", { name: "Do not replace", shareProgress: false }],
      ["PATCH", "/shared/members", { add: ["profile-outside"] }],
      ["PUT", "/shared/stages", { stages: [] }],
      ["DELETE", "/shared", {}],
    ] as const) {
      const res = await call(admin, ADMIN + path, method, body);
      expect(res.status).toBe(403);
      expect(await res.json()).toEqual({ error: "連携のグループは連携 API で編集します" });
    }
    expect((await call(learner, `${LEARNER}/shared/peers`)).status).toBe(200);
    expect((await call(admin, `${ADMIN}/shared`, "PATCH", { shareProgress: false })).status).toBe(
      200,
    );
    expect((await call(learner, `${LEARNER}/shared/peers`)).status).toBe(404);
    expect((await call(admin, `${ADMIN}/shared`, "PATCH", { shareActivity: "true" })).status).toBe(
      400,
    );
    expect((await call(admin, `${ADMIN}/shared`, "PATCH", { shareActivity: true })).status).toBe(
      200,
    );
    expect(await (await call(admin, `${ADMIN}/shared`)).json()).toMatchObject({
      group: { shareProgress: false, shareActivity: true },
    });
    expect((await call(learner, `${LEARNER}/shared/timeline`)).status).toBe(200);
    expect((await call(learner, `${LEARNER}/shared/peers`)).status).toBe(404);
    expect(
      (
        await call(integration, INTEGRATION, "PUT", {
          name: "Renamed by partner",
          shareActivity: false,
          shareProgress: true,
        })
      ).status,
    ).toBe(200);
    expect(await (await call(admin, `${ADMIN}/shared`)).json()).toMatchObject({
      group: { name: "Renamed by partner", shareProgress: false, shareActivity: true },
    });
    const path = `${ADMIN}/shared/members/profile-me`;
    expect((await call(admin, path, "PATCH", { peerName: " " })).status).toBe(400);
    expect((await call(admin, path, "PATCH", { peerName: "a".repeat(51) })).status).toBe(400);
    expect((await call(admin, path, "PATCH", { peerName: "\0" })).status).toBe(400);
    expect((await call(admin, path, "PATCH", { peerName: "  Chosen name  " })).status).toBe(200);
    const read = () =>
      fixture.sqlite
        .prepare(
          "select peer_name from group_members where group_id = 'shared' and profile_id = 'profile-me'",
        )
        .get()?.peer_name;
    expect(read()).toBe("Chosen name");
    expect((await call(admin, path, "PATCH", { peerName: null })).status).toBe(200);
    expect(read()).toBeNull();
    expect(
      (await call(admin, `${ADMIN}/shared/members/profile-outside`, "PATCH", { peerName: null }))
        .status,
    ).toBe(404);
    const audit = JSON.stringify(
      fixture.sqlite
        .prepare("select action, metadata from audit_logs where target_type = 'group'")
        .all(),
    );
    expect(audit).toContain("group_update");
    const updates = fixture.sqlite
      .prepare("select metadata from audit_logs where action = 'group_update'")
      .all()
      .map((row) => JSON.parse(String(row.metadata)));
    expect(updates).toContainEqual({ renamed: false, shareActivity: true });
    expect(audit).toContain("group_peer_name_update");
    expect(audit).not.toMatch(/Chosen name|@example\.test/);
  });

  it("管理者は連携グループでも記事の投稿を切り替えられ、真偽値以外は拒否する", async () => {
    const detail = async (id: string) =>
      json<{ group: { allowArticles: boolean; shareProgress: boolean } }>(
        await call(admin, `${ADMIN}/${id}`),
      );
    const listed = async () => {
      const body = await json<{ groups: { id: string; allowArticles: boolean }[] }>(
        await call(admin, ADMIN),
      );
      return body.groups.find((group) => group.id === "shared");
    };

    expect((await listed())?.allowArticles).toBe(false);
    expect((await detail("shared")).group.allowArticles).toBe(false);
    expect((await detail("another")).group.allowArticles).toBe(false);

    const created = await call(admin, ADMIN, "POST", {
      name: "No articles",
      allowArticles: true,
    });
    expect(created.status).toBe(201);
    expect(await json(created)).toMatchObject({ group: { allowArticles: false } });

    expect(
      (await call(admin, `${ADMIN}/shared`, "PATCH", { name: "Keep", allowArticles: true })).status,
    ).toBe(403);
    expect((await detail("shared")).group.allowArticles).toBe(false);
    for (const allowArticles of ["true", 1, null]) {
      expect((await call(admin, `${ADMIN}/shared`, "PATCH", { allowArticles })).status).toBe(400);
    }
    expect((await detail("shared")).group.allowArticles).toBe(false);

    expect((await call(admin, `${ADMIN}/shared`, "PATCH", { allowArticles: true })).status).toBe(
      200,
    );
    expect((await listed())?.allowArticles).toBe(true);
    expect((await detail("shared")).group.allowArticles).toBe(true);

    expect(
      (
        await call(admin, `${ADMIN}/another`, "PATCH", {
          shareProgress: false,
          allowArticles: true,
        })
      ).status,
    ).toBe(200);
    expect(await detail("another")).toMatchObject({
      group: { shareProgress: false, allowArticles: true },
    });

    expect((await call(admin, `${ADMIN}/shared`, "PATCH", { allowArticles: false })).status).toBe(
      200,
    );
    expect((await detail("shared")).group.allowArticles).toBe(false);

    const updates = fixture.sqlite
      .prepare("select metadata from audit_logs where action = 'group_update' order by rowid")
      .all()
      .map((row) => JSON.parse(String(row.metadata)));
    expect(updates).toContainEqual({ renamed: false, allowArticles: true });
    expect(updates).toContainEqual({
      renamed: false,
      shareProgress: false,
      allowArticles: true,
    });
    expect(updates).toContainEqual({ renamed: false, allowArticles: false });
  });

  it.each(["another", "shared"])("管理者は %s のメンバーの非表示設定を変更できる", async (id) => {
    const groupPath = `${ADMIN}/${id}`;
    const memberPath = `${groupPath}/members/profile-me`;
    const read = async () => {
      const response = await call(admin, groupPath);
      expect(response.status).toBe(200);
      return json<{
        group: { memberCount: number };
        members: { id: string; peerName: string | null; hidden: boolean }[];
      }>(response);
    };
    const before = await read();
    expect(before.members).toContainEqual(
      expect.objectContaining({ id: "profile-me", peerName: null, hidden: false }),
    );
    for (const body of [
      {},
      { hidden: null },
      { hidden: "true", peerName: "変更しない" },
      { hidden: true, peerName: " " },
    ]) {
      expect((await call(admin, memberPath, "PATCH", body)).status).toBe(400);
    }
    expect(
      (await call(admin, `${groupPath}/members/profile-outside`, "PATCH", { hidden: true })).status,
    ).toBe(404);
    expect(await read()).toEqual(before);
    expect((await call(admin, memberPath, "PATCH", { hidden: true })).status).toBe(200);
    const after = await read();
    expect(after.group.memberCount).toBe(before.group.memberCount);
    expect(after.members).toContainEqual(
      expect.objectContaining({ id: "profile-me", peerName: null, hidden: true }),
    );
    expect((await call(admin, memberPath, "PATCH", { hidden: true })).status).toBe(200);
    const combined = await call(admin, memberPath, "PATCH", {
      peerName: " すばる ",
      hidden: false,
    });
    expect(combined.status).toBe(200);
    expect((await read()).members).toContainEqual(
      expect.objectContaining({ id: "profile-me", peerName: "すばる", hidden: false }),
    );
    const changes = fixture.sqlite
      .prepare(
        "select metadata from audit_logs where action = 'group_member_hidden_update' and target_id = ? order by rowid",
      )
      .all(id)
      .map(({ metadata }) => JSON.parse(String(metadata)));
    expect(changes).toEqual([
      { profileId: "profile-me", hidden: true },
      { profileId: "profile-me", hidden: false },
    ]);
  });

  it("管理者のグループを作成し、両種の概要と詳細を読み、名前変更と削除ができる", async () => {
    await seedStages();
    expect((await call(admin, ADMIN, "POST", { name: " " })).status).toBe(400);
    expect((await call(admin, ADMIN, "POST", { name: "a".repeat(201) })).status).toBe(400);
    const created = await call(admin, ADMIN, "POST", { name: "  New group  " });
    expect(created.status).toBe(201);
    const { group } = await json<{ group: { id: string; name: string } }>(created);
    expect(group.name).toBe("New group");
    expect(
      fixture.sqlite.prepare("select created_by from groups where id = ?").get(group.id)
        ?.created_by,
    ).toBe("profile-admin");
    const list = await call(admin, ADMIN);
    expect(list.status).toBe(200);
    const { groups } = await json<{ groups: (typeof group)[] }>(list);
    expect(groups).toContainEqual(group);
    const filtered = await call(admin, `${ADMIN}?clientId=client`);
    const expected = {
      id: "shared",
      name: "Zoo Group",
      kind: "integration",
      clientName: "Partner",
      key: "term",
      memberCount: 4,
      stageCount: 3,
      shareProgress: true,
      shareActivity: false,
      allowArticles: false,
      updatedAt: new Date(1).toISOString(),
    };
    expect(await filtered.json()).toEqual({ groups: [expected] });
    const detail = await call(admin, `${ADMIN}/shared`);
    const result = await json<{ group: unknown; members: unknown[]; stages: unknown[] }>(detail);
    expect(result.group).toEqual(expected);
    expect(result.members).toContainEqual({
      id: "profile-peer-a",
      displayName: "Secret display name",
      avatarUrl: GOOGLE_AVATAR,
      email: "peer-a@example.test",
      peerName: "Amy",
      hidden: false,
      role: "student",
      externalId: "external-other",
      joinedAt: new Date(1).toISOString(),
    });
    expect(result.stages).toContainEqual({
      id: "stage-a",
      slug: "extra-parent",
      title: "Intro",
      dueAt: null,
      message: null,
    });
    expect(
      (
        await call(admin, `${ADMIN}/${group.id}`, "PATCH", {
          name: " Renamed ",
          shareProgress: true,
        })
      ).status,
    ).toBe(200);
    expect(await (await call(admin, `${ADMIN}/${group.id}`)).json()).toMatchObject({
      group: { name: "Renamed", shareProgress: true },
    });
    expect((await call(admin, `${ADMIN}/${group.id}`, "DELETE")).status).toBe(200);
    expect((await call(admin, `${ADMIN}/${group.id}`)).status).toBe(404);
  });

  it("無効な追加 ID を返し、正常な追加と削除もまとめて拒否する", async () => {
    const path = `${ADMIN}/another/members`;
    const res = await call(admin, path, "PATCH", {
      add: ["profile-outside", "profile-admin", "profile-disabled", "profile-unknown"],
      remove: ["profile-me"],
    });
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({
      invalidIds: ["profile-admin", "profile-disabled", "profile-unknown"],
    });
    const read = () =>
      fixture.sqlite
        .prepare(
          "select profile_id, joined_at from group_members where group_id = 'another' order by profile_id",
        )
        .all();
    expect(read()).toEqual([{ profile_id: "profile-me", joined_at: 1 }]);
    expect((await call(admin, path, "PATCH", { add: Array(101).fill("profile-me") })).status).toBe(
      400,
    );
    expect(
      (
        await call(admin, path, "PATCH", {
          add: [...Array(98).fill("profile-me"), "profile-outside"],
          remove: ["profile-unknown"],
        })
      ).status,
    ).toBe(200);
    expect(read()).toEqual([
      { profile_id: "profile-me", joined_at: 1 },
      { profile_id: "profile-outside", joined_at: expect.any(Number) },
    ]);
    expect((await call(admin, path, "PATCH", { remove: ["profile-me"] })).status).toBe(200);
    expect(read()).toEqual([{ profile_id: "profile-outside", joined_at: expect.any(Number) }]);
  });

  it("無効化中も開始済みの割り当てをメンバーから外すときに引き継ぐ", async () => {
    await seedStages();
    fixture.sqlite.exec(`
      insert into group_members (group_id, profile_id, joined_at) values
        ('another', 'profile-disabled', 1), ('another', 'profile-admin', 1);
      insert into group_stages (group_id, stage_id) values
        ('another', 'stage-a'), ('another', 'stage-b'), ('another', 'stage-z');
    `);
    const db = getDb(env);
    await db.insert(enrollments).values([
      { userId: "profile-disabled", stageId: "stage-a", status: "active" },
      { userId: "profile-disabled", stageId: "stage-b", status: "completed" },
      { userId: "profile-disabled", stageId: "stage-z", status: "expired" },
      { userId: "profile-admin", stageId: "stage-a", status: "active" },
    ]);

    const response = await call(admin, `${ADMIN}/another/members`, "PATCH", {
      remove: ["profile-disabled", "profile-admin"],
    });
    expect(response.status).toBe(200);
    expect(
      await db
        .select({ profileId: stageGrants.profileId, stageId: stageGrants.stageId })
        .from(stageGrants)
        .orderBy(stageGrants.stageId),
    ).toEqual([
      { profileId: "profile-disabled", stageId: "stage-a" },
      { profileId: "profile-disabled", stageId: "stage-b" },
    ]);
  });

  it.each([
    ["members", "PATCH", { add: ["profile-me"] }],
    ["stages", "PUT", { stages: [] }],
  ] as const)("存在するグループの %s に変更がなくても成功する", async (path, method, body) => {
    expect((await call(admin, `${ADMIN}/another/${path}`, method, body)).status).toBe(200);
  });

  it.each([
    ["members", "PATCH", { add: ["profile-outside"], remove: ["profile-me"] }],
    ["stages", "PUT", { stages: [] }],
    ["stages", "PUT", { stages: [{ slug: "extra-parent" }] }],
  ] as const)(
    "書き込みの直前にグループが削除された %s は 404 で監査を残さない",
    async (path, method, body) => {
      await seedStages();
      const originalBatch = fixture.binding.batch.bind(fixture.binding);
      const batch = vi
        .spyOn(fixture.binding, "batch")
        .mockImplementationOnce(async (statements) => {
          fixture.sqlite.exec("delete from groups where id = 'another'");
          return originalBatch(statements);
        });
      try {
        expect((await call(admin, `${ADMIN}/another/${path}`, method, body)).status).toBe(404);
        expect(batch).toHaveBeenCalledOnce();
        expect(fixture.sqlite.prepare("select action from audit_logs").all()).toEqual([]);
      } finally {
        batch.mockRestore();
      }
    },
  );

  it("D1 のバインド上限内で100人を一度に追加できる", async () => {
    addRoster();
    const add = Array.from({ length: 100 }, (_, i) => `roster-${String(i + 1).padStart(3, "0")}`);
    const res = await call(admin, `${ADMIN}/another/members`, "PATCH", { add });
    expect(res.status).toBe(200);
    expect(
      fixture.sqlite
        .prepare("select count(*) n from group_members where group_id = 'another'")
        .get()?.n,
    ).toBe(101);
  });

  it("ステージ設定は連携と同じエラーを返し、日本時間の日付を期限として保存する", async () => {
    await seedStages();
    const path = `${ADMIN}/another/stages`;
    const settings = [
      { slug: "extra-parent", due_at: "2026-11-25", message: "Evidence text" },
      { slug: "extra-child" },
      { slug: "no-prefix" },
    ];
    const valid = await call(admin, path, "PUT", { stages: settings });
    expect(valid.status).toBe(200);
    expect(await valid.json()).toMatchObject({
      stages: [
        { slug: "extra-parent", due_at: "2026-11-25T14:59:59.000Z" },
        { slug: "extra-child" },
        { slug: "no-prefix" },
      ],
    });
    const onlyChild = { stages: [{ slug: "extra-child" }] };
    const invalid = await call(admin, path, "PUT", onlyChild);
    const integrationInvalid = await call(integration, `${INTEGRATION}/stages`, "PUT", onlyChild);
    expect(invalid.status).toBe(400);
    expect(integrationInvalid.status).toBe(400);
    const error = await invalid.json();
    expect(error).toEqual(await integrationInvalid.json());
    expect(error).toMatchObject({
      errors: [{ slug: "extra-parent", code: "parent_not_included" }],
    });
    const bad = await call(admin, path, "PUT", {
      stages: [{ slug: "basic" }, { slug: "extra-child", due_at: "2026-02-30" }],
    });
    expect(bad.status).toBe(400);
    expect(await bad.json()).toMatchObject({
      errors: [
        { slug: "basic", code: "not_granted" },
        { slug: "extra-child", code: "invalid_stage" },
      ],
    });
    expect(
      fixture.sqlite.prepare("select count(*) n from group_stages where group_id = 'another'").get()
        ?.n,
    ).toBe(3);
    const audit = JSON.stringify(
      fixture.sqlite
        .prepare("select metadata from audit_logs where action = 'group_stages_replace'")
        .all(),
    );
    expect(audit).not.toContain("Evidence text");
  });

  it("管理者の進捗は公開オフでもアバターを返し、連携 API とステージとカーソルを共有する", async () => {
    await seedProgress();
    addRoster();
    expect((await call(admin, `${ADMIN}/shared`, "PATCH", { shareProgress: false })).status).toBe(
      200,
    );
    const query = "?stage=extra-parent";
    const staff = await call(admin, `${ADMIN}/shared/progress${query}&at=ignored`);
    const partner = await call(integration, `${INTEGRATION}/progress${query}`);
    expect(staff.status).toBe(200);
    expect(partner.status).toBe(200);
    const withAvatars = (page: IntegrationProgress): AdminGroupProgress => ({
      ...page,
      members: page.members.map((member) => ({
        ...member,
        avatarUrl: member.id === "profile-peer-a" ? GOOGLE_AVATAR : null,
      })),
    });
    const page = await json<IntegrationProgress>(partner);
    expect(page.members.every((member) => !("avatarUrl" in member))).toBe(true);
    expect(await staff.json()).toEqual(withAvatars(page));
    expect(page.hasMore).toBe(true);
    expect(page.members).toHaveLength(200);
    expect(page.members[0]?.stages.map((stage) => stage.slug)).toEqual(["extra-parent"]);
    expect(page.next).not.toBeNull();
    const cursor = `&cursor=${encodeURIComponent(page.next ?? "")}`;
    const staffNext = await call(admin, `${ADMIN}/shared/progress${query}${cursor}`);
    const partnerNext = await call(integration, `${INTEGRATION}/progress${query}${cursor}`);
    expect(staffNext.status).toBe(200);
    expect(await staffNext.json()).toEqual(
      withAvatars(await json<IntegrationProgress>(partnerNext)),
    );
  });
});
