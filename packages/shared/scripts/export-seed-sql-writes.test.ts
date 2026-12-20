import { createHash } from "node:crypto";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import type { buildContentManifest } from "@stella/content";

import {
  chunkStatements,
  MAX_CHUNK_BYTES,
  splitSqlStatements,
} from "../../../apps/api/scripts/lib/d1-remote.js";
import { problemFingerprints } from "../src/tasks/problems.js";
import { videoKeys, videoManifestKey } from "../../content/src/material-video.js";

/**
 * seed を流し直したときに D1 へ書く行数。
 *
 * D1 は書き直した行を (内容が同じでも) 書き込み行数に数え、無料枠は 1 日 10 万行。
 * 2026-10-06 に、教材が変わるたびに全行を書き直す seed で本番のデプロイが止まった。
 * ここでは全 migration を当てた DB に seed を流し、
 *
 *   - 同じ seed をもう一度流すと 1 行も書かない
 *   - 教材を 1 か所変えると、その行だけを書く
 *
 * を確かめる。seed-d1 と同じ分割で 1 文ずつ流し、文ごとに total_changes() の差を取る
 * (D1 の rows_written も文ごと)。
 * 検証用 fixture (profiles / enrollments / submissions) を含む local の seed で見る
 * (本番の CONTENT_ONLY はその部分集合)。
 */

type Manifest = ReturnType<typeof buildContentManifest>;

const fixture = vi.hoisted(() => ({ manifest: undefined as Manifest | undefined }));

vi.mock("@stella/content", async (importOriginal) => {
  const real = await importOriginal<typeof import("@stella/content")>();
  return {
    ...real,
    buildContentManifest: (...args: Parameters<typeof real.buildContentManifest>) =>
      args.length === 0 && fixture.manifest ? fixture.manifest : real.buildContentManifest(...args),
  };
});

function stableUuid(key: string): string {
  const bytes = Uint8Array.from(createHash("sha1").update(key).digest().subarray(0, 16));
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x50;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = Buffer.from(bytes).toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const COURSE = "dev-env-basics";
const LESSON = "0-1-1";
const QUIZ_LESSON = "quiz-0-1";
const CLAUDE_TASK_ID = "claude-developer-foundations/m2-messages-api/messages-api";
const VIDEO_SCENES = [{ id: "intro", startSec: 2.6, durationSec: 3.125, hash: "0123456789abcdef" }];

const manifestDir = mkdtempSync(join(tmpdir(), "stella-seed-writes-"));
afterAll(() => {
  rmSync(manifestDir, { recursive: true, force: true });
});

let baseManifest: Promise<Manifest> | undefined;
const sqlCache = new Map<string, string>();
// 各ケースは画像を含む全教材の別の版を作る。分割済みの各文も元のSQLを参照するので
// 比較に使う直近の版だけを保持し、終了したケースの教材を解放できるようにする。
let lastSplit: { sql: string; statements: readonly string[] } | undefined;

function splitSql(sql: string): readonly string[] {
  if (lastSplit?.sql === sql) return lastSplit.statements;
  const statements = splitSqlStatements(sql);
  lastSplit = { sql, statements };
  return statements;
}

/** seed の SQL を同じプロセスで組み立てる。`mutate` で教材 (manifest) を書き換えられる。 */
async function exportSql(
  mutate?: (manifest: Manifest) => void,
  videoPath?: string,
  contentOnly = false,
): Promise<string> {
  baseManifest ??= vi
    .importActual<typeof import("@stella/content")>("@stella/content")
    .then((real) => real.buildContentManifest());
  const manifest = structuredClone(await baseManifest);
  // 教材を変えずに値を読み取る mutate も、キャッシュの照合前に毎回呼ぶ。
  mutate?.(manifest);
  const hash = createHash("sha256")
    .update(JSON.stringify(manifest))
    .update(contentOnly ? "1" : "0")
    .update(videoPath ? "1" : "0");
  if (videoPath) hash.update(readFileSync(videoPath));
  const key = hash.digest("hex");
  const cached = sqlCache.get(key);
  if (cached !== undefined) return cached;

  fixture.manifest = manifest;
  vi.stubEnv("DIALECT", "sqlite");
  vi.stubEnv("CONTENT_ONLY", contentOnly ? "1" : "0");
  if (videoPath) vi.stubEnv("VIDEO_MANIFEST", videoPath);
  else vi.stubEnv("VIDEO_MANIFEST", "");
  const logs: string[] = [];
  const spy = vi.spyOn(console, "log").mockImplementation((s) => {
    logs.push(String(s));
  });
  try {
    vi.resetModules();
    await import("./export-seed-sql.js");
  } finally {
    spy.mockRestore();
    vi.unstubAllEnvs();
    fixture.manifest = undefined;
  }
  const sql = logs.join("\n");
  if (sqlCache.size >= 2) {
    const oldest = sqlCache.keys().next();
    if (!oldest.done) sqlCache.delete(oldest.value);
  }
  sqlCache.set(key, sql);
  return sql;
}

function migratedDb(): DatabaseSync {
  const migrations = fileURLToPath(new URL("../../../apps/api/drizzle", import.meta.url));
  const db = new DatabaseSync(":memory:");
  db.exec("pragma foreign_keys = off");
  for (const name of readdirSync(migrations)
    .filter((n) => n.endsWith(".sql"))
    .sort()) {
    db.exec(readFileSync(join(migrations, name), "utf8"));
  }
  db.exec("pragma foreign_keys = on");
  return db;
}

/** 書いた文を `表:id` (insert) か文の頭 (update / delete) で表す。 */
function describeStatement(statement: string): string {
  const insert = /^insert into (\w+) \([^)]*\) (?:values \(|select )'([^']*)'/.exec(statement);
  if (insert) return `${insert[1]}:${insert[2]}`;
  const questionUpdate = /^update quiz_questions set updated_at = .+? where id = '([^']+)'/.exec(
    statement,
  );
  return questionUpdate ? `quiz_questions:${questionUpdate[1]}` : statement.slice(0, 160);
}

