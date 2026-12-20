import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import type { TaskBundleResponse, TaskSummary } from "@stella/shared/tasks/catalog";
import { submissionFixture } from "@stella/shared/testing/task-submission";
import { starterCodeHash } from "@stella/shared/tasks/starter-code";
import { getDb } from "../db/client.js";
import {
  enrollments,
  profiles,
  sections,
  stages,
  submissions,
  taskProgress,
  taskPrivate,
  taskRevisions,
  tasks,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { submissionsRoute } from "./submissions.js";
import { tasksRoute } from "./tasks.js";

const PRIVATE_MARKER = "PRIVATE_SOLUTION_MARKER_31";
const encode = (text: string) => Buffer.from(text).toString("base64");

describe("課題の配布 API (実 SQLite)", () => {
  let database: ReturnType<typeof sqliteD1>;
  let env: Env;
  let db: ReturnType<typeof getDb>;
  let fixture: Awaited<ReturnType<typeof submissionFixture>>;
  let token: string;
  let otherToken: string;
  beforeEach(async () => {
    database = sqliteD1();
    env = {
      DB: database.binding,
      AUTH_JWT_SECRET: "test-secret",
      SUBMISSIONS_BUCKET: {
        put: vi.fn(async () => undefined),
        delete: vi.fn(async () => undefined),
      },
    } as unknown as Env;
    db = getDb(env);
    fixture = await submissionFixture();
    await db.batch([
      db.insert(tenants).values([{ id: "ses", name: "テスト" }]),
      db.insert(profiles).values([
        { id: "learner", displayName: "受講者", role: "student" },
        { id: "outsider", displayName: "未受講の受講者", role: "student" },
      ]),
      db.insert(stages).values({
        id: "stage",
        slug: "dev-env-basics",
        title: "開発環境",
        format: 2,
        status: "published",
      }),
      db.insert(sections).values({ id: "unit", stageId: "stage", title: "入口" }),
      db.insert(enrollments).values({ userId: "learner", stageId: "stage", status: "active" }),
      db.insert(tasks).values({
        id: fixture.input.taskId,
        sectionId: "unit",
        title: "課題",
        kind: "basic",
        pattern: "page",
        skills: { uses: [], assesses: ["html"] },
        estimatedMinutes: 10,
        order: 0,
        contentHash: fixture.bundle.contentHash,
        definition: JSON.stringify({
          submit: { explanation: false, debuggingRecord: false },
          skills: { assesses: ["html"] },
        }),
        bundle: JSON.stringify(fixture.bundle),
      }),
      db.insert(taskRevisions).values({
        taskId: fixture.input.taskId,
        contentHash: fixture.bundle.contentHash,
        definition: JSON.stringify({
          submit: { explanation: false, debuggingRecord: false },
          skills: { assesses: ["html"] },
        }),
        bundle: JSON.stringify(fixture.bundle),
      }),
      db.insert(taskPrivate).values({
        taskId: fixture.input.taskId,
        files: JSON.stringify({
          "solution/index.html": encode(PRIVATE_MARKER),
          "explanation.md": encode(PRIVATE_MARKER),
          "review.md": encode(PRIVATE_MARKER),
          "variants/a/index.html": encode(PRIVATE_MARKER),
        }),
      }),
    ]);
    token = await signAccessToken("test-secret", "learner", "learner@example.com");
    otherToken = await signAccessToken("test-secret", "outsider", "outsider@example.com");
  });
  afterEach(() => database.sqlite.close());

  const app = () => mountTestApp(env, tasksRoute, submissionsRoute).app;
  const bundleOf = (as = token, extension: string | null = "0.19.0") =>
    request(
      app(),
      env,
      `/api/tasks/bundle?${new URLSearchParams({
        taskId: fixture.input.taskId,
        ...(extension === null ? {} : { extension }),
      })}`,
      {
        token: as,
      },
    );
  const revisionFiles = (
    contentHash = fixture.bundle.contentHash,
    as = token,
    extension: string | null = "0.19.0",
  ) =>
    request(
      app(),
      env,
      `/api/tasks/revision-files?${new URLSearchParams({
        taskId: fixture.input.taskId,
        contentHash,
        ...(extension === null ? {} : { extension }),
      })}`,
      { token: as },
    );
  const useTypeScriptBundle = async () => {
    const { bundle } = await submissionFixture({
      runner: "ts-test",
      submit: { files: ["src/**/*.ts"] },
      protected: [
        "package.json",
        "package-lock.json",
        "tsconfig.json",
        "eslint.config.js",
        "vitest.config.js",
        "tests/**",
      ],
      checks: { lint: true, format: false },
    });
    await db
      .update(tasks)
      .set({ bundle: JSON.stringify(bundle) })
      .where(eq(tasks.id, fixture.input.taskId));
    return bundle;
  };
  it("図は受講者が指定した問題からだけ取得でき、一覧と旧拡張には配らない", async () => {
    const png =
      "iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/qH1jAAAAEklEQVR4AWP8DwQMSICJAQ0AAH3oBACtexrhAAAAAElFTkSuQmCC";
    const sha256 = createHash("sha256").update(Buffer.from(png, "base64")).digest("hex");
    const figure = { offset: 0, alt: "注文の数", sha256 };
    const problem = {
      id: "q01",
      folder: true,
      statement: "確かめる",
      title: "注文",
      figures: [figure],
    };
    const taskId = fixture.input.taskId;
    const manifest = {
      ...fixture.bundle.manifest,
      runner: "db",
      problems: [problem, { id: "q02", folder: true, title: "集計", statement: "件数" }],
      protected: ["tests/**"],
      submit: { files: ["src/*/answer.sql"] },
    };
    const files = {
      [`problem-media/${sha256}.png`]: png,
      ".stella/task.json": encode(JSON.stringify(manifest)),
    };
    const bundle = { ...fixture.bundle, manifest, files };
    const entry = { bundle: JSON.stringify(bundle), definition: JSON.stringify(manifest) };
    await db.update(tasks).set(entry).where(eq(tasks.id, taskId));
    await db.update(taskRevisions).set(entry).where(eq(taskRevisions.taskId, taskId));
    const image = (problemId: string, hash = sha256, as = token) =>
      request(
        app(),
        env,
        `/api/tasks/problem-figure?${new URLSearchParams({ taskId, problemId, sha256: hash })}`,
        { token: as },
      );
    const summary = await request(app(), env, "/api/tasks/for-stage/stage", { token });
    expect(summary.status).toBe(200);
    const body = await summary.text();
    expect(body).toContain(sha256);
    expect(body).not.toContain(png);
    expect(body).not.toContain(PRIVATE_MARKER);
    const response = await image("q01");
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
    expect(await response.json()).toEqual({ png });
    expect((await image("q01", sha256, otherToken)).status).toBe(404);
    expect((await image("q02")).status).toBe(404);
    expect((await image("q01", "../private")).status).toBe(404);
    expect((await image("q01", "f".repeat(64))).status).toBe(404);
    expect((await bundleOf(token, "0.22.0")).status).toBe(426);
    expect((await revisionFiles(bundle.contentHash, token, "0.22.0")).status).toBe(426);
    expect((await bundleOf(token, "0.23.0")).status).toBe(200);
    expect((await revisionFiles(bundle.contentHash, token, "0.23.0")).status).toBe(200);
    files[`problem-media/${sha256}.png`] = encode(PRIVATE_MARKER);
    await db
      .update(tasks)
      .set({ bundle: JSON.stringify(bundle) })
      .where(eq(tasks.id, taskId));
    expect((await image("q01")).status).toBe(404);
  });
  it("配布は公開ファイルだけで、private/ の素材を返さない", async () => {
    const response = await bundleOf();
    expect(response.status, await response.clone().text()).toBe(200);
    const body = await json<TaskBundleResponse>(response);
    expect(Object.keys(body.bundle.files).sort()).toEqual(
      [".stella/task.json", "src/page.html", "tests/page.checks.json"].sort(),
    );
    expect(JSON.stringify(body)).not.toContain(PRIVATE_MARKER);
    expect(JSON.stringify(body)).not.toContain(encode(PRIVATE_MARKER));
  });

  it("指定した過去のバージョンから公開ファイルのハッシュだけを返す", async () => {
    const legacyHash = "b".repeat(64);
    const legacyFiles = { ...fixture.bundle.files, "README.md": encode("\ufeff過去の課題文\r\n") };
    await db.insert(taskRevisions).values({
      taskId: fixture.input.taskId,
      contentHash: legacyHash,
      definition: JSON.stringify(fixture.bundle.manifest),
      bundle: JSON.stringify({ ...fixture.bundle, contentHash: legacyHash, files: legacyFiles }),
    });
    const response = await revisionFiles(legacyHash);
    expect(response.status, await response.clone().text()).toBe(200);
    const body = await json<{ files: Record<string, string>; codeHashes: Record<string, string> }>(
      response,
    );
    expect(Object.keys(body)).toEqual(["files", "codeHashes"]);
    expect(Object.keys(body.files).sort()).toEqual(Object.keys(legacyFiles).sort());
    const index = Uint8Array.from(atob(fixture.bundle.files["src/page.html"]), (ch) =>
      ch.charCodeAt(0),
    );
    expect(body.codeHashes["src/page.html"]).toBe(await starterCodeHash(index, "src/page.html"));
    expect(body.codeHashes).not.toHaveProperty("tests/page.checks.json");
    expect(body.files["README.md"]).toBe(
      createHash("sha256").update("過去の課題文\n").digest("hex"),
    );
    expect(JSON.stringify(body)).not.toMatch(/private|hints.md|PRIVATE/);
  });

  it("問題形式より前の配布記録はハッシュの照合だけに使える", async () => {
    const legacyHash = "b".repeat(64);
    const { problems: _problems, ...manifest } = fixture.bundle.manifest;
    const files = { ...fixture.bundle.files, "README.md": encode("過去の課題文") };
    const bundle = JSON.stringify({ manifest, files, contentHash: legacyHash });
    await db.insert(taskRevisions).values({
      taskId: fixture.input.taskId,
      contentHash: legacyHash,
      definition: JSON.stringify(manifest),
      bundle,
    });
    const response = await revisionFiles(legacyHash, token, "0.18.0");
    expect(response.status, await response.clone().text()).toBe(200);
    const body = await json<{ files: Record<string, string>; codeHashes: Record<string, string> }>(
      response,
    );
    expect(Object.keys(body.files).sort()).toEqual(Object.keys(files).sort());
    expect(Object.keys(body.codeHashes)).toEqual(["src/page.html"]);
    await db.update(tasks).set({ bundle }).where(eq(tasks.id, fixture.input.taskId));
    expect((await bundleOf()).status).toBeGreaterThanOrEqual(400);
  });

  it("参照できない課題と存在しないバージョンのハッシュ一覧は 404", async () => {
    expect((await revisionFiles(fixture.bundle.contentHash, otherToken)).status).toBe(404);
    expect((await revisionFiles("f".repeat(64))).status).toBe(404);
  });

  it("ハッシュ一覧は指定された履歴に README がなければ 0.12.0 を要求する", async () => {
    const current = await useTypeScriptBundle();
    const contentHash = "b".repeat(64);
    const { "README.md": _readme, ...files } = current.files;
    await db.insert(taskRevisions).values({
      taskId: fixture.input.taskId,
      contentHash,
      definition: JSON.stringify(current.manifest),
      bundle: JSON.stringify({ ...current, contentHash, files }),
    });
    const outdated = await revisionFiles(contentHash, token, "0.11.2");
    expect(outdated.status).toBe(426);
    expect(await outdated.json()).toEqual({ error: expect.stringContaining("0.12.0") });
    const supported = await revisionFiles(contentHash, token, "0.12.0");
    expect(supported.status).toBe(200);
    expect(Object.keys((await json<{ files: Record<string, string> }>(supported)).files)).toEqual(
      Object.keys(files),
    );
    expect((await revisionFiles()).status).toBe(200);
  });

  it.each(["private/solution/index.html", "hints.md"])(
    "履歴に %s が混ざっていたらハッシュも返さない",
    async (rel) => {
      await db
        .update(taskRevisions)
        .set({
          bundle: JSON.stringify({
            ...fixture.bundle,
            files: { ...fixture.bundle.files, [rel]: encode(PRIVATE_MARKER) },
          }),
        })
        .where(eq(taskRevisions.taskId, fixture.input.taskId));
      const response = await revisionFiles();
      expect(response.status).toBeGreaterThanOrEqual(400);
      expect(await response.text()).not.toContain(rel);
    },
  );

  it("ts-test の問題は版を申告しない拡張に更新を案内する", async () => {
    await useTypeScriptBundle();
    const response = await bundleOf(token, null);
    expect(response.status).toBe(426);
    const body = await json<{ error: string }>(response);
    expect(body.error).toContain("0.12.0");
    expect(body.error).toContain("更新してください");
    expect(body.error).toContain("拡張機能ビュー");
    expect(body.error).toContain("VS Code で開く");
    expect(Object.keys(body)).toEqual(["error"]);
  });

  it("problems のない定義は配布できない", async () => {
    const { problems: _problems, ...manifest } = fixture.bundle.manifest;
    await db.update(tasks).set({ bundle: JSON.stringify({ ...fixture.bundle, manifest }) });
    expect((await bundleOf()).status).toBeGreaterThanOrEqual(400);
  });

  it("README のない問題つきの通常配布物には 0.12.0 を要求する", async () => {
    const bundle = await useTypeScriptBundle();
    const outdated = await bundleOf(token, "0.11.2");
    expect(outdated.status).toBe(426);
    expect(await outdated.json()).toEqual({ error: expect.stringContaining("0.12.0") });
    const supported = await bundleOf(token, "0.12.0");
    expect(supported.status).toBe(200);
    expect(await json<TaskBundleResponse>(supported)).toEqual({ bundle });
  });

  it("版の要件がある課題もアクセスできない受講者には 404 を返す", async () => {
    await useTypeScriptBundle();
    const response = await bundleOf(otherToken);
    expect(response.status).toBe(404);
    expect(await json<{ error: string }>(response)).toEqual({ error: "task not found" });
  });

  it("課題一覧は課題文のレッスンを返し、定義・配布物・private/ を返さない", async () => {
    await db
      .update(tasks)
      .set({ lessonId: "task-readme" })
      .where(eq(tasks.id, fixture.input.taskId));
    const response = await request(app(), env, "/api/tasks/for-stage/stage", { token });
    expect(response.status, await response.clone().text()).toBe(200);
    const body = await json<{ tasks: TaskSummary[] }>(response);
    expect(body.tasks).toMatchObject([{ id: fixture.input.taskId, lessonId: "task-readme" }]);
    expect(JSON.stringify(body)).not.toMatch(/bundle|definition|PRIVATE|files/);
  });

  it("bundle に private/ が紛れ込んでいても配らない", async () => {
    await db
      .update(tasks)
      .set({
        bundle: JSON.stringify({
          ...fixture.bundle,
          files: { ...fixture.bundle.files, "private/solution/index.html": encode(PRIVATE_MARKER) },
        }),
      })
      .where(eq(tasks.id, fixture.input.taskId));
    const response = await bundleOf();
    expect(response.status).toBeGreaterThanOrEqual(400);
    expect(await response.text()).not.toContain(encode(PRIVATE_MARKER));
  });

  it("受講していない受講者には配布もレビューの状態も 404", async () => {
    expect((await bundleOf(otherToken)).status).toBe(404);
    expect(
      (
        await request(app(), env, `/api/tasks/review-status?taskId=${fixture.input.taskId}`, {
          token: otherToken,
        })
      ).status,
    ).toBe(404);
  });

  it("レビューの状態と本人の最新の提出だけを返す", async () => {
    const taskId = fixture.input.taskId;
    const contentHash = fixture.bundle.contentHash;
    await db
      .insert(taskProgress)
      .values({ userId: "learner", taskId, status: "resubmit", contentHash });
    await db.insert(submissions).values([
      {
        id: "own",
        studentId: "learner",
        taskId,
        attempt: 1,
        stageTitle: "ステージ",
        assignmentTitle: "課題",
        code: "",
        submittedAt: new Date(1000),
      },
      {
        id: "peer",
        studentId: "outsider",
        taskId,
        attempt: 2,
        stageTitle: "ステージ",
        assignmentTitle: "課題",
        code: "",
        submittedAt: new Date(2000),
      },
    ]);
    const response = await request(app(), env, `/api/tasks/review-status?taskId=${taskId}`, {
      token,
    });
    expect(response.status).toBe(200);
    expect(await json(response)).toEqual({ status: "resubmit", latestSubmission: { id: "own" } });
  });

  it.each([
    ["GET", "/api/tasks/help"],
    ["POST", "/api/tasks/help/open"],
    ["POST", "/api/tasks/fixed-start"],
  ])("廃止したルート %s %s は旧拡張に 410 を返す", async (method, path) => {
    const response = await request(app(), env, path, { method: method as "GET" | "POST", token });
    expect(response.status).toBe(410);
    expect(await json(response)).toMatchObject({ error: expect.stringContaining("終了") });
  });
});
