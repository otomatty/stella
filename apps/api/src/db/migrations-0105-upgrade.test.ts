import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { URL } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const TAG = "0105_reset_claude_developer_foundations";
const SLUG = "claude-developer-foundations";
const journal = JSON.parse(
  readFileSync(new URL("../../drizzle/meta/_journal.json", import.meta.url), "utf8"),
) as { entries: { idx: number; tag: string }[] };

// 明示削除と CASCADE の全対象。各表に対象・別講座・別 tenant の行を入れる。
const removedTables = [
  "sections",
  "content_units",
  "lessons",
  "lesson_revisions",
  "lesson_progress",
  "lesson_comments",
  "lesson_comment_mentions",
  "lesson_comment_posts",
  "tasks",
  "task_private",
  "task_private_versions",
  "task_revisions",
  "task_fixed_starts",
  "task_fixed_start_uses",
  "task_help_opens",
  "task_progress",
  "task_problem_results",
  "task_local_runs",
  "task_problem_steps",
  "task_refs",
  "variant_reviews",
  "quizzes",
  "quiz_questions",
  "quiz_options",
  "quiz_attempts",
  "review_cards",
  "review_logs",
  "submissions",
  "submission_files",
  "submission_reviews",
  "skill_evidence",
  "ai_review_jobs",
  "ai_reviews",
  "submission_checks",
  "ai_review_overrides",
  "notifications",
  "integration_events",
  "group_activity_reactions",
] as const;

let db: DatabaseSync;

function applyMigration(tag: string) {
  const sql = readFileSync(new URL(`../../drizzle/${tag}.sql`, import.meta.url), "utf8");
  for (const statement of sql.split("--> statement-breakpoint")) {
    if (statement.trim()) db.exec(statement);
  }
}