/** seed-d1 と同じ分割で 1 文ずつ流し、行を書いた文と行数を返す。 */
function apply(db: DatabaseSync, sql: string | readonly string[]): Record<string, number> {
  const changes = db.prepare("select total_changes() as n");
  const totalChanges = () => Number((changes.get() as { n: number }).n);
  const writes: Record<string, number> = {};
  let before = totalChanges();
  for (const statement of typeof sql === "string" ? splitSql(sql) : sql) {
    db.exec(statement);
    const after = totalChanges();
    const rows = after - before;
    before = after;
    if (rows > 0) {
      const key = describeStatement(statement);
      writes[key] = (writes[key] ?? 0) + rows;
    }
  }
  return writes;
}

/** 1 回の apply は全教材の seed を 1 文ずつ流すので、教材の量に比例して時間がかかる。Windows や負荷の高い CI でも落ちない上限。 */
const SEED_TIMEOUT = 120_000;

const total = (writes: Record<string, number>) =>
  Object.values(writes).reduce((sum, rows) => sum + rows, 0);

describe("seed の書き込み行数", () => {
  it(
    "課題と問題の手がかりだけを書き、変更と削除を反映する",
    async () => {
      const db = migratedDb();
      const taskId = "devlab-ts-ch01/u01-let-const/q01";
      const problemId = "q01-01-add-tax";
      const first = { problemId: "", position: 0, stageId: COURSE, lessonId: LESSON };
      const second = { ...first, position: 1, lessonId: "0-1-2" };
      const problem = { problemId, position: 0, stageId: "devlab-ts-ch01", lessonId: "1-2-1" };
      const sqlFor = (refs: NonNullable<Manifest["tasks"][number]["refs"]>) =>
        exportSql((manifest) => {
          const task = manifest.tasks.find((row) => row.definition.id === taskId);
          if (!task) throw new Error(`課題がありません: ${taskId}`);
          task.refs = refs;
          task.definition.refs = refs
            .filter((ref) => ref.problemId === "")
            .map((ref) => `${ref.stageId}:${ref.lessonId}`);
        });
      const read = () =>
        db
          .prepare(
            "select problem_id, position, lesson_id from task_refs where task_id = ? order by problem_id, position",
          )
          .all(taskId);

      try {
        apply(db, await exportSql());
        const full = await sqlFor([first, second, problem]);
        expect(apply(db, full)).toEqual({ [`task_refs:${taskId}`]: 3 });
        const firstId = stableUuid(`lesson:ses:${COURSE}:${LESSON}`);
        const secondId = stableUuid(`lesson:ses:${COURSE}:${second.lessonId}`);
        expect(read()).toEqual([
          { problem_id: "", position: 0, lesson_id: firstId },
          { problem_id: "", position: 1, lesson_id: secondId },
          {
            problem_id: problemId,
            position: 0,
            lesson_id: stableUuid("lesson:ses:devlab-ts-ch01:1-2-1@r2"),
          },
        ]);
        expect(apply(db, full)).toEqual({});

        const reduced = await sqlFor([{ ...second, position: 0 }]);
        expect(total(apply(db, reduced))).toBe(3);
        expect(read()).toEqual([{ problem_id: "", position: 0, lesson_id: secondId }]);
        expect(apply(db, reduced)).toEqual({});

        expect(total(apply(db, await sqlFor([])))).toBe(1);
        expect(read()).toEqual([]);
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "開発ラボG の旧単元を除去しても提出履歴を保持し、未登録の新課題に問題結果を移す",
    async () => {
      const db = migratedDb();
      const from = "devlab-ts-ch01/u99-problems/chapter";
      const to = "devlab-ts-ch01/u01-let-const/q01";
      try {
        const sql = await exportSql();
        apply(db, sql);
        const revision = db.prepare(
          "select r.content_hash, r.bundle, r.definition, r.problem_hashes from task_revisions r join tasks t on t.id = r.task_id and t.content_hash = r.content_hash where t.id = ?",
        );
        const destination = revision.get(to) as {
          content_hash: string;
          bundle: string;
          definition: string;
          problem_hashes: string;
        };
        const bundle = JSON.parse(destination.bundle);
        const fingerprints = await problemFingerprints(
          { ...bundle.manifest, problems: JSON.parse(destination.definition).problems },
          bundle.files,
        );
        expect(fingerprints["q01-01-add-tax"]).toMatch(/^[0-9a-f]{64}$/);
        expect(JSON.parse(destination.problem_hashes)).toEqual({
          version: 3,
          hashes: fingerprints,
        });
        db.prepare("delete from tasks where id = ?").run(to);
        db.prepare(
          `insert into sections (id, stage_id, title, "order", created_at) values ('old-unit', ?, '章の課題', 99, 1)`,
        ).run(stableUuid("course:ses:devlab-ts-ch01"));
        db.exec(`
          insert into lessons (id, section_id, title, type, created_at, updated_at)
          values ('old-lesson', 'old-unit', '章の課題', 'text', 1, 1);
          insert into tasks (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle, lesson_id)
          values ('${from}', 'old-unit', '章の課題', 'practice', 'build', '[]', 1, 0, 'old-hash', '{}', '{}', 'old-lesson');
          insert into task_problem_results (user_id, task_id, problem_id, content_hash, path, code, sha256, first_passed_at, updated_at)
          values ('seed-learner', '${from}', 'q01-01-add-tax', 'old-hash', 'src/q01-01-add-tax.ts', 'answer', 'sha', 1, 2);
          insert into submissions (id, tenant_id, student_id, lesson_id, task_id, stage_title, assignment_title, code, submitted_at)
          values ('old-submission', 'ses', 'seed-learner', 'old-lesson', '${from}', '開発ラボG', '章の課題', 'answer', 2);
        `);
        const originalResults = db.prepare("select * from task_problem_results where task_id = ?");
        const submission = db.prepare("select * from submissions where id = 'old-submission'");
        const original = originalResults.get(from);
        const submissionBefore = submission.get();

        apply(db, sql);
        expect(db.prepare("select id from sections where id = 'old-unit'").get()).toBeUndefined();
        expect(db.prepare("select active, content_hash from tasks where id = ?").get(from)).toEqual(
          { active: 0, content_hash: "old-hash" },
        );
        expect(originalResults.get(from)).toBeUndefined();
        expect(originalResults.get(to)).toEqual({
          ...original,
          task_id: to,
          content_hash: destination?.content_hash,
        });
        expect(submission.get()).toEqual(submissionBefore);
        expect(
          db.prepare("select status, content_hash from task_progress where task_id = ?").get(to),
        ).toEqual({ status: "local-passed", content_hash: destination?.content_hash });
        expect(revision.get(to)?.problem_hashes).toBe(destination.problem_hashes);
        expect(apply(db, sql)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "動画 manifest を反映し、同一 seed は書かず、未指定は保持し、台本削除で解除する",
    async () => {
      const db = migratedDb();
      const file = join(manifestDir, "video-manifest.json");
      const path = `lesson-video/ses/${COURSE}/${LESSON}/hash.mp4`;
      const otherStage = "devlab-ts-ch00";
      const otherVideo = videoKeys(otherStage, LESSON, "other");
      writeFileSync(
        file,
        JSON.stringify({
          [videoManifestKey(COURSE, LESSON)]: {
            video: path,
            captions: path.replace(".mp4", ".vtt"),
            poster: path.replace(".mp4", ".jpg"),
            durationSec: 30,
            scenes: VIDEO_SCENES,
          },
          [videoManifestKey(otherStage, LESSON)]: { ...otherVideo, durationSec: 30 },
        }),
      );
      const narrated = (manifest: Manifest) => {
        const lesson = manifest.stages
          .find((s) => s.id === COURSE)
          ?.sections?.flatMap((s) => s.lessons)
          .find((l) => l.id === LESSON);
        if (!lesson) throw new Error("lesson missing");
        lesson.hasNarration = true;
      };
      const withoutNarration = (manifest: Manifest) => {
        const lesson = manifest.stages
          .find((s) => s.id === COURSE)
          ?.sections?.flatMap((s) => s.lessons)
          .find((l) => l.id === LESSON);
        if (!lesson) throw new Error("lesson missing");
        lesson.hasNarration = false;
      };
      const id = stableUuid(`lesson:ses:${COURSE}:${LESSON}`);
      const current = () =>
        db.prepare("select video_path, video_scenes from lessons where id = ?").get(id);
      const published = { video_path: path, video_scenes: JSON.stringify(VIDEO_SCENES) };
      try {
        const withVideo = await exportSql(narrated, file);
        apply(db, withVideo);
        expect(current()).toEqual(published);
        expect(
          db
            .prepare("select video_path, video_scenes from lessons where id = ?")
            .get(stableUuid(`lesson:ses:${otherStage}:${LESSON}`)),
        ).toEqual({ video_path: otherVideo.video, video_scenes: null });
        expect(apply(db, withVideo)).toEqual({});
        const withoutManifest = await exportSql(narrated);
        expect(apply(db, withoutManifest)).toEqual({});
        expect(current()).toEqual(published);
        // 空の manifest も、対象を絞った sync で対象外の動画を消さない。
        writeFileSync(file, "{}");
        expect(apply(db, await exportSql(narrated, file))).toEqual({});
        expect(current()).toEqual(published);
        writeFileSync(file, JSON.stringify({ [LESSON]: videoKeys(COURSE, LESSON, "legacy") }));
        expect(apply(db, await exportSql(narrated, file))).toEqual({});
        const removed = await exportSql(withoutNarration);
        expect(total(apply(db, removed))).toBe(1);
        expect(current()).toEqual({ video_path: null, video_scenes: null });
        expect(apply(db, removed)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  const videoLessonId = stableUuid(`lesson:ses:${COURSE}:${LESSON}`);
  const successfulVideoPath = `lesson-video/ses/${COURSE}/${LESSON}/new.mp4`;
  const withVideoLesson =
    (hasNarration: boolean, type: "slides" | "text" = "slides") =>
    (manifest: Manifest) => {
      const lesson = manifest.stages
        .find((s) => s.id === COURSE)
        ?.sections?.flatMap((s) => s.lessons)
        .find((l) => l.id === LESSON);
      if (!lesson) throw new Error("lesson missing");
      lesson.hasNarration = hasNarration;
      lesson.type = type;
    };
  const readVideoLesson = (db: DatabaseSync) =>
    db
      .prepare("select video_path, video_issue, video_scenes from lessons where id = ?")
      .get(videoLessonId);
  function writeSuccessfulVideoManifest(): string {
    const file = join(manifestDir, "video-success-manifest.json");
    writeFileSync(
      file,
      JSON.stringify({
        [videoManifestKey(COURSE, LESSON)]: {
          video: successfulVideoPath,
          captions: "c.vtt",
          poster: "p.jpg",
          durationSec: 30,
        },
      }),
    );
    return file;
  }

  it(
    "動画の成功で理由を消し、失敗は動画を残して理由だけ書き、未実行と別ステージは保持する",
    async () => {
      const db = migratedDb();
      const file = join(manifestDir, "video-issue-manifest.json");
      const current = () => readVideoLesson(db);
      const failedWithPreviousVideo = {
        video_path: "old.mp4",
        video_issue: "読み上げの失敗 '理由'",
        video_scenes: JSON.stringify(VIDEO_SCENES),
      };
      try {
        writeFileSync(
          file,
          JSON.stringify({
            [videoManifestKey(COURSE, LESSON)]: {
              stageSlug: COURSE,
              error: "読み上げの失敗 '理由'",
            },
          }),
        );
        const failed = await exportSql(withVideoLesson(true), file);
        apply(db, failed);
        expect(current()).toEqual({
          video_path: null,
          video_issue: "読み上げの失敗 '理由'",
          video_scenes: null,
        });
        expect(apply(db, failed)).toEqual({});
        db.prepare(
          "update lessons set video_path = 'old.mp4', video_issue = '前の理由', video_scenes = ? where id = ?",
        ).run(JSON.stringify(VIDEO_SCENES), videoLessonId);
        expect(total(apply(db, failed))).toBe(1);
        expect(current()).toEqual(failedWithPreviousVideo);
        expect(apply(db, failed)).toEqual({});
        expect(apply(db, await exportSql(withVideoLesson(true)))).toEqual({});
        for (const entry of [
          undefined,
          { stageSlug: "another-stage", error: "別の理由" },
          { video: "lesson-video/ses/another-stage/other/hash.mp4" },
        ]) {
          writeFileSync(
            file,
            JSON.stringify(entry ? { [videoManifestKey(COURSE, LESSON)]: entry } : {}),
          );
          expect(apply(db, await exportSql(withVideoLesson(true), file))).toEqual({});
          expect(current()).toEqual(failedWithPreviousVideo);
        }
        const succeeded = await exportSql(withVideoLesson(true), writeSuccessfulVideoManifest());
        expect(total(apply(db, succeeded))).toBe(1);
        expect(current()).toEqual({
          video_path: successfulVideoPath,
          video_issue: null,
          video_scenes: null,
        });
        expect(apply(db, succeeded)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "台本を削除するか本文に変更すると、動画と失敗理由を消す",
    async () => {
      const db = migratedDb();
      try {
        const file = writeSuccessfulVideoManifest();
        const succeeded = await exportSql(withVideoLesson(true), file);
        apply(db, succeeded);
        for (const change of [withVideoLesson(false), withVideoLesson(true, "text")]) {
          db.prepare("update lessons set video_issue = '古い理由' where id = ?").run(videoLessonId);
          const cleared = await exportSql(change, file);
          expect(total(apply(db, cleared))).toBe(1);
          expect(readVideoLesson(db)).toEqual({
            video_path: null,
            video_issue: null,
            video_scenes: null,
          });
          expect(apply(db, cleared)).toEqual({});
        }
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  let sql = "";
  let changed = "";
  let revised = "";
  let references = "";
  const referencesStage = "claude-developer-foundations";
  const referencesUnit = "m6-claude-code-and-mcp";
  const referencesSection = stableUuid(`section:ses:${referencesStage}:${referencesUnit}`);
  const findReferencesUnit = (manifest: Manifest) => {
    const unit = manifest.units.find(
      (unit) => unit.stageId === referencesStage && unit.unitId === referencesUnit,
    );
    if (!unit) throw new Error(`単元がありません: ${referencesUnit}`);
    return unit;
  };
  const readUnitReferences = (db: DatabaseSync) =>
    db.prepare('select "references" from content_units where section_id = ?').get(referencesSection)
      ?.references;
  const lessonId = stableUuid(`lesson:ses:${COURSE}:${LESSON}`);
  const questionId = stableUuid(`quiz-q:ses:${COURSE}:${QUIZ_LESSON}:0`);
  const optionId = stableUuid(`quiz-o:ses:${COURSE}:${QUIZ_LESSON}:0:0`);

  beforeAll(async () => {
    sql = await exportSql((manifest) => {
      references = JSON.stringify(findReferencesUnit(manifest).references);
    });
    // 教材を 2 か所だけ変える: スライドのレッスンの題名と、確認クイズの選択肢 1 つの文面。
    changed = await exportSql((manifest) => {
      const stage = manifest.stages.find((c) => c.id === COURSE);
      const lesson = stage?.sections?.flatMap((s) => s.lessons).find((l) => l.id === LESSON);
      const option = manifest.quizzes.find(
        (q) => q.stageId === COURSE && q.lessonId === QUIZ_LESSON,
      )?.questions[0]?.options[0];
      if (!lesson || !option) throw new Error("変える教材が見つかりません");
      lesson.title = `${lesson.title} (改)`;
      option.label = `${option.label} (改)`;
    });
    // 課題を新しい版にする: 定義 (題名とヒント・解答例の出し方) と版のハッシュを変える。
    revised = await exportSql((manifest) => {
      const task = manifest.tasks.find((t) => t.definition.id === CLAUDE_TASK_ID);
      if (!task) throw new Error("変える課題が見つかりません");
      task.definition = {
        ...task.definition,
        title: `${task.definition.title} (改)`,
        support: { aiChat: false },
      };
      task.bundle = { ...task.bundle, contentHash: "f".repeat(64) };
    });
    // fixtures / problems を丸ごと in-process で読み込むので既定の 5s では足りない。
  }, 120_000);

  it(
    "空本文のリビジョンは lessons に入る null を空文字列として照合する",
    async () => {
      const emptyLesson = "steps-01-1";
      const id = stableUuid(`lesson:ses:${COURSE}:${emptyLesson}`);
      const empty = await exportSql((manifest) => {
        const stage = manifest.stages.find((entry) => entry.id === COURSE);
        const lesson = stage?.sections?.flatMap((s) => s.lessons).find((l) => l.id === emptyLesson);
        if (!lesson) throw new Error("変える教材が見つかりません");
        lesson.markdown = "";
      });
      const revision = splitSql(empty).find(
        (statement) =>
          statement.startsWith("insert into lesson_revisions ") &&
          statement.includes(`select '${id}',`),
      );
      expect(revision).toContain(
        `from lessons l where l.id = '${id}' and coalesce(l.markdown, '') = ''`,
      );
    },
    SEED_TIMEOUT,
  );

  it(
    "再 seed が廃止したまとめのレッスンと進捗を消す",
    () => {
      const db = migratedDb();
      const section = stableUuid(`section:ses:${COURSE}:u02-first-task`);
      const removedLesson = stableUuid(`lesson:ses:${COURSE}:doc-0-1`);
      try {
        apply(db, sql);
        db.prepare(
          "insert into lessons (id, section_id, title, type, created_at, updated_at) values (?, ?, '旧まとめ', 'text', 1, 1)",
        ).run(removedLesson, section);
        db.prepare(
          "insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at) values (?, 'ses', 'seed-learner', ?, 1, 1)",
        ).run(removedLesson, removedLesson);

        apply(db, sql);
        const lesson = db.prepare("select id from lessons where id = ?");
        expect(lesson.get(removedLesson)).toBeUndefined();
        expect(lesson.get(lessonId)?.id).toBe(lessonId);
        expect(
          db.prepare("select id from lesson_progress where lesson_id = ?").get(removedLesson),
        ).toBeUndefined();
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "進捗の版を付けた動画4本だけ UUID が変わり、再 seed が旧動画と進捗を片付ける",
    async () => {
      const stageSlug = "devlab-ts-ch01";
      const topics = ["1-1-1", "1-1-2", "1-1-3", "1-1-4"];
      const uuid = (key: string) => stableUuid(`lesson:ses:${stageSlug}:${key}`);
      const oldIds = topics.map(uuid);
      const newIds = topics.map((topic) => uuid(`${topic}@r2`));
      const baseline = await exportSql((manifest) => {
        const stage = manifest.stages.find((entry) => entry.id === stageSlug);
        for (const lesson of stage?.sections?.flatMap((section) => section.lessons) ?? []) {
          if (topics.includes(lesson.id)) delete lesson.progressRevision;
        }
      });

      const db = migratedDb();
      try {
        apply(db, baseline);
        const lessonIds = () =>
          new Set(
            db
              .prepare("select id from lessons")
              .all()
              .map((row) => row.id),
          );
        const before = lessonIds();
        for (const id of oldIds) expect(before.has(id)).toBe(true);
        const progressIds = [...oldIds, uuid("1-1-5"), lessonId];
        const insert = db.prepare(
          "insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at) values (?, 'ses', 'seed-learner', ?, 1, 1) on conflict (user_id, lesson_id) do update set completed = 1",
        );
        for (const id of progressIds) insert.run(id, id);
        apply(db, sql);
        const after = lessonIds();
        expect([...before].filter((id) => !after.has(id)).sort()).toEqual(oldIds.sort());
        expect([...after].filter((id) => !before.has(id)).sort()).toEqual(newIds.sort());
        const completed = db.prepare(
          "select completed from lesson_progress where user_id = 'seed-learner' and lesson_id = ?",
        );
        for (const id of [...oldIds, ...newIds]) expect(completed.get(id)).toBeUndefined();
        for (const id of progressIds.slice(4)) expect(completed.get(id)?.completed).toBe(1);
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it("どの文も D1 の 1 文の上限に収まる (Node の課題は lockfile を配るので配布一式が大きい)", () => {
    const statements = splitSql(sql);
    expect(() => chunkStatements([...statements], MAX_CHUNK_BYTES)).not.toThrow();
  });

  it("小さい単元は従来の upsert 1 文で書く", () => {
    const id = stableUuid(`section:ses:${COURSE}:u00-start`);
    const statements = splitSql(sql).filter(
      (statement) =>
        /^(insert into|update) content_units /.test(statement) && statement.includes(id),
    );
    expect(statements).toEqual([
      `insert into content_units (section_id, planned_hours, skills, reuses, "references") values ('${id}', 0.5, '{"uses":[],"assesses":["stella-task-loop"]}', '[]', '[]') on conflict (section_id) do update set planned_hours = excluded.planned_hours, skills = excluded.skills, reuses = excluded.reuses, "references" = excluded."references" where content_units.planned_hours is not excluded.planned_hours or content_units.skills is not excluded.skills or content_units.reuses is not excluded.reuses or content_units."references" is not excluded."references";`,
    ]);
  });

  it(
    "大きな単元の参照元は、同じ長さの 1 文字の変更も、長さの変わる変更も反映する",
    async () => {
      const db = migratedDb();
      try {
        apply(db, sql);
        for (const sameLength of [true, false]) {
          let expected = "";
          const next = await exportSql((manifest) => {
            const unit = findReferencesUnit(manifest);
            const entry = sameLength ? unit.references.at(-1) : unit.references[0];
            if (!entry) throw new Error("変える参照元が見つかりません");
            entry.usedFor = sameLength ? `'${entry.usedFor.slice(1)}` : `📚${entry.usedFor}`;
            expected = JSON.stringify(unit.references);
          });
          expect(expected).not.toBe(references);
          if (sameLength) {
            expect(Array.from(expected)).toHaveLength(Array.from(references).length);
            expect(Buffer.from(expected).subarray(0, 40_000)).toEqual(
              Buffer.from(references).subarray(0, 40_000),
            );
          }
          const writes = apply(db, next);
          expect(Object.keys(writes).length).toBeGreaterThan(0);
          expect(
            Object.keys(writes).every((statement) => statement.startsWith("update content_units ")),
          ).toBe(true);
          expect(readUnitReferences(db)).toBe(expected);
          expect(apply(db, next)).toEqual({});
        }
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "単元の参照元を先頭の断片だけ書いて止まっても、次の seed で完成する",
    () => {
      const db = migratedDb();
      try {
        const statements = splitSql(sql);
        const first = statements.findIndex(
          (statement) =>
            statement.startsWith('update content_units set "references" = "references" ||') &&
            statement.includes(`section_id = '${referencesSection}'`),
        );
        expect(first).toBeGreaterThanOrEqual(0);
        apply(db, statements.slice(0, first + 1));
        const partial = String(readUnitReferences(db));
        expect(partial.length).toBeGreaterThan(0);
        expect(partial.length).toBeLessThan(references.length);
        expect(references.startsWith(partial)).toBe(true);
        apply(db, sql);
        expect(readUnitReferences(db)).toBe(references);
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "大きな配布一式も断片から組み立て、途中で止まった seed は次の seed が続きから埋める",
    async () => {
      const id = CLAUDE_TASK_ID;
      const fixtureFile = Buffer.alloc(64_000, "a").toString("base64");
      // 教材の lockfile が小さくなっても、配布一式が複数の断片になる条件を保つ。
      const largeSql = await exportSql((manifest) => {
        const task = manifest.tasks.find((entry) => entry.definition.id === id);
        if (!task) throw new Error("変える課題が見つかりません");
        task.bundle.files["fixture.txt"] = fixtureFile;
      });
      const bundleOf = (db: DatabaseSync) =>
        db
          .prepare(
            "select t.bundle as bundle, t.content_hash as hash, r.bundle as revision from tasks t join task_revisions r on r.task_id = t.id and r.content_hash = t.content_hash where t.id = ?",
          )
          .get(id) as { bundle: string; hash: string; revision: string };
      const db = migratedDb();
      try {
        // 版の記録の先頭の断片を書いたところで止まった seed (続きの断片と差し替えが流れていない)。
        const stopped = splitSql(largeSql).filter(
          (s) =>
            !s.startsWith("update task_revisions set bundle = bundle ||") &&
            !s.startsWith("update tasks set title"),
        );
        apply(db, stopped);
        // 配布一式がそろうまで、新しい課題は受講者に出さない (開くと JSON が読めないため)。
        expect(db.prepare("select active, bundle from tasks where id = ?").get(id)).toEqual({
          active: 0,
          bundle: "",
        });
        apply(db, largeSql);
        const row = bundleOf(db);
        expect(Buffer.byteLength(row.bundle)).toBeGreaterThan(80_000);
        expect(row.bundle).toBe(row.revision);
        const bundle = JSON.parse(row.bundle) as {
          contentHash: string;
          files: Record<string, string>;
        };
        expect(bundle.contentHash).toBe(row.hash);
        expect(Object.keys(bundle.files)).toContain("package-lock.json");
        expect(bundle.files["fixture.txt"]).toBe(fixtureFile);
        expect(db.prepare("select active from tasks where id = ?").get(id)).toEqual({ active: 1 });
        expect(apply(db, largeSql)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "既存の課題の定義は、版と配布一式を差し替える文で一緒に入れる (途中で止まった seed が混ぜない)",
    () => {
      const rowOf = (db: DatabaseSync) =>
        db
          .prepare("select title, content_hash, definition from tasks where id = ?")
          .get(CLAUDE_TASK_ID) as { title: string; content_hash: string; definition: string };
      const db = migratedDb();
      try {
        apply(db, sql);
        const before = rowOf(db);
        // 新しい版の記録を書いたところで止まった seed (差し替えの文が流れていない)。
        apply(
          db,
          splitSql(revised).filter((s) => !s.startsWith("update tasks set title")),
        );
        expect(rowOf(db)).toEqual(before);
        apply(db, revised);
        const after = rowOf(db);
        expect(after.title).toBe(`${before.title} (改)`);
        expect(after.content_hash).toBe("f".repeat(64));
        expect(JSON.parse(after.definition).support).toEqual({ aiChat: false });
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "同じ seed を 2 回流すと、2 回目は 1 行も書かない",
    () => {
      const db = migratedDb();
      try {
        expect(total(apply(db, sql))).toBeGreaterThan(4000);
        expect(readUnitReferences(db)).toBe(references);
        expect(apply(db, sql)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "教材を変えたら、変わった行だけを書く (戻したときも同じ)",
    () => {
      const db = migratedDb();
      try {
        apply(db, sql);
        const otherLessonId = stableUuid(`lesson:ses:${COURSE}:0-1-2`);
        db.prepare("update lessons set updated_at = 0 where id in (?, ?)").run(
          lessonId,
          otherLessonId,
        );
        const lesson = (id: string) =>
          db.prepare("select title, updated_at from lessons where id = ?").get(id) as {
            title: string;
            updated_at: number;
          };
        const expected = {
          [`lessons:${lessonId}`]: 1,
          [`quiz_questions:${questionId}`]: 1,
          [`quiz_options:${optionId}`]: 1,
        };
        expect(apply(db, changed)).toEqual(expected);
        expect(lesson(lessonId).title).toMatch(/ \(改\)$/);
        // updated_at は比べない列。内容が変わった行でだけ一緒に進む。
        expect(lesson(lessonId).updated_at).toBeGreaterThan(0);
        expect(lesson(otherLessonId).updated_at).toBe(0);
        expect(apply(db, changed)).toEqual({});
        expect(apply(db, sql)).toEqual(expected);
        expect(apply(db, sql)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "選択肢が変わった設問のカードを消し、旧版の受験からの補完対象から外す",
    () => {
      const db = migratedDb();
      try {
        apply(db, sql);
        const unchangedId = stableUuid(`quiz-q:ses:${COURSE}:${QUIZ_LESSON}:1`);
        const questionIds = [questionId, unchangedId];
        const updatedAt = db.prepare("select updated_at from quiz_questions where id = ?");
        // seed 間隔に依存せず、旧版の設問と受験の時刻を再現する。
        db.prepare("update quiz_questions set updated_at = 1 where id in (?, ?)").run(
          ...questionIds,
        );
        const answers = questionIds.map((id) => ({
          question_id: id,
          selected_option_ids: db
            .prepare("select id from quiz_options where question_id = ? and is_correct = 1")
            .all(id)
            .map((option) => option.id),
        }));
        db.prepare(
          `insert into quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, answers, submitted_at)
           select 'old-attempt', 'ses', quiz_id, 'seed-learner', 2, 2, 1, ?, 2 from quiz_questions where id = ?`,
        ).run(JSON.stringify(answers), questionId);
        const insertCard = db.prepare(
          `insert into review_cards (id, tenant_id, user_id, question_id, due_date, last_reviewed_at, created_at)
           values (?, 'ses', 'seed-learner', ?, '2020-01-01', 2, 2)`,
        );
        insertCard.run("changed-card", questionId);
        insertCard.run("unchanged-card", unchangedId);

        apply(db, changed);

        expect(Number(updatedAt.get(questionId)?.updated_at)).toBeGreaterThan(2);
        expect(updatedAt.get(unchangedId)).toEqual({ updated_at: 1 });
        expect(
          db.prepare("select id from review_cards where user_id = 'seed-learner'").all(),
        ).toEqual([{ id: "unchanged-card" }]);
        const currentAnswers = db.prepare(
          `select q.id from quiz_attempts a
           join json_each(a.answers) answer
           join quiz_questions q on q.id = json_extract(answer.value, '$.question_id')
             and q.quiz_id = a.quiz_id
           where a.id = 'old-attempt' and q.updated_at <= a.submitted_at`,
        );
        expect(currentAnswers.all()).toEqual([{ id: unchangedId }]);
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "教材から外れた類題だけを無効化し、行と親の課題 ID を保持する",
    () => {
      const db = migratedDb();
      try {
        apply(db, sql);
        const before = db.prepare("select id, active from tasks order by id").all();
        expect(before.length).toBeGreaterThan(0);
        expect(before.every((task) => task.active === 1)).toBe(true);
        const taskId = String(before[0]?.id);
        db.prepare(
          `insert into tasks (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle, active, variant_of)
         select 'retired-task', section_id, title, kind, pattern, skills, estimated_minutes, "order" + 1, content_hash, definition, bundle, 1, id from tasks where id = ?`,
        ).run(taskId);
        const writes = apply(db, sql);
        expect(total(writes)).toBe(1);
        expect(Object.keys(writes)[0]).toMatch(/^update tasks set active = 0 /);
        expect(
          db.prepare("select id, active from tasks where id <> 'retired-task' order by id").all(),
        ).toEqual(before);
        expect(
          db.prepare("select active, variant_of from tasks where id = 'retired-task'").get(),
        ).toEqual({ active: 0, variant_of: taskId });
        expect(apply(db, sql)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );
});

describe("大きな非公開素材の seed", () => {
  const taskId = CLAUDE_TASK_ID;
  const privateFiles = { "hints.md": "あ".repeat(30_000) };
  const changedFiles = { "hints.md": `${"あ".repeat(20_000)}い${"あ".repeat(9_999)}` };
  const privateJson = JSON.stringify(privateFiles);
  const changedJson = JSON.stringify(changedFiles);
  const privateHash = createHash("sha256").update(privateJson).digest("hex");
  let sql = "";
  let changed = "";

  beforeAll(async () => {
    sql = await exportSql((manifest) => {
      const task = manifest.tasks.find((t) => t.definition.id === taskId);
      if (!task) throw new Error("変える課題が見つかりません");
      task.privateFiles = privateFiles;
    });
    changed = await exportSql((manifest) => {
      const task = manifest.tasks.find((t) => t.definition.id === taskId);
      if (!task) throw new Error("変える課題が見つかりません");
      task.privateFiles = changedFiles;
    });
  }, SEED_TIMEOUT);

  it(
    "同じ seed を流し直しても、今の素材と素材の版を含めて 1 行も書かない",
    () => {
      const db = migratedDb();
      try {
        expect(Buffer.byteLength(privateJson)).toBeGreaterThan(80_000);
        apply(db, sql);
        expect(db.prepare("select files from task_private where task_id = ?").get(taskId)).toEqual({
          files: privateJson,
        });
        expect(
          db
            .prepare(
              "select files from task_private_versions where task_id = ? and private_hash = ?",
            )
            .get(taskId, privateHash),
        ).toEqual({ files: privateJson });
        expect(apply(db, sql)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "先頭 40KB と全体のバイト数が同じでも、その先の 1 文字の修正を今の素材に反映する",
    () => {
      const db = migratedDb();
      try {
        expect(Buffer.byteLength(changedJson)).toBe(Buffer.byteLength(privateJson));
        expect(Buffer.from(changedJson).subarray(0, 40_000)).toEqual(
          Buffer.from(privateJson).subarray(0, 40_000),
        );
        expect(changedJson).not.toBe(privateJson);
        apply(db, sql);
        apply(db, changed);
        expect(db.prepare("select files from task_private where task_id = ?").get(taskId)).toEqual({
          files: changedJson,
        });
        expect(apply(db, changed)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );

  it(
    "途中で止まった素材の版を完成させてから、今の素材を 1 文で差し替える",
    () => {
      const db = migratedDb();
      try {
        apply(db, sql);
        const statements = splitSql(sql);
        const firstAppend = statements.find(
          (statement) =>
            statement.startsWith("update task_private_versions set files = files ||") &&
            statement.includes(`task_id = '${taskId}'`) &&
            statement.includes(`private_hash = '${privateHash}'`),
        );
        const firstBytes = Number(
          firstAppend?.match(/length\(cast\(files as blob\)\) = (\d+);?$/)?.[1],
        );
        expect(firstBytes).toBeGreaterThan(0);
        expect(firstBytes).toBeLessThan(Buffer.byteLength(privateJson));
        // 実際の先頭の断片だけが残った版と、差し替え前の素材を用意する。
        const head = Buffer.from(privateJson).subarray(0, firstBytes).toString("utf8");
        const oldJson = JSON.stringify({ "hints.md": "前の解答" });
        db.prepare(
          "update task_private_versions set files = ? where task_id = ? and private_hash = ?",
        ).run(head, taskId, privateHash);
        db.prepare("update task_private set files = ? where task_id = ?").run(oldJson, taskId);

        let currentWrites = 0;
        for (const statement of statements) {
          const writes = apply(db, [statement]);
          if (
            !statement.includes(taskId) ||
            !/^(?:insert into|update) task_private(?:_versions)?\b/.test(statement)
          )
            continue;
          const version = db
            .prepare(
              "select files from task_private_versions where task_id = ? and private_hash = ?",
            )
            .get(taskId, privateHash) as { files: string };
          const current = db
            .prepare("select files from task_private where task_id = ?")
            .get(taskId) as { files: string };
          if (/^(?:insert into|update) task_private\b/.test(statement)) {
            currentWrites += total(writes);
            expect(version.files).toBe(privateJson);
            expect(current.files).toBe(privateJson);
          } else {
            // 最後の断片を足した直後も、差し替えの文までは前の素材を読める。
            expect(current.files).toBe(oldJson);
          }
        }
        expect(currentWrites).toBe(1);
        expect(db.prepare("select files from task_private where task_id = ?").get(taskId)).toEqual({
          files: privateJson,
        });
        expect(apply(db, sql)).toEqual({});
      } finally {
        db.close();
      }
    },
    SEED_TIMEOUT,
  );
});

describe("問題一覧の seed", () => {
  const taskId = "dev-env-basics/m0-first-page/q01-first-page";
  const solution = "<h1>見出しの変更を確認する（非公開の見本）。</h1>\n";
  let sql: string;

  beforeAll(async () => {
    const real = await vi.importActual<typeof import("@stella/content")>("@stella/content");
    const root = mkdtempSync(join(tmpdir(), "stella-problem-task-seed-"));
    const content = fileURLToPath(new URL("../../content", import.meta.url));
    try {
      const stages = join(root, "stages");
      const stage = join(stages, COURSE);
      mkdirSync(stages);
      cpSync(join(content, "src/__fixtures__/format2-sample"), stage, { recursive: true });
      for (const name of ["skills.json", "patterns.json", "environments", "sources"])
        cpSync(join(content, name), join(root, name), { recursive: true });
      const task = join(stage, "modules/m0-first-page/tasks/q01-first-page");
      writeFileSync(join(task, "private/solution/src/page.html"), solution);
      const fixtureManifest = real.buildContentManifest(stages);
      sql = await exportSql((target) => Object.assign(target, fixtureManifest), undefined, true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, SEED_TIMEOUT);

  it("課題を問題一覧のレッスンと結ぶ", () => {
    const lessonId = stableUuid(`lesson:ses:${COURSE}:task-m0-first-page-q01-first-page`);
    expect(sql).toContain(`select '${lessonId}', s.id,`);
    expect(sql).toMatch(
      new RegExp(
        `insert into tasks \\([^)]*lesson_id\\) values \\('${taskId}',.*'${lessonId}'\\) on conflict`,
      ),
    );
  });

  it("解答例を task_private とその版にだけ入れる", () => {
    const encoded = Buffer.from(solution).toString("base64");
    const carrying = sql.split("\n").filter((line) => line.includes(encoded));
    expect(carrying.length).toBeGreaterThan(0);
    expect(
      carrying.every(
        (line) =>
          line.startsWith("insert into task_private ") ||
          line.startsWith("insert into task_private_versions "),
      ),
    ).toBe(true);
    const lastLine = solution.trim().split("\n").at(-1);
    expect(lastLine).toBeTruthy();
    expect(sql).not.toContain(lastLine);
  });
});

it(
  "video.json だけの実ファイルから manifest と SQL を通して動画を公開する",
  async () => {
    const real = await vi.importActual<typeof import("@stella/content")>("@stella/content");
    const root = mkdtempSync(join(tmpdir(), "stella-storyboard-seed-"));
    const content = fileURLToPath(new URL("../../content", import.meta.url));
    const db = migratedDb();
    try {
      const stage = join(root, "stages", COURSE);
      mkdirSync(join(root, "stages"));
      cpSync(join(content, "src/__fixtures__/format2-sample"), stage, { recursive: true });
      for (const name of ["skills.json", "patterns.json", "environments", "sources"])
        cpSync(join(content, name), join(root, name), { recursive: true });
      const topic = join(stage, "modules/u00-start/l1-public/t1-public");
      const lessonId = "sample-public-slides";
      const video = `lesson-video/ses/${COURSE}/${lessonId}/hash.mp4`;
      const file = join(root, "video-manifest.json");
      writeFileSync(file, JSON.stringify({ [videoManifestKey(COURSE, lessonId)]: { video } }));
      writeFileSync(join(topic, "video.json"), "{}");
      writeFileSync(join(topic, "narration.json"), "{}");
      const manifest = () => real.buildContentManifest(join(root, "stages"));
      const mutate = (target: Manifest) => Object.assign(target, manifest());
      const current = () =>
        db
          .prepare("select video_path from lessons where id = ?")
          .get(stableUuid(`lesson:ses:${COURSE}:${lessonId}`));
      apply(db, await exportSql(mutate, file));
      expect(current()).toEqual({ video_path: video });
      rmSync(join(topic, "narration.json"));
      const built = manifest();
      expect(
        built.stages[0].sections?.flatMap((s) => s.lessons).find((l) => l.id === lessonId)
          ?.hasNarration,
      ).toBe(true);
      apply(db, await exportSql(mutate, file));
      expect(current()).toEqual({ video_path: video });
      apply(db, await exportSql(mutate));
      expect(current()).toEqual({ video_path: video });
    } finally {
      db.close();
      rmSync(root, { recursive: true, force: true });
    }
  },
  SEED_TIMEOUT,
);
