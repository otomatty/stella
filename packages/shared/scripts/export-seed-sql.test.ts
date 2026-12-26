import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  closeSync,
  mkdtempSync,
  openSync,
  readdirSync,
  readFileSync,
  rmdirSync,
  unlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { MAX_CHUNK_BYTES, splitSqlStatements } from "../../../apps/api/scripts/lib/d1-remote.js";
import { lessonUuid } from "./seed-ids.js";

function stableUuid(key: string): string {
  const h = createHash("sha1").update(key).digest();
  const bytes = Uint8Array.from(h.subarray(0, 16));
  const ver = bytes[6];
  const variant = bytes[8];
  if (ver === undefined || variant === undefined) {
    throw new Error("sha1 digest too short");
  }
  bytes[6] = (ver & 0x0f) | 0x50;
  bytes[8] = (variant & 0x3f) | 0x80;
  const hex = Buffer.from(bytes).toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function applyMigrations(db: DatabaseSync, range: { before?: string; after?: string } = {}) {
  const directory = fileURLToPath(new URL("../../../apps/api/drizzle", import.meta.url));
  db.exec("pragma foreign_keys = off");
  for (const file of readdirSync(directory)
    .filter((file) => file.endsWith(".sql"))
    .sort()) {
    if (range.before !== undefined && file >= range.before) break;
    if (range.after !== undefined && file <= range.after) continue;
    db.exec(readFileSync(join(directory, file), "utf8"));
  }
  db.exec("pragma foreign_keys = on");
}

/** seed-d1 と同じく stdout をファイルへ直接書く。Windows の大きな pipe 出力も避ける。 */
function exportSql(contentOnly = false, extraEnv: Record<string, string> = {}): string {
  const dir = mkdtempSync(join(tmpdir(), "stella-seed-test-"));
  const file = join(dir, "seed.sql");
  const fd = openSync(file, "w");
  try {
    try {
      execSync("bun run packages/shared/scripts/export-seed-sql.ts", {
        cwd: fileURLToPath(new URL("../../..", import.meta.url)),
        stdio: ["ignore", fd, "inherit"],
        env: {
          ...process.env,
          DIALECT: "sqlite",
          CONTENT_ONLY: contentOnly ? "1" : "0",
          ...extraEnv,
        },
      });
    } finally {
      closeSync(fd);
    }
    return readFileSync(file, "utf8");
  } finally {
    unlinkSync(file);
    rmdirSync(dir);
  }
}

describe("export-seed-sql (sqlite)", () => {
  const sql = exportSql();
  const statements = splitSqlStatements(sql);
  const questionInserts = statements.filter((stmt) =>
    stmt.startsWith("insert into quiz_questions "),
  );

  it("教材ステージを upsert する", () => {
    expect(sql).toContain("'salesforce-dev-basics'");
  });

  it("dev-env-basics U01 の手順の UUID は E2E と撮影シナリオで一致する", () => {
    const expected = lessonUuid("ses", "dev-env-basics", "steps-01-1");
    for (const path of ["e2e/lesson.spec.ts", "release-shots/scenarios.ts"]) {
      const source = readFileSync(new URL(`../../../apps/web/${path}`, import.meta.url), "utf8");
      const actual = source.match(/^const lessonId = "([^"]+)";$/m)?.[1];
      expect(actual, path).toBe(expected);
    }
    expect(
      statements.some((stmt) => stmt.startsWith("insert into lessons ") && stmt.includes(expected)),
    ).toBe(true);
  });

  it.each([
    ["9-1-1", "07bde9df-db83-549f-ad27-34d093d81153"],
    ["quiz-9-1", "eb34e55f-9470-5045-b2fd-123b2cfbcdc7"],
  ])("模試の %s は配布済み UUID を保持する", (id, expected) => {
    expect(lessonUuid("ses", "claude-developer-mock-exam", id)).toBe(expected);
    expect(lessonUuid("ses", "claude-developer-foundations", id)).not.toBe(expected);
    expect(sql).toContain(expected);
  });

  it.each(["9-1-1", "quiz-9-1", "10-3-1", "quiz-10-3", "10-4-1", "quiz-10-4"])(
    "基礎が再利用する %s は模試と別の UUID を使う",
    (id) => {
      for (const revision of [undefined, 2]) {
        const key = revision === undefined ? id : `${id}@r${revision}`;
        const examId = lessonUuid("ses", "claude-developer-mock-exam", id, revision);
        const foundationsId = lessonUuid("ses", "claude-developer-foundations", id, revision);
        expect(examId).toBe(stableUuid(`lesson:ses:claude-developer-foundations:${key}`));
        expect(foundationsId).toBe(stableUuid(`lesson:ses:claude-developer-foundations@2:${key}`));
        expect(foundationsId).not.toBe(examId);
      }
    },
  );

  it.each([
    "1-1-3",
    "9-1-1",
    "quiz-1-1",
    "problem-m10-final-review-q01-support-assistant-q01-01-answer-inquiry",
  ])("基礎の %s は古い進捗を引き継がない UUID で seed する", (id) => {
    for (const revision of [undefined, 2]) {
      const key = revision === undefined ? id : `${id}@r${revision}`;
      const uuid = lessonUuid("ses", "claude-developer-foundations", id, revision);
      expect(uuid).not.toBe(stableUuid(`lesson:ses:claude-developer-foundations:${key}`));
      expect(uuid).toBe(stableUuid(`lesson:ses:claude-developer-foundations@2:${key}`));
    }
    const uuid = lessonUuid("ses", "claude-developer-foundations", id);
    expect(statements.some((s) => s.startsWith("insert into lessons ") && s.includes(uuid))).toBe(
      true,
    );
  });

  it.each([
    ["dev-env-basics", "0-1-1"],
    ["claude-developer-practice", "1-1-1"],
    ["salesforce-dev-basics", "9-1-1"],
    ["claude-developer-mock-exam", "1-1-3"],
  ])("%s の %s は従来の名前空間を使う", (stage, id) => {
    for (const revision of [undefined, 2]) {
      const key = revision === undefined ? id : `${id}@r${revision}`;
      expect(lessonUuid("ses", stage, id, revision)).toBe(stableUuid(`lesson:ses:${stage}:${key}`));
    }
  });

  it("Claude 講座の分割で旧レッスンの履歴と受験記録を引き継ぎ、割り当ては1回だけ配る", () => {
    const original = "claude-developer-foundations";
    const stageId = stableUuid(`course:ses:${original}`);
    const migration = "0083_split_claude_developer_stages.sql";
    const resetMigration = "0105_reset_claude_developer_foundations.sql";
    const sqlite = new DatabaseSync(":memory:");
    try {
      applyMigrations(sqlite, { before: migration });
      sqlite.exec(`
        insert into tenants (id, name, created_at, updated_at) values ('ses', 'テスト', 1, 1);
        insert into profiles (id, tenant_id, role, display_name, created_at)
          values ('assigned','ses','student','受講者',1), ('other','ses','student','別の受講者',1);
        insert into stages (id, tenant_id, slug, title, audience, status, created_at, updated_at)
          values ('${stageId}', 'ses', '${original}', '旧講座', 'granted', 'published', 1, 1);
        insert into stage_grants (id, tenant_id, stage_id, profile_id, granted_by, granted_at, source_name, message)
          values ('original-grant','ses','${stageId}','assigned','staff',7,'研修','受験に向けて');
        insert into enrollments (id, tenant_id, stage_id, user_id, enrolled_at)
          values ('original-enrollment','ses','${stageId}','assigned',8);
      `);
      const originalLessons: string[] = [];
      for (const group of ["9-1", "10-3", "10-4"]) {
        const module = group === "9-1" ? "m9-mock-exam" : "m10-final-review";
        const section = stableUuid(`section:ses:${original}:${module}`);
        sqlite
          .prepare(`insert or ignore into sections (id, stage_id, title, created_at)
          values (?, ?, '分割前', 1)`)
          .run(section, stageId);
        for (const [key, type] of [
          [`${group}-1`, "slides"],
          [`quiz-${group}`, "quiz"],
        ] as const) {
          const lesson = stableUuid(`lesson:ses:${original}:${key}`);
          originalLessons.push(lesson);
          sqlite
            .prepare(`insert into lessons (id, section_id, title, type, created_at, updated_at)
            values (?, ?, '旧レッスン', ?, 1, 1)`)
            .run(lesson, section, type);
          sqlite
            .prepare(`insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at)
            values (?, 'ses', 'assigned', ?, 1, 1)`)
            .run(`progress-${key}`, lesson);
          if (type === "quiz") {
            const quiz = stableUuid(`quiz:ses:${original}:${key}`);
            sqlite
              .prepare(
                "insert into quizzes (id, lesson_id, created_at, updated_at) values (?, ?, 1, 1)",
              )
              .run(quiz, lesson);
            sqlite
              .prepare(`insert into quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, submitted_at)
              values (?, 'ses', ?, 'assigned', 4, 5, 1, 1)`)
              .run(`attempt-${key}`, quiz);
          }
        }
      }
      sqlite.exec(
        readFileSync(new URL(`../../../apps/api/drizzle/${migration}`, import.meta.url), "utf8"),
      );
      expect(
        sqlite
          .prepare(
            "select count(*) as n from stages where status = 'draft' and audience = 'granted'",
          )
          .get(),
      ).toEqual({ n: 2 });
      applyMigrations(sqlite, { after: migration, before: resetMigration });
      // 本番では分割後の seed で模試へ移動済み。その後に基礎だけをリセットする。
      sqlite.exec(
        "ALTER TABLE quiz_questions ADD COLUMN material_lesson_ids text NOT NULL DEFAULT '[]'",
      );
      sqlite.exec(
        "ALTER TABLE quiz_questions ADD COLUMN review_eligible integer NOT NULL DEFAULT 1",
      );
      // 当時の seed には飛び級テストのテーブルが無かった。
      sqlite.exec(
        statements
          .filter((stmt) => !/^(insert into|delete from) placement_/.test(stmt))
          .join(";\n"),
      );
      // 現在の seed に必要な列を外し、0109・0110 で改めて追加できるようにする。
      sqlite.exec("ALTER TABLE quiz_questions DROP COLUMN material_lesson_ids");
      sqlite.exec("ALTER TABLE quiz_questions DROP COLUMN review_eligible");
      sqlite.exec(
        readFileSync(
          new URL(`../../../apps/api/drizzle/${resetMigration}`, import.meta.url),
          "utf8",
        ),
      );
      applyMigrations(sqlite, { after: resetMigration });
      sqlite.exec(sql);
      const grants =
        sqlite.prepare(`select s.slug from stage_grants g join stages s on s.id = g.stage_id
        where g.profile_id = 'assigned' and g.granted_by = 'staff' and g.granted_at = 7
        and g.source_name = '研修' and g.message = '受験に向けて' and s.status = 'published' order by s.slug`);
      expect(grants.all().map((row) => row.slug)).toEqual([
        original,
        "claude-developer-mock-exam",
        "claude-developer-practice",
      ]);
      const progress =
        sqlite.prepare(`select p.lesson_id from lesson_progress p join lessons l on l.id = p.lesson_id
        join sections u on u.id = l.section_id join stages s on s.id = u.stage_id
        where p.user_id = 'assigned' and p.completed = 1 and s.slug = 'claude-developer-mock-exam'`);
      expect(
        progress
          .all()
          .map((row) => row.lesson_id)
          .sort(),
      ).toEqual(originalLessons.sort());
      expect(
        sqlite
          .prepare(`select count(*) as n from quiz_attempts a join quizzes q on q.id = a.quiz_id
        join lessons l on l.id = q.lesson_id join sections u on u.id = l.section_id join stages s on s.id = u.stage_id
        where a.user_id = 'assigned' and a.passed = 1 and s.slug = 'claude-developer-mock-exam'`)
          .get(),
      ).toEqual({ n: 3 });
      sqlite.exec(
        "delete from stage_grants where profile_id = 'assigned' and stage_id in (select id from stages where slug = 'claude-developer-practice')",
      );
      sqlite.exec(sql);
      expect(grants.all().map((row) => row.slug)).toEqual([original, "claude-developer-mock-exam"]);
      expect(
        sqlite.prepare("select id from stage_grants where profile_id = 'other'").all(),
      ).toEqual([]);
      expect(sqlite.prepare("select id from enrollments where user_id = 'assigned'").all()).toEqual(
        [{ id: "original-enrollment" }],
      );
      expect(sqlite.prepare("pragma foreign_key_check").all()).toEqual([]);
    } finally {
      sqlite.close();
    }
  }, 120_000);

  it("デモステージは seed せず、安定 UUID だけ削除する", () => {
    const webFundamentals = stableUuid("course:ses:web-fundamentals");
    const reactIntro = stableUuid("course:ses:react-intro");
    expect(sql).not.toContain("Web開発基礎");
    // "Git / GitHub" は git-basics の practice.md 本文 (lesson_revisions のスナップ
    // ショット) に正当に現れるので、旧デモステージの検査はステージ insert に限定する。
    expect(sql).not.toMatch(/insert into stages[^\n]*Git \/ GitHub/);
    // "React入門" は開発ラボG 02章の問題文の例 (本の題名) に正当に現れるので、
    // 旧デモステージの検査はステージ insert に限定する。
    expect(sql).not.toMatch(/insert into stages[^\n]*React入門/);
    expect(sql).toContain(`delete from stages where id = '${webFundamentals}'`);
    expect(sql).toContain(`delete from stages where id = '${reactIntro}'`);
    expect(sql).not.toMatch(/or \(tenant_id = '[^']+' and slug = '/);
    expect(sql).toContain(`delete from sections where stage_id = '${webFundamentals}';`);
    expect(sql).not.toContain(`delete from sections where stage_id = '${webFundamentals}');`);
  });

  it("退役した20ステージの安定 UUID を削除し、引き継ぐ6ステージは削除しない", () => {
    const retired = [
      "it-basics",
      "modern-css-basics",
      "page-composition-basics",
      "typescript-basics",
      "typescript-node-basics",
      "node-basics",
      "db-design-basics",
      "cli-basics",
      "git-basics",
      "fetch-api-basics",
      "npm-build-basics",
      "web-a11y-basics",
      "frontend-testing-basics",
      "rest-api-basics",
      "web-security-basics",
      "docker-basics",
      "cicd-basics",
      "linux-ops-basics",
      "observability-basics",
      "csharp-foundations",
    ];
    for (const slug of retired) {
      const id = stableUuid(`course:ses:${slug}`);
      expect(sql.includes(`delete from stages where id = '${id}';`), slug).toBe(true);
      expect(sql.includes(`delete from enrollments where stage_id = '${id}';`), slug).toBe(true);
      expect(sql.includes(`delete from certificates where stage_id = '${id}';`), slug).toBe(true);
      expect(sql).not.toMatch(new RegExp(`^insert into stages .*'ses', '${slug}',`, "m"));
    }
    for (const slug of [
      "html-css-basics",
      "javascript-basics",
      "ui-components-basics",
      "react-basics",
      "sql-basics",
      "auth-basics",
    ]) {
      expect(sql, slug).not.toContain(
        `delete from stages where id = '${stableUuid(`course:ses:${slug}`)}';`,
      );
      expect(sql, slug).toMatch(new RegExp(`^insert into stages .*'ses', '${slug}',`, "m"));
    }
  });

  it("seed-learner の登録と提出は新しい入口に紐づく", () => {
    expect(sql).toContain("seed-enrollment-learner-dev-env-basics");
    expect(sql).toContain(stableUuid("lesson:ses:dev-env-basics:0-1-1"));
    expect(sql).toContain("STELLAの使い方");
    expect(sql).not.toContain("seed-enrollment-learner-typescript-basics");
  });

  it("本文リビジョンを、直前とハッシュが違うときだけ積む", () => {
    // slides / text は lessons.markdown、quiz は practice.md 全文がスナップショットになる。
    const quizLesson = stableUuid("lesson:ses:salesforce-dev-basics:quiz-0-1");
    expect(sql).toContain(
      `insert into lesson_revisions (lesson_id, revision, source_hash, markdown, source, created_by, created_at) select '${quizLesson}'`,
    );
    expect(sql).toMatch(
      new RegExp(
        `insert into lesson_revisions[^\\n]*'${quizLesson}'[\\s\\S]*?## 確認クイズ[\\s\\S]*?and coalesce\\(\\(select r\\.source_hash from lesson_revisions r where r\\.lesson_id = '${quizLesson}'`,
      ),
    );
  });

  it("知識クイズの公開本文に帰属表示の要らない出典や解答を出さず、解答を含む正本は履歴に残す", () => {
    const id = stableUuid("lesson:ses:dev-env-basics:quiz-0-1");
    const statements = sql.split(/^insert into /m);
    const published = statements.find(
      (s) => s.startsWith("lessons (") && s.includes(`select '${id}'`),
    );
    expect(published).toBeDefined();
    expect(published).not.toContain("MDN Web Docs contributors");
    expect(published).not.toContain("<details>");
    const revision = statements.find(
      (s) => s.startsWith("lesson_revisions (") && s.includes(`select '${id}'`),
    );
    expect(revision).toContain("## 確認クイズ");
    expect(revision).toContain("<details>");
  });

  it("スライドレッスンに本文 markdown が入る", () => {
    expect(sql).toMatch(
      /insert into lessons \([^)]*\)\s*select[\s\S]*?'slides'[\s\S]*?プラットフォーム/,
    );
  });

  it("図解画像は R2 の絶対パスで入る", () => {
    expect(sql).toContain("tenant/ses/courses/salesforce-dev-basics/assets/");
  });

  // サムネイルは stages.thumbnail_path が正本。列が upsert から落ちると、
  // 画像を差し替えても D1 が古いキーを指したままになる。
  it("stages の upsert は thumbnail_path を含む", () => {
    expect(sql).toMatch(/insert into stages \([^)]*\bthumbnail_path\b[^)]*\)/);
    expect(sql).toContain("thumbnail_path = excluded.thumbnail_path");
  });

  // スキルツリーのステージアイコンは stages.icon_path が正本。列が upsert から落ちると、
  // アイコンを差し替えても D1 が古いキー (= 消えない旧 R2 オブジェクト) を指したままになる。
  it("stages の upsert は icon_path を含む", () => {
    expect(sql).toMatch(/insert into stages \([^)]*\bicon_path\b[^)]*\)/);
    expect(sql).toContain("icon_path = excluded.icon_path");
  });

  // スキルツリーの 3 列 (Phase 1)。教材 (stage.json) が正本なので、列が upsert から
  // 落ちると「前提を足したのに誰も開けない / 外したのにロックが残る」が黙って起きる。
  it("stages の upsert は prerequisites / can_do / theme / audience を含む", () => {
    expect(sql).toMatch(
      /insert into stages \([^)]*\bprerequisites\b[^)]*\bcan_do\b[^)]*\btheme\b[^)]*\baudience\b[^)]*\)/,
    );
    expect(sql).toContain("prerequisites = excluded.prerequisites");
    expect(sql).toContain("can_do = excluded.can_do");
    expect(sql).toContain("theme = excluded.theme");
    expect(sql).toContain("audience = excluded.audience");
  });

  it("前提つきのステージは slug の JSON 配列で入る", () => {
    // dom-basics は複数のステージ を前提にしている (stage.json)。
    const line = (sql.match(/^insert into stages .*'dom-basics'.*$/m) ?? [])[0];
    expect(line).toBeDefined();
    expect(line).toContain(`'["html-css-basics","javascript-basics","javascript-data-basics"]'`);
  });

  it("前提を書いていないステージは空配列ではなく null に畳む (ロックを残さない)", () => {
    // 教材が正本。stage.json から前提を外したら D1 も null に戻る必要がある
    // ('[]' が残ると、読み直す側が「壊れた行」と区別できない)。
    // dev-env-basics はスキルツリーの入口 (唯一の前提なしステージ)。
    // slug 列で拾う (parent 列に 'dev-env-basics' を持つ子の行と取り違えないため)。
    const line = (sql.match(/^insert into stages .*'ses', 'dev-env-basics',.*$/m) ?? [])[0];
    expect(line).toBeDefined();
    // 並びは ... status, prerequisites, parent, can_do, theme, audience, format, environment。
    expect(line).toMatch(
      /'published', null, null, '[^']*', '[^']*', 'catalog', 2, 'static-web-02', cast\(unixepoch/,
    );
    expect(line).not.toContain("'[]'");
  });

  it("quiz / quiz_questions / quiz_options を emit する", () => {
    expect(sql).toMatch(/insert into quizzes /);
    expect(sql).toMatch(/insert into quiz_questions /);
    expect(sql).toMatch(/insert into quiz_options /);
  });

  it("quizzes の insert は shuffle 列を書かない", () => {
    const inserts = sql.match(/^insert into quizzes .*$/gm) ?? [];
    expect(inserts.length).toBeGreaterThan(0);
    for (const line of inserts) {
      expect(line).not.toMatch(/\bshuffle_questions\b/);
      expect(line).not.toMatch(/\bshuffle_options\b/);
    }
  });

  it("教材ステージの sections を stage_id だけで丸ごと wipe しない", () => {
    const tsStage = stableUuid("course:ses:salesforce-dev-basics");
    expect(sql).not.toContain(`delete from sections where stage_id = '${tsStage}';`);
    expect(sql).toContain(`delete from sections where stage_id = '${tsStage}' and id not in (`);
  });

  it("教材から消えた lesson / section を prune する", () => {
    expect(sql).toMatch(
      /delete from lessons where section_id in \(select id from sections where stage_id = '[^']+'\) and id not in \(/i,
    );
    expect(sql).toMatch(/delete from sections where stage_id = '[^']+' and id not in \(/i);
    expect(sql).toMatch(
      /delete from lesson_progress where lesson_id not in \(select id from lessons\)/i,
    );
  });

  it("sections は slug で既存ステージに紐づけて upsert する", () => {
    expect(sql).toMatch(
      /insert into sections \([^)]*\)\s*select[\s\S]*?\bfrom stages\b[\s\S]*?on conflict \(id\) do update/i,
    );
    expect(sql).toMatch(
      /insert into sections \([^)]*\)\s*select[\s\S]*?c\.id = '[0-9a-f-]{36}'[\s\S]*?on conflict \(id\) do update/i,
    );
  });

  it("lessons は upsert し markdown を更新する", () => {
    expect(sql).toMatch(
      /insert into lessons \([^)]*\)\s*select[\s\S]*?on conflict \(id\) do update set[\s\S]*?markdown = excluded\.markdown/i,
    );
  });

  it("レッスン UUID は section に依存せず、移動時は section_id を更新する", () => {
    const withoutSection = stableUuid("lesson:ses:salesforce-dev-basics:0-1-1");
    const withSection = stableUuid("lesson:ses:salesforce-dev-basics:m0-orientation:0-1-1");
    expect(sql).toContain(`'${withoutSection}'`);
    expect(sql).not.toMatch(new RegExp(`select '${withSection}'`));
    expect(sql).toMatch(/on conflict \(id\) do update set section_id = excluded\.section_id/i);
  });

  it("旧レッスン UUID からの進捗付け替えと quiz.lesson_id 更新を出す", () => {
    const mergeAt = sql.search(/update lesson_progress as dest set completed =/i);
    const deleteAt = sql.search(/delete from lesson_progress where id in \(/i);
    const remapAt = sql.search(/update lesson_progress set lesson_id = case lesson_id/i);
    expect(mergeAt).toBeGreaterThan(-1);
    expect(deleteAt).toBeGreaterThan(mergeAt);
    expect(remapAt).toBeGreaterThan(deleteAt);
    expect(sql).toMatch(/with map\(new_id, old_id\) as \(values /i);
    expect(sql).toMatch(/update quizzes set lesson_id = case lesson_id/i);
    expect(sql).toMatch(
      /on conflict \(id\) do update set lesson_id = excluded\.lesson_id, pass_score = excluded\.pass_score/i,
    );
  });

  it("レッスン ID 付け替えの各文は D1 の 100KB/query 制限に収まる", () => {
    const stmts = [...sql.matchAll(/with map\([^)]+\) as \(values [^;]+;/gi)];
    expect(stmts.length).toBeGreaterThan(0);
    for (const m of stmts) {
      const stmt = m[0];
      if (stmt === undefined) continue;
      expect(Buffer.byteLength(stmt) + 1).toBeLessThanOrEqual(100_000);
    }
  });

  it("旧 quiz UUID の受験履歴を新 UUID へ付け替えてから消す", () => {
    const newQuiz = stableUuid("quiz:ses:salesforce-dev-basics:quiz-0-1");
    const legacyQuiz = stableUuid("quiz:ses:quiz-0-1");
    expect(sql).toContain(
      `update quiz_attempts set quiz_id = '${newQuiz}' where quiz_id = '${legacyQuiz}'`,
    );
    expect(sql).toContain(
      `delete from quizzes where lesson_id = '${stableUuid("lesson:ses:salesforce-dev-basics:quiz-0-1")}' and id != '${newQuiz}'`,
    );
  });

  it("設問と選択肢は upsert し、教材から消えた行だけ prune する", () => {
    const optionInserts = sql.match(/^insert into quiz_options .*$/gm) ?? [];
    expect(questionInserts.length).toBeGreaterThan(0);
    expect(optionInserts.length).toBeGreaterThan(0);
    for (const line of questionInserts) {
      expect(line).toContain("on conflict (id) do update set");
      expect(line).toContain("prompt = excluded.prompt");
      expect(line).toContain("body = excluded.body");
    }
    for (const line of optionInserts) {
      expect(line).toContain("on conflict (id) do update set");
      expect(line).toContain("label = excluded.label");
    }
    // 現行クイズの設問を無条件に消すと、cascade で復習カードが落ちる。
    expect(sql).not.toMatch(/^delete from quiz_questions where quiz_id = '[^']+';$/m);
    expect(sql).toMatch(/delete from quiz_questions where quiz_id = '[^']+' and id not in \(/);
    expect(sql).toMatch(
      /delete from quiz_options where question_id in \(select id from quiz_questions where quiz_id = '[^']+'\) and id not in \(/,
    );
    expect(sql).toMatch(/o\.is_correct <> /);
  });

  it("単一選択と正誤は正解1つ、複数選択には正解集合がある", () => {
    const correctByQuestion = new Map<string, number>();
    const multipleIds = new Set<string>();
    for (const stmt of questionInserts) {
      const question = /\) select '([^']+)', '[^']+', '([^']+)'/.exec(stmt);
      if (!question) throw new Error(`設問の INSERT を読めません: ${stmt}`);
      const [, id, kind] = question;
      correctByQuestion.set(id, 0);
      if (kind === "multiple") multipleIds.add(id);
    }
    expect(correctByQuestion.size).toBeGreaterThan(0);

    for (const [, questionId, isCorrect] of sql.matchAll(
      /^insert into quiz_options .*select '[^']+', '([^']+)'.*, ([01]), \d+ where exists/gm,
    )) {
      if (isCorrect === "1") {
        correctByQuestion.set(questionId, (correctByQuestion.get(questionId) ?? 0) + 1);
      }
    }

    const notSingle = [...correctByQuestion].filter(([id, n]) =>
      multipleIds.has(id) ? n < 1 : n !== 1,
    );
    expect(notSingle).toEqual([]);
  });

  it("本文だけが変わった設問を上書きし、その復習カードを消す", () => {
    const sqlite = new DatabaseSync(":memory:");
    try {
      applyMigrations(sqlite);
      sqlite.exec(sql);
      const question = sqlite
        .prepare("select id, body from quiz_questions where body like ? limit 1")
        .get("```ts\n%");
      if (typeof question?.id !== "string") throw new Error("コード付きの設問がありません");
      const id = question.id;
      const deleteCard = statements.find((stmt) =>
        stmt.startsWith(`delete from review_cards where question_id = '${id}'`),
      );
      const upsertQuestion = questionInserts.find((stmt) => stmt.includes(`select '${id}',`));
      if (!deleteCard || !upsertQuestion) throw new Error("復習カードと設問の SQL がありません");
      sqlite
        .prepare(
          `insert into review_cards
          (id, tenant_id, user_id, question_id, due_date, last_reviewed_at, created_at)
          values ('test-card', 'ses', 'seed-learner', ?, '2020-01-01', 1, 1)`,
        )
        .run(id);
      const card = sqlite.prepare("select id from review_cards where id = 'test-card'");
      sqlite.exec(deleteCard + upsertQuestion);
      expect(card.get()).toBeDefined();

      sqlite.prepare("update quiz_questions set body = '' where id = ?").run(id);
      sqlite.exec(deleteCard + upsertQuestion);
      expect(card.get()).toBeUndefined();
      expect(sqlite.prepare("select body from quiz_questions where id = ?").get(id)).toMatchObject({
        body: question.body,
      });
    } finally {
      sqlite.close();
    }
  });

  it.each(["文面", "正誤", "削除", "追加"] as const)(
    "選択肢の%sだけが変わった設問の更新日時を進め、同じ内容の再 seed では変更しない",
    (change) => {
      const sqlite = new DatabaseSync(":memory:");
      try {
        applyMigrations(sqlite);
        sqlite.exec(sql);
        const option = sqlite.prepare("select id, question_id from quiz_options limit 1").get() as {
          id: string;
          question_id: string;
        };
        const id = option.question_id;
        const question = sqlite.prepare("select * from quiz_questions where id = ?");
        const original = question.get(id);
        const quizId = original?.quiz_id;
        if (typeof quizId !== "string") throw new Error("設問のクイズがありません");
        const quizSql = statements
          .filter(
            (stmt) =>
              /^(delete from review_cards|update quiz_questions|insert into quiz_questions|insert into quiz_options|delete from quiz_options) /.test(
                stmt,
              ) &&
              (stmt.includes(`'${id}'`) || stmt.includes(`quiz_id = '${quizId}'`)),
          )
          .join("\n");
        sqlite.prepare("update quiz_questions set updated_at = 1 where id = ?").run(id);
        if (change === "文面") {
          sqlite
            .prepare("update quiz_options set label = label || '変更' where id = ?")
            .run(option.id);
        } else if (change === "正誤") {
          sqlite
            .prepare("update quiz_options set is_correct = 1 - is_correct where id = ?")
            .run(option.id);
        } else if (change === "削除") {
          sqlite.prepare("delete from quiz_options where id = ?").run(option.id);
        } else {
          sqlite
            .prepare(
              "insert into quiz_options (id, question_id, label) values ('extra-option', ?, '追加')",
            )
            .run(id);
        }

        sqlite.exec(quizSql);
        const updated = question.get(id);
        expect(Number(updated?.updated_at)).toBeGreaterThan(1);
        expect(updated).toEqual({ ...original, updated_at: updated?.updated_at });

        // 時計を待たず、再 seed が同じ秒でも不要な更新を検出する。
        sqlite.prepare("update quiz_questions set updated_at = 2 where id = ?").run(id);
        const changesBefore = sqlite.prepare("select total_changes() as n").get()?.n;
        sqlite.exec(quizSql);
        expect(question.get(id)?.updated_at).toBe(2);
        expect(sqlite.prepare("select total_changes() as n").get()?.n).toBe(changesBefore);
      } finally {
        sqlite.close();
      }
    },
  );

  it("既定では検証用 seed ユーザーを含む", () => {
    expect(sql).toContain("seed-admin");
    expect(sql).toContain("seed-learner");
    expect(sql).not.toMatch(/insert into (?:public\.)?assignments\b/i);
  });

  it("レビュー画面の検証用の提出を追加し、再 seed でも assignment_id を null に揃える", () => {
    const db = new DatabaseSync(":memory:");
    try {
      const submissionId = "seed-submission-pending-1";
      const expected = {
        assignment_id: null,
        assignment_title: "console.log で文字を出す",
        status: "pending",
      };
      applyMigrations(db);
      db.exec(sql);
      const submission = db.prepare(
        "select assignment_id, assignment_title, status from submissions where id = ?",
      );
      expect(submission.get(submissionId)).toEqual(expected);

      db.prepare(
        "update submissions set assignment_id = 'S0-Ch00-01-print-hello' where id = ?",
      ).run(submissionId);
      db.exec(sql);
      expect(submission.get(submissionId)).toEqual(expected);
    } finally {
      db.close();
    }
  }, 60_000);

  // 面談対策と営業ロールは廃止した。テーブルはマイグレーション 0067 で落としたので、
  // seed が書き戻すと適用後の D1 で INSERT が落ちる。
  it("廃止した面談対策の質問と営業の seed ユーザーを書かない", () => {
    expect(sql).not.toMatch(/interview_questions/);
    expect(sql).not.toContain("seed-sales");
    expect(sql).not.toContain("'sales'");
  });

  it("既存 DB の退役ステージと子レコードを削除し、再利用するステージの登録・修了証と CMS ステージを保持する", () => {
    const stageId = (slug: string) => stableUuid(`course:ses:${slug}`);
    const db = new DatabaseSync(":memory:");
    try {
      applyMigrations(db);
      db.exec(sql);
      db.exec(`insert into profiles (id, tenant_id, role, display_name, created_at)
      values ('upgrade-learner', 'ses', 'student', '受講者', 1)`);

      const retired = stageId("typescript-basics");
      const retiredCsharp = stageId("csharp-foundations");
      db.prepare(`insert into stages (id, tenant_id, slug, title, status, format, created_at, updated_at)
        values (?, 'ses', 'csharp-foundations', 'C# の基礎', 'published', 2, 1, 1)`).run(
        retiredCsharp,
      );
      db.prepare(`insert into sections (id, stage_id, title, "order", created_at)
        values ('old-csharp-section', ?, '旧 C# 単元', 0, 1)`).run(retiredCsharp);
      const retiredTask = "csharp-foundations/u01/q01";
      db.prepare(`insert into tasks (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle)
        values (?, 'old-csharp-section', '旧 C# 課題', 'basic', 'calc', '{"uses":[],"assesses":[]}', 10, 0, 'old', '{}', '{}')`).run(
        retiredTask,
      );
      db.prepare(`insert into stages (id, tenant_id, slug, title, status, created_at, updated_at)
      values (?, 'ses', 'typescript-basics', '旧教材', 'published', 1, 1)`).run(retired);
      db.prepare(`insert into sections (id, stage_id, title, "order", created_at)
      values ('old-section', ?, '旧単元', 0, 1)`).run(retired);
      db.exec(`
      insert into lessons (id, section_id, title, type, "order", created_at, updated_at)
        values ('old-lesson', 'old-section', '旧課題', 'quiz', 0, 1, 1);
      insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at)
        values ('old-progress', 'ses', 'upgrade-learner', 'old-lesson', 1, 1);
      insert into lesson_revisions (lesson_id, revision, source_hash, markdown, source, created_at)
        values ('old-lesson', 1, 'old-hash', '旧本文', 'seed', 1);
      insert into submissions (id, tenant_id, student_id, lesson_id, stage_title, assignment_title, code, submitted_at)
        values ('old-submission', 'ses', 'upgrade-learner', 'old-lesson', '旧教材', '旧課題', '', 1);
      insert into quizzes (id, lesson_id, created_at, updated_at)
        values ('old-quiz', 'old-lesson', 1, 1);
      insert into quiz_questions (id, quiz_id, kind, created_at, updated_at)
        values ('old-question', 'old-quiz', 'single', 1, 1);
      insert into quiz_options (id, question_id) values ('old-option', 'old-question');
      insert into quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, submitted_at)
        values ('old-attempt', 'ses', 'old-quiz', 'upgrade-learner', 1, 1, 1, 1);
    `);
      const reused = [
        "html-css-basics",
        "javascript-basics",
        "ui-components-basics",
        "react-basics",
        "sql-basics",
        "auth-basics",
      ];
      for (const slug of ["typescript-basics", "csharp-foundations", ...reused]) {
        db.prepare(`insert into enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at)
        values (?, 'ses', 'upgrade-learner', ?, 'active', 1)`).run(
          `enrollment-${slug}`,
          stageId(slug),
        );
        db.prepare(`insert into certificates (id, tenant_id, user_id, stage_id, cert_code, stage_title, recipient_name, tenant_name, issued_at)
        values (?, 'ses', 'upgrade-learner', ?, ?, '旧教材', '受講者', 'SES', 1)`).run(
          `certificate-${slug}`,
          stageId(slug),
          `CERT-${slug}`,
        );
      }
      db.prepare(`insert into announcements (id, tenant_id, stage_id, title, created_at, published_at)
      values ('old-announcement', 'ses', ?, '旧ステージのお知らせ', 1, 1)`).run(retired);
      db.exec(`insert into stages (id, tenant_id, slug, title, status, created_at, updated_at)
      values ('cms-stage', 'ses', 'web-fundamentals', 'CMS 教材', 'published', 1, 1);
      insert into sections (id, stage_id, title, "order", created_at)
      values ('cms-section', 'cms-stage', 'CMS 単元', 0, 1)`);

      // 引き継ぐ stage の旧レッスンも消す。FK のない進捗・提出だけ残る事故を検出する。
      const html = stageId("html-css-basics");
      db.prepare(`insert into sections (id, stage_id, title, "order", created_at)
        values ('reused-old-section', ?, '旧単元', 99, 1)`).run(html);
      db.exec(`
        insert into lessons (id, section_id, title, type, "order", created_at, updated_at)
          values ('reused-old-lesson', 'reused-old-section', '旧本文', 'text', 0, 1, 1);
        insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at)
          values ('reused-old-progress', 'ses', 'upgrade-learner', 'reused-old-lesson', 1, 1);
        insert into submissions (id, tenant_id, student_id, lesson_id, stage_title, assignment_title, code, submitted_at)
          values ('reused-old-submission', 'ses', 'upgrade-learner', 'reused-old-lesson', 'HTML/CSS', '旧課題', '', 1);
      `);
      const retainedLesson = db
        .prepare(`select l.id from lessons l join sections s on s.id = l.section_id
        where s.stage_id = ? and s.id <> 'reused-old-section' limit 1`)
        .get(html) as { id: string };
      db.prepare(`insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at)
        values ('retained-progress', 'ses', 'upgrade-learner', ?, 1, 1)`).run(retainedLesson.id);

      const problemTaskId = "devlab-ts-ch01/u01-let-const/q01";
      const oldTaskLesson = stableUuid("lesson:ses:devlab-ts-ch01:task-u01-let-const-q01");
      db.prepare(`insert into lessons (id, section_id, title, type, created_at, updated_at)
        select ?, section_id, '旧課題文', 'text', 1, 1 from tasks where id = ?`).run(
        oldTaskLesson,
        problemTaskId,
      );
      db.prepare("update tasks set lesson_id = ? where id = ?").run(oldTaskLesson, problemTaskId);
      db.prepare(`insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at)
        values ('task-lesson-progress', 'ses', 'upgrade-learner', ?, 0, 1)`).run(oldTaskLesson);
      db.prepare(`insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at)
        select 'problem-lesson-progress', 'ses', 'upgrade-learner', id, 1, 1
        from lessons where problem_task_id = ? order by "order" limit 1`).run(problemTaskId);

      // 同じ seed を再適用しても削除・履歴作成が増殖しない。
      db.exec(sql);
      const revisions = db.prepare("select count(*) as count from lesson_revisions").get();
      db.exec(sql);
      expect(db.prepare("select count(*) as count from lesson_revisions").get()).toEqual(revisions);
      expect(db.prepare("select id from stages where id = ?").get(retired)).toBeUndefined();
      expect(db.prepare("select id from stages where id = ?").get(retiredCsharp)).toBeUndefined();
      for (const [table, column, value] of [
        ["sections", "id", "old-section"],
        ["sections", "id", "reused-old-section"],
        ["lessons", "id", "reused-old-lesson"],
        ["lesson_progress", "id", "reused-old-progress"],
        ["lessons", "id", oldTaskLesson],
        ["lesson_progress", "id", "task-lesson-progress"],
        ["submissions", "id", "reused-old-submission"],
        ["lessons", "id", "old-lesson"],
        ["lesson_progress", "id", "old-progress"],
        ["lesson_revisions", "lesson_id", "old-lesson"],
        ["submissions", "id", "old-submission"],
        ["quizzes", "id", "old-quiz"],
        ["quiz_questions", "id", "old-question"],
        ["quiz_options", "id", "old-option"],
        ["quiz_attempts", "id", "old-attempt"],
        ["enrollments", "id", "enrollment-typescript-basics"],
        ["certificates", "id", "certificate-typescript-basics"],
        ["sections", "id", "old-csharp-section"],
        ["tasks", "id", retiredTask],
        ["enrollments", "id", "enrollment-csharp-foundations"],
        ["certificates", "id", "certificate-csharp-foundations"],
      ] as const) {
        expect(
          db.prepare(`select * from ${table} where ${column} = ?`).get(value),
          table,
        ).toBeUndefined();
      }
      expect(
        db.prepare("select stage_id from announcements where id = 'old-announcement'").get(),
      ).toEqual({ stage_id: null });
      for (const slug of reused) {
        expect(db.prepare("select id from stages where slug = ?").get(slug)).toEqual({
          id: stageId(slug),
        });
        expect(
          db.prepare("select stage_id from enrollments where id = ?").get(`enrollment-${slug}`),
        ).toEqual({ stage_id: stageId(slug) });
        expect(
          db.prepare("select stage_id from certificates where id = ?").get(`certificate-${slug}`),
        ).toEqual({ stage_id: stageId(slug) });
      }
      expect(db.prepare("select title from stages where id = 'cms-stage'").get()).toEqual({
        title: "CMS 教材",
      });
      expect(db.prepare("select stage_id from sections where id = 'cms-section'").get()).toEqual({
        stage_id: "cms-stage",
      });
      expect(
        db.prepare("select lesson_id from lesson_progress where id = 'retained-progress'").get(),
      ).toEqual({ lesson_id: retainedLesson.id });
      expect(db.prepare("select lesson_id from tasks where id = ?").get(problemTaskId)).toEqual({
        lesson_id: null,
      });
      expect(
        db
          .prepare("select completed from lesson_progress where id = 'problem-lesson-progress'")
          .get(),
      ).toEqual({ completed: 1 });
      expect(db.prepare("pragma foreign_key_check").all()).toEqual([]);
    } finally {
      db.close();
    }
  }, 60_000);
});