function reset() {
  // D1 と同じく FK を有効にしたトランザクション内で、実際の SQL を適用する。
  expect(db.prepare("PRAGMA foreign_keys").get()).toEqual({ foreign_keys: 1 });
  db.exec("BEGIN");
  try {
    applyMigration(TAG);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function insert(table: string, row: Record<string, string | number | null>) {
  const columns = Object.keys(row)
    .map((key) => `"${key}"`)
    .join(", ");
  const placeholders = Object.keys(row)
    .map(() => "?")
    .join(", ");
  db.prepare(`INSERT INTO ${table} (${columns}) VALUES (${placeholders})`).run(
    ...Object.values(row),
  );
}

function rows(table: string): string[] {
  return db
    .prepare(`SELECT * FROM ${table}`)
    .all()
    .map((row) => JSON.stringify(row))
    .sort();
}

function snapshot(): Map<string, string[]> {
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
    .all() as { name: string }[];
  return new Map(tables.map(({ name }) => [name, rows(name)]));
}

function seedStage(id: string, tenantId = "ses", slug = SLUG) {
  const user = `user-${tenantId}`;
  const common = { tenant_id: tenantId, user_id: user };
  const time = { created_at: 1, updated_at: 1 };
  const lesson = `${id}-lesson`;
  const task = `${id}-task`;
  const section = `${id}-section`;
  insert("stages", { id, tenant_id: tenantId, slug, title: id, ...time });
  insert("sections", { id: section, stage_id: id, title: id, created_at: 1 });
  insert("content_units", {
    section_id: section,
    planned_hours: 1,
    skills: "[]",
    reuses: "[]",
    references: "[]",
  });
  insert("lessons", {
    id: lesson,
    section_id: section,
    title: id,
    type: "video",
    video_path: `${id}/old.mp4`,
    video_issue: "old issue",
    video_scenes: "[]",
    ...time,
  });
  insert("lesson_revisions", {
    lesson_id: lesson,
    revision: 1,
    source_hash: "old",
    markdown: "old content",
    created_at: 1,
  });
  insert("lesson_progress", {
    id: `${id}-progress`,
    ...common,
    lesson_id: lesson,
    completed: 1,
    watched_sec: 123,
    updated_at: 1,
  });
  insert("tasks", {
    id: task,
    section_id: section,
    title: id,
    kind: "practice",
    pattern: `${id}-pattern`,
    skills: "[]",
    estimated_minutes: 10,
    order: 0,
    content_hash: "old",
    definition: "{}",
    bundle: "{}",
    lesson_id: lesson,
  });
  insert("task_private", { task_id: task, files: "{}" });
  insert("task_private_versions", {
    task_id: task,
    private_hash: "private",
    files: "{}",
    created_at: 1,
  });
  insert("task_revisions", {
    task_id: task,
    content_hash: "old",
    private_hash: "private",
    definition: "{}",
    bundle: "{}",
    created_at: 1,
  });
  insert("task_fixed_starts", { task_id: task, content_hash: "old", files: "{}" });
  insert("task_fixed_start_uses", {
    ...common,
    task_id: task,
    content_hash: "old",
    used_at: 1,
    covered_task_ids: JSON.stringify([task]),
  });
  insert("task_help_opens", {
    ...common,
    task_id: task,
    item: "hint",
    content_hash: "old",
    private_hash: "private",
    opened_at: 1,
  });
  insert("task_progress", {
    user_id: user,
    task_id: task,
    status: "passed",
    content_hash: "old",
    passed_at: 1,
    updated_at: 1,
  });
  insert("task_problem_results", {
    user_id: user,
    task_id: task,
    problem_id: "q1",
    content_hash: "old",
    path: "main.ts",
    code: "old",
    sha256: "hash",
    first_passed_at: 1,
    updated_at: 1,
  });
  insert("task_local_runs", {
    ...common,
    task_id: task,
    content_hash: "old",
    last_outcome: "failed",
    failed_runs: 3,
    first_run_at: 1,
    last_run_at: 1,
  });
  insert("task_problem_steps", {
    task_id: task,
    problem_id: "q1",
    step_lesson_id: lesson,
    after_lesson_id: lesson,
    position: 0,
  });
  insert("task_refs", { task_id: task, problem_id: "q1", lesson_id: lesson, position: 0 });
  for (const step of [1, 2]) {
    insert("variant_reviews", {
      id: `${id}-variant-${step}`,
      ...common,
      pattern: `${id}-pattern`,
      step,
      purpose: "day3",
      anchor_at: 1,
      due_on: "2026-11-29",
      variant_task_id: step === 1 ? task : null,
      ...time,
    });
  }
  const quiz = `${id}-quiz`;
  const question = `${id}-question`;
  insert("quizzes", { id: quiz, lesson_id: lesson, source: "knowledge", ...time });
  insert("quiz_questions", { id: question, quiz_id: quiz, kind: "single", ...time });
  insert("quiz_options", { id: `${id}-option`, question_id: question });
  insert("quiz_attempts", {
    id: `${id}-attempt`,
    ...common,
    quiz_id: quiz,
    score: 1,
    max_score: 1,
    passed: 1,
    submitted_at: 1,
  });
  insert("review_cards", {
    id: `${id}-card`,
    ...common,
    question_id: question,
    due_date: "2026-11-29",
    last_reviewed_at: 1,
    created_at: 1,
  });
  insert("review_logs", {
    id: `${id}-log`,
    ...common,
    card_id: `${id}-card`,
    question_id: question,
    correct: 1,
    answered_at: 1,
  });
  for (const suffix of ["thread", "reply"]) {
    const comment = `${id}-${suffix}`;
    insert("lesson_comments", {
      id: comment,
      lesson_id: lesson,
      user_id: user,
      body: "old",
      parent_id: suffix === "reply" ? `${id}-thread` : null,
      created_at: 1,
    });
    insert("lesson_comment_mentions", { comment_id: comment, user_id: user });
    insert("lesson_comment_posts", { id: comment, user_id: user, created_at: 1 });
  }
  // lesson_id が null の新形式、task_id が null の旧形式、両方を持つ提出を検証する。
  for (const mode of ["task", "lesson", "both"]) {
    const submission = `${id}-submission-${mode}`;
    const ai = `${submission}-ai`;
    insert("submissions", {
      id: submission,
      tenant_id: tenantId,
      student_id: user,
      lesson_id: mode === "task" ? null : lesson,
      task_id: mode === "lesson" ? null : task,
      stage_title: id,
      assignment_title: id,
      code: "old",
      submitted_at: 1,
      verdict: "pass",
      reviewed_at: 1,
      review_source: "ai",
    });
    insert("submission_files", {
      submission_id: submission,
      path: "main.ts",
      object_key: `submissions/${user}/${submission}/0`,
      sha256: "hash",
      bytes: 3,
    });
    insert("submission_reviews", {
      id: `${submission}-review`,
      submission_id: submission,
      source: "human",
      verdict: "pass",
      notes: "old",
      created_at: 1,
    });
    insert("skill_evidence", {
      id: `${submission}-evidence`,
      ...common,
      skill_id: "skill",
      level: "independent",
      submission_id: submission,
      assisted: 0,
      created_at: 1,
    });
    insert("ai_review_jobs", {
      submission_id: submission,
      tenant_id: tenantId,
      next_attempt_at: 1,
      enqueued_at: 1,
    });
    insert("ai_reviews", {
      id: ai,
      submission_id: submission,
      tenant_id: tenantId,
      task_id: task,
      task_content_hash: "old",
      task_kind: "practice",
      outcome: "confirmed",
      prompt_version: "v1",
      threshold_version: "v1",
      created_at: 1,
    });
    insert("submission_checks", {
      id: `${submission}-check`,
      tenant_id: tenantId,
      submission_id: submission,
      ai_review_id: ai,
      result: "confirmed",
      created_at: 1,
    });
    insert("ai_review_overrides", {
      id: `${submission}-override`,
      tenant_id: tenantId,
      submission_id: submission,
      ai_review_id: ai,
      source: "post-check",
      ai_verdict: "pass",
      human_verdict: "resubmit",
      created_at: 1,
    });
    // task_id のないイベントは CASCADE しないため、明示削除の確認に使う。
    insert("integration_events", {
      id: `${submission}-event`,
      type: "task_passed",
      occurred_at: 1,
      user_id: user,
      stage_id: id,
      submission_id: submission,
    });
  }
  const payloads = [
    { lesson_id: lesson },
    { task_id: task },
    { submission_id: `${id}-submission-task` },
    { task_ids: ["unrelated", task] },
    { submission_ids: ["unrelated", `${id}-submission-lesson`] },
    { quiz_id: quiz },
    { comment_id: `${id}-reply` },
    { thread_id: `${id}-thread` },
  ];
  for (const [index, payload] of payloads.entries()) {
    insert("notifications", {
      id: `${id}-notice-${index}`,
      ...common,
      type: "learner_stumble",
      payload: JSON.stringify(payload),
      created_at: 1,
    });
  }
  insert("group_activity_reactions", {
    group_id: "group",
    kind: "task_pass",
    target_profile_id: user,
    ref: task,
    from_profile_id: user,
    emoji: "clap",
    created_at: 1,
  });

  // 保持する行。修了済みの登録も内容を変えず残す。
  insert("enrollments", {
    id: `${id}-enrollment`,
    ...common,
    stage_id: id,
    status: "completed",
    enrolled_at: 1,
    completed_at: 2,
  });
  insert("stage_grants", {
    id: `${id}-grant`,
    tenant_id: tenantId,
    stage_id: id,
    profile_id: user,
    granted_at: 1,
  });
  insert("stage_unlocks", {
    id: `${id}-unlock`,
    ...common,
    stage_id: id,
    via: "staff",
    unlocked_at: 1,
  });
  insert("certificates", {
    id: `${id}-certificate`,
    ...common,
    stage_id: id,
    cert_code: `${id}-code`,
    issued_at: 1,
    recipient_name: user,
    stage_title: id,
    tenant_name: tenantId,
  });
  insert("audit_logs", {
    id: `${id}-audit`,
    tenant_id: tenantId,
    action: "submission.review",
    target_type: "submission",
    target_id: `${id}-submission-task`,
    created_at: 1,
  });
}

beforeEach(() => {
  db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = OFF");
  const entries = [...journal.entries].sort((a, b) => a.idx - b.idx);
  const index = entries.findIndex((entry) => entry.tag === TAG);
  expect(index).toBeGreaterThan(0);
  expect(entries[index - 1]?.tag).toBe("0104_stage_offers");
  for (const entry of entries.slice(0, index)) applyMigration(entry.tag);
  db.exec("PRAGMA foreign_keys = ON");
  for (const tenant of ["ses", "other-tenant"]) {
    insert("tenants", { id: tenant, name: tenant, created_at: 1, updated_at: 1 });
    insert("profiles", {
      id: `user-${tenant}`,
      tenant_id: tenant,
      display_name: tenant,
      created_at: 1,
    });
  }
  insert("skills", { id: "skill", title: "Skill" });
  insert("integration_clients", {
    id: "client",
    name: "client",
    token_hash: "hash",
    token_prefix: "prefix",
    created_at: 1,
    updated_at: 1,
  });
  insert("groups", {
    id: "group",
    name: "group",
    client_id: "client",
    external_key: "group",
    created_at: 1,
    updated_at: 1,
  });
  insert("group_members", { group_id: "group", profile_id: "user-ses", joined_at: 1 });
});

afterEach(() => db.close());

describe("0105: Claude 講座の本番データを seed の前に片付ける", () => {
  it("子を全削除し、他講座・別 tenant の同名講座と保持対象は値まで変えない", () => {
    seedStage("target");
    const targetRows = new Map(
      removedTables.map((table) => {
        const removed =
          table === "integration_events"
            ? rows(table).filter((row) => {
                const event = JSON.parse(row) as {
                  task_id: string | null;
                  submission_id: string | null;
                };
                return event.task_id !== null || event.submission_id !== null;
              })
            : rows(table);
        expect(removed.length, `${table} の対象データ`).toBeGreaterThan(0);
        return [table, new Set(removed)] as const;
      }),
    );
    seedStage("control", "ses", "another-stage");
    seedStage("foreign", "other-tenant");
    // 同じ文字列でも本文中だけの ID、壊れた JSON、stage だけの通知は消さない。
    for (const [id, payload] of Object.entries({
      text: '{"body":"target-task"}',
      invalid: "not-json",
      stage: '{"stage_id":"target"}',
    })) {
      insert("notifications", {
        id,
        tenant_id: "ses",
        user_id: "user-ses",
        type: "announcement",
        payload,
        created_at: 1,
      });
    }
    expect(db.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
    const before = snapshot();
    const expected = new Map(
      [...before].map(([table, records]) => [
        table,
        records.filter(
          (record) => !targetRows.get(table as (typeof removedTables)[number])?.has(record),
        ),
      ]),
    );

    reset();
    expect(snapshot()).toEqual(expected);
    expect(db.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
    expect(
      db
        .prepare(`SELECT id FROM submissions WHERE task_id IS NOT NULL
      AND NOT EXISTS (SELECT 1 FROM tasks WHERE tasks.id = submissions.task_id)`)
        .all(),
    ).toEqual([]);
    expect(
      db
        .prepare(`SELECT id FROM skill_evidence WHERE NOT EXISTS
      (SELECT 1 FROM submissions WHERE submissions.id = skill_evidence.submission_id)`)
        .all(),
    ).toEqual([]);
    reset();
    expect(snapshot()).toEqual(expected);
  });

  it("他講座と共有する pattern の未出題予約と別 tenant の予約は残す", () => {
    seedStage("target");
    seedStage("control", "ses", "another-stage");
    db.exec("UPDATE tasks SET pattern = 'target-pattern' WHERE id = 'control-task'");
    insert("variant_reviews", {
      id: "foreign-slot",
      tenant_id: "other-tenant",
      user_id: "user-other-tenant",
      pattern: "target-pattern",
      step: 1,
      purpose: "day3",
      anchor_at: 1,
      due_on: "2026-11-29",
      created_at: 1,
      updated_at: 1,
    });
    const reserved = db
      .prepare("SELECT * FROM variant_reviews WHERE variant_task_id IS NULL ORDER BY id")
      .all();
    reset();
    expect(
      db.prepare("SELECT * FROM variant_reviews WHERE variant_task_id IS NULL ORDER BY id").all(),
    ).toEqual(reserved);
    expect(
      db.prepare("SELECT id FROM variant_reviews WHERE id = 'target-variant-1'").all(),
    ).toEqual([]);
    expect(db.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  });

  it("対象の stage が存在しなくても繰り返し成功する", () => {
    seedStage("control", "ses", "another-stage");
    const before = snapshot();
    reset();
    reset();
    expect(snapshot()).toEqual(before);
    expect(db.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  });
});