describe("export-seed-sql (sqlite, CONTENT_ONLY)", () => {
  const sql = exportSql(true);

  it("検証用 fixture を出さない", () => {
    expect(sql).not.toContain("seed-admin");
    expect(sql).not.toContain("seed-learner");
    expect(sql).not.toMatch(/insert into (?:public\.)?submissions\b/i);
    expect(sql).not.toContain("seed-enrollment-");
  });

  it("教材ステージは残す", () => {
    expect(sql).toContain("'salesforce-dev-basics'");
    expect(sql).toMatch(/insert into lessons /);
  });

  it("解答例の削除指定を private の素材・公開 bundle・seed SQL に入れない", () => {
    const control = readFileSync(
      new URL(
        "../../content/stages/html-css-basics/modules/u00-files/tasks/files/private/solution/.stella-solution.json",
        import.meta.url,
      ),
    );
    expect(sql).not.toContain(".stella-solution.json");
    expect(sql).not.toContain(control.toString("base64"));
    expect(sql).not.toContain("solutionRemoves");
    expect(sql).not.toContain("mutantRemoves");
  });

  it("課題の private/ は task_private にだけ入り、配布 bundle・レッスンに出ない", () => {
    const stagesDir = new URL("../../content/stages/", import.meta.url);
    const taskDir = new URL(
      "dev-env-basics/modules/u02-first-task/tasks/q01-first-page/",
      stagesDir,
    );
    const statements = sql.split("\n");
    for (const file of [new URL("private/solution/src/q01-first-page.html", taskDir)]) {
      const encoded = readFileSync(file).toString("base64");
      const carrying = statements.filter((line) => line.includes(encoded));
      expect(carrying.length, file.pathname).toBeGreaterThan(0);
      // 非公開の素材は task_private と、その版 (task_private_versions、#33) にだけ入る。
      expect(
        carrying.every(
          (line) =>
            line.startsWith("insert into task_private ") ||
            line.startsWith("insert into task_private_versions "),
        ),
        file.pathname,
      ).toBe(true);
    }
  });

  it("最初の課題は手順のあとに問題レッスンを置き、課題文レッスンと固定した開始点を持たない", () => {
    const stage = "dev-env-basics";
    const taskId = "dev-env-basics/u02-first-task/q01-first-page";
    const steps = lessonUuid("ses", stage, "steps-0-1");
    const problem = lessonUuid(
      "ses",
      stage,
      "problem-u02-first-task-q01-first-page-q01-first-page",
    );
    const readme = lessonUuid("ses", stage, "task-u02-first-task-q01-first-page");
    // 問題レッスンの本文は複数行なので、行ではなく ";\n" 区切りの 1 文として取る。
    const lessonRows = sql
      .split(";\n")
      .filter((statement) => statement.startsWith("insert into lessons "));
    expect(lessonRows.some((line) => line.includes(`select '${readme}', s.id,`))).toBe(false);
    expect(lessonRows.find((line) => line.includes(`select '${steps}', s.id,`))).toContain(
      "'はじめての課題の手順', 'text', 4,",
    );
    const problemRow = lessonRows.find((line) => line.includes(`select '${problem}', s.id,`));
    expect(problemRow).toContain("'問1 最初のページを作る', 'text', 5,");
    expect(problemRow).toContain(`'${taskId}', 'q01-first-page'`);
    expect(sql).toMatch(
      new RegExp(
        `insert into tasks \\([^)]*lesson_id\\) values \\('${taskId}',.*null\\) on conflict`,
      ),
    );
    expect(sql).not.toContain("task_fixed_starts");
  });

  it("checkout の範囲のコーディング規則だけを入れ替える", () => {
    const statements = sql
      .split("\n")
      .filter(
        (line) =>
          line.startsWith("insert into coding_rules ") ||
          line.startsWith("delete from coding_rules "),
      );
    const prune = statements.find((line) => line.startsWith("delete from coding_rules "));
    expect(prune).toMatch(/^delete from coding_rules where scope in \('common',/);
    expect(prune).toContain("'dev-env-basics'");
    expect(prune).toContain("'python-basics'");
    expect(prune).toContain(" and id not in (");
    expect(sql).not.toMatch(/^delete from coding_rules;$/m);
    expect(sql).not.toMatch(/^delete from coding_rules where id not in /m);

    const db = new DatabaseSync(":memory:");
    db.exec(`create table coding_rules (
      id text primary key not null,
      scope text not null,
      position integer not null,
      title text not null,
      statement text not null,
      applies_to text not null,
      introduced_in text not null,
      exception text,
      content_hash text not null
    )`);
    const insert = db.prepare(
      `insert into coding_rules (id, scope, position, title, statement, applies_to, introduced_in, content_hash)
       values (?, ?, 0, 't', 's', 'a', 'dev-env-basics', 'h')`,
    );
    insert.run("EXT-OLD-01", "not-in-this-checkout");
    insert.run("CR-NOT-IN-SOURCE-99", "common");
    insert.run("PY-NOT-IN-SOURCE-99", "python-basics");
    for (const line of statements) db.exec(line);
    const ids = (
      db.prepare("select id from coding_rules").all() as {
        id: string;
      }[]
    ).map((row) => row.id);
    expect(ids).toContain("EXT-OLD-01");
    expect(ids).not.toContain("CR-NOT-IN-SOURCE-99");
    expect(ids).not.toContain("PY-NOT-IN-SOURCE-99");
    expect(ids).toContain("DEV-HTML-01");
  });

  it("デモステージの削除は本番 seed でも出す", () => {
    expect(sql).toContain(
      `delete from stages where id = '${stableUuid("course:ses:web-fundamentals")}'`,
    );
    expect(sql).not.toContain("Web開発基礎");
  });
});

const legacyTaskLessonId = vi.hoisted(() => "task-fixture-unit-q01-legacy");
const longQuizSource = vi.hoisted(() => "'".repeat(39_997) + "😀日本語".repeat(10_000));
const shortQuizSource = vi.hoisted(() => "短いクイズの本文 '例'\n");

// quiz は教材ステージにだけ紐づける。fixtures 側に同じ lesson.id が現れても
// quiz を生やさないガードが消えたら落ちるよう、@stella/content を差し替えて検証する。
vi.mock("@stella/content", async () => {
  const collidingLessonId = "l1";

  return {
    // この差し替えはステージの中身だけを見る。規則を消す範囲は checkout を読まない。
    listCodingRuleScopes: () => ["common"],
    buildContentManifest: () => ({
      tasks: [],
      units: [],
      stages: [
        {
          id: "claude-developer-foundations",
          title: "Claude の基礎（テスト用）",
          sections: [
            {
              id: "fixture-unit",
              title: "単元",
              lessons: [{ id: legacyTaskLessonId, title: "課題文", type: "text" }],
            },
          ],
        },
        {
          id: "salesforce-dev-basics",
          title: "教材ステージ（テスト用）",
          placement: {
            problems: [{ task_id: "fixture/unit/calc", problem_id: "q01" }],
            passRate: 0.8,
            questions: Array.from({ length: 5 }, (_, i) => ({
              kind: "single",
              prompt: `問 ${i + 1}`,
              body: "",
              explanation: "非公開の解説",
              options: [
                { label: "選択肢A", isCorrect: true },
                { label: "選択肢B", isCorrect: false },
              ],
            })),
          },
          sections: [
            {
              id: "s1",
              title: "セクション 1",
              lessons: [
                { id: collidingLessonId, title: "確認クイズ", type: "quiz" },
                { id: "short-revision-quiz", title: "短いクイズ", type: "quiz" },
              ],
            },
          ],
        },
      ],
      quizzes: [
        { lessonId: collidingLessonId, sourceText: longQuizSource },
        { lessonId: "short-revision-quiz", sourceText: shortQuizSource },
      ].map((quiz) => ({
        ...quiz,
        stageId: "salesforce-dev-basics",
        passScore: 80,
        questions: [
          { prompt: "問", explanation: "解説", options: [{ label: "正", isCorrect: true }] },
        ],
      })),
    }),
  };
});

describe("教材レッスンの seed", () => {
  let statements: string[] = [];
  const revisionStatements = (id: string) =>
    statements.filter(
      (statement) =>
        /^(?:insert into|update|delete from) lesson_revisions /.test(statement) &&
        statement.includes(`'${id}'`),
    );

  beforeAll(async () => {
    vi.stubEnv("DIALECT", "sqlite");
    const logs: string[] = [];
    const spy = vi.spyOn(console, "log").mockImplementation((s) => {
      logs.push(String(s));
    });
    try {
      await import("./export-seed-sql.js");
      statements = splitSqlStatements(logs.join("\n"));
    } finally {
      spy.mockRestore();
      vi.unstubAllEnvs();
    }
    // fixtures / problems を丸ごと in-process で読み込むので既定の 5s では足りない。
  }, 60_000);

  it("同じ lesson.id を持つ fixtures レッスンには quiz を emit しない", () => {
    // 教材ステージ側の 2 件だけ。ガードが無ければ fixtures 側でも emit されて 3 件になる。
    expect(
      statements.filter((statement) => statement.startsWith("insert into quizzes ")),
    ).toHaveLength(2);
  });

  it("飛び級テストを配り、再 seed で古い行だけを削除する", () => {
    const id = stableUuid("course:ses:salesforce-dev-basics");
    const removedId = stableUuid("course:ses:claude-developer-foundations");
    const db = new DatabaseSync(":memory:");
    const placementSql = statements
      .filter((stmt) => /^(insert into|delete from) placement_/.test(stmt))
      .join("\n");
    try {
      applyMigrations(db);
      db.exec("INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1)");
      db.prepare(
        "INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at) VALUES (?, 'ses', 'salesforce-dev-basics', 'S', 1, 1)",
      ).run(id);
      db.exec(placementSql);
      expect(placementSql).not.toContain("非公開の解説");
      expect(db.prepare("SELECT pass_rate, problems FROM placement_tests").get()).toEqual({
        pass_rate: 0.8,
        problems: JSON.stringify([{ task_id: "fixture/unit/calc", problem_id: "q01" }]),
      });
      expect(db.prepare("SELECT id FROM placement_questions").all()).toHaveLength(5);
      expect(db.prepare("SELECT id FROM placement_options").all()).toHaveLength(10);
      const changes = db.prepare("SELECT total_changes() AS count");
      const before = changes.get();
      db.exec(placementSql);
      expect(changes.get()).toEqual(before);
      db.prepare(
        "INSERT INTO placement_questions VALUES ('old-question', ?, 7, 'single', '旧問', '', 1)",
      ).run(id);
      db.exec(`INSERT INTO placement_options VALUES ('old-option', 'old-question', '旧選択肢', 1, 0);
        INSERT INTO placement_options SELECT 'extra-option', id, '余分', 0, 2 FROM placement_questions WHERE "order" = 0`);
      db.exec(placementSql);
      expect(db.prepare("SELECT id FROM placement_questions").all()).toHaveLength(5);
      expect(db.prepare("SELECT id FROM placement_options").all()).toHaveLength(10);
      // fixture で placement を外したステージの設定と出題だけを削除する。
      db.prepare(
        "INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at) VALUES (?, 'ses', 'claude-developer-foundations', '旧設定', 1, 1)",
      ).run(removedId);
      db.prepare("INSERT INTO placement_tests VALUES (?, 0.8, '[]', 'old', 1)").run(removedId);
      db.prepare(
        "INSERT INTO placement_questions VALUES ('removed-question', ?, 0, 'single', '旧問', '', 1)",
      ).run(removedId);
      db.exec(
        "INSERT INTO placement_options VALUES ('removed-option', 'removed-question', '旧選択肢', 1, 0)",
      );
      db.exec(placementSql);
      expect(db.prepare("SELECT stage_id FROM placement_tests").all()).toEqual([{ stage_id: id }]);
      expect(db.prepare("SELECT id FROM placement_options").all()).toHaveLength(10);
    } finally {
      db.close();
    }
  });

  it.each([false, true])(
    "長いクイズの本文を D1 の上限内で保存する (中断あり: %s)",
    (interrupted) => {
      const id = lessonUuid("ses", "salesforce-dev-basics", "l1");
      const revision = revisionStatements(id);
      expect(
        revision.filter((statement) => statement.startsWith("update ")).length,
      ).toBeGreaterThan(1);
      for (const statement of revision)
        expect(Buffer.byteLength(statement)).toBeLessThan(MAX_CHUNK_BYTES);

      const db = new DatabaseSync(":memory:");
      try {
        db.exec(`
        create table lessons (id text primary key);
        create table lesson_revisions (
          lesson_id text references lessons(id), revision integer, source_hash text,
          markdown text, source text, created_by text, created_at integer,
          primary key (lesson_id, revision)
        );
      `);
        db.prepare("insert into lessons (id) values (?)").run(id);
        const rows = db.prepare("select revision, markdown from lesson_revisions");
        if (interrupted) {
          db.exec(revision.slice(0, 3).join("\n"));
          expect(rows.get()?.markdown).not.toBe(longQuizSource);
        }
        const sql = revision.join("\n");
        db.exec(sql);
        expect(rows.all()).toEqual([{ revision: 1, markdown: longQuizSource }]);
        const changes = db.prepare("select total_changes() as count");
        const before = changes.get();
        db.exec(sql);
        expect(rows.all()).toEqual([{ revision: 1, markdown: longQuizSource }]);
        expect(changes.get()).toEqual(before);
      } finally {
        db.close();
      }
    },
  );

  it("短いクイズの本文は従来の insert 1 文で保存する", () => {
    const id = lessonUuid("ses", "salesforce-dev-basics", "short-revision-quiz");
    const hash = createHash("sha256").update(shortQuizSource).digest("hex");
    expect(revisionStatements(id)).toEqual([
      `delete from lesson_revisions where lesson_id = '${id}' and source_hash = 'pre-versioning';`,
      [
        "insert into lesson_revisions (lesson_id, revision, source_hash, markdown, source, created_by, created_at)",
        `select '${id}', coalesce((select max(r.revision) from lesson_revisions r where r.lesson_id = '${id}'), 0) + 1, '${hash}', '短いクイズの本文 ''例''\n', 'seed', null, cast(unixepoch('subsec') * 1000 as integer)`,
        `from lessons l where l.id = '${id}'`,
        `and coalesce((select r.source_hash from lesson_revisions r where r.lesson_id = '${id}' order by r.revision desc limit 1), '') <> '${hash}';`,
      ].join(" "),
    ]);
  });

  it("基礎の旧形式の課題文にも、新しい名前空間で UUID を発行する", () => {
    for (const revision of [undefined, 2]) {
      const key =
        revision === undefined ? legacyTaskLessonId : `${legacyTaskLessonId}@r${revision}`;
      const uuid = lessonUuid("ses", "claude-developer-foundations", legacyTaskLessonId, revision);
      expect(uuid).not.toBe(stableUuid(`lesson:ses:claude-developer-foundations:${key}`));
      expect(uuid).toBe(stableUuid(`lesson:ses:claude-developer-foundations@2:${key}`));
    }
    const uuid = lessonUuid("ses", "claude-developer-foundations", legacyTaskLessonId);
    expect(statements.some((s) => s.startsWith("insert into lessons ") && s.includes(uuid))).toBe(
      true,
    );
  });
});
