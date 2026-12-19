/**
 * Drizzle スキーマ — Cloudflare D1 (SQLite)。
 *
 * 旧 Neon Postgres スキーマを SQLite 向けに移植。 snake_case 列名は
 * `@stella/shared/cms/types` の行型と一致させ、 フロントのマッパーは無変更。
 *
 * 認可は Hono アプリ層 (`lib/authz.ts`) で行う。
 */

import { sql } from "drizzle-orm";
import {
  check,
  customType,
  index,
  integer,
  primaryKey,
  real,
  sqliteTable,
  sqliteView,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
import type { AnySQLiteColumn } from "drizzle-orm/sqlite-core";
import type { ArticleAudience, ArticleStatus } from "@stella/shared/articles/article-api";
import type { BookQuestion } from "@stella/shared/books/book-package";
import type { VideoScene } from "@stella/shared/lessons/comments";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { POINT_LEDGER_KINDS } from "@stella/shared/points";
import type { ReadingQuestion } from "@stella/shared/reading/question";

const uuid = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());
const ts = (name: string) => integer(name, { mode: "timestamp_ms" });
const tsNow = (name: string) =>
  ts(name)
    .notNull()
    .$defaultFn(() => new Date());
const tsNowUpd = (name: string) =>
  ts(name)
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdateFn(() => new Date());
const json = <T>(name: string, fallback: T) =>
  text(name, { mode: "json" }).$type<T>().notNull().default(fallback);

/** 列の JSON を読む。壊れていれば null (読めない記録) にする。 */
export function parseJsonOrNull(value: unknown): unknown {
  if (typeof value !== "string") return value ?? null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

/**
 * 壊れた JSON を読んでも例外にしない、null を許す JSON の列 (#34)。
 *
 * `text(..., { mode: "json" })` は読むときに `JSON.parse` するので、1 列でも壊れた行があると、
 * その行を全列で読む経路 (提出の詳細・判定の確定・AI の処理) がすべて 500 になり、人が確定も
 * できなくなる。読めない値は null として返し、DB の元の文字列は書き換えない (壊れているかは
 * `json_valid` で別に確かめる)。書き込みは `mode: "json"` と同じ `JSON.stringify`。
 */
const safeJson = <T>(name: string) =>
  customType<{ data: T; driverData: string }>({
    dataType: () => "text",
    toDriver: (value) => JSON.stringify(value),
    fromDriver: (value) => parseJsonOrNull(value) as T,
  })(name);

// ---------------------------------------------------------------
// 認証 (Workers 自前 Google OAuth / JWT)
// ---------------------------------------------------------------

/**
 * Login identities. Better Auth's `user` model is this table (lib/better-auth.ts), so an existing
 * id (= profiles.id) stays the same when the user signs in with Google again.
 */
export const authUsers = sqliteTable("auth_users", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  email: text("email").notNull().unique(),
  name: text("name").notNull().default(""),
  emailVerified: integer("email_verified", { mode: "boolean" }).notNull().default(false),
  image: text("image"),
  createdAt: tsNow("created_at"),
  updatedAt: tsNowUpd("updated_at"),
});

/** Better Auth sessions: the web's cookie and the VS Code extension's bearer token. */
export const authSessions = sqliteTable(
  "auth_sessions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => authUsers.id, { onDelete: "cascade" }),
    token: text("token").notNull().unique(),
    expiresAt: ts("expires_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => [index("auth_sessions_user_idx").on(t.userId)],
);

/** Better Auth: the Google account linked to a login identity. */
export const authAccounts = sqliteTable(
  "auth_accounts",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => authUsers.id, { onDelete: "cascade" }),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: ts("access_token_expires_at"),
    refreshTokenExpiresAt: ts("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => [
    index("auth_accounts_user_idx").on(t.userId),
    uniqueIndex("auth_accounts_provider_account_unique").on(t.providerId, t.accountId),
  ],
);

/** Better Auth: short-lived values such as the OAuth state. */
export const authVerifications = sqliteTable(
  "auth_verifications",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: ts("expires_at").notNull(),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => [index("auth_verifications_identifier_idx").on(t.identifier)],
);

export const authOtpCodes = sqliteTable("auth_otp_codes", {
  email: text("email").primaryKey(),
  codeHash: text("code_hash").notNull(),
  expiresAt: ts("expires_at").notNull(),
});

export const authVscodeLinks = sqliteTable("auth_vscode_links", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull(),
  codeHash: text("code_hash").notNull().unique(),
  expiresAt: ts("expires_at").notNull(),
  usedAt: ts("used_at"),
  createdAt: tsNow("created_at"),
});

// ---------------------------------------------------------------
// プロフィール (`tenants` 表は次の migration まで残す)
// ---------------------------------------------------------------

export const tenants = sqliteTable("tenants", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  subtitle: text("subtitle"),
  icon: text("icon"),
  activeCount: integer("active_count").notNull().default(0),
  contactName: text("contact_name"),
  contactEmail: text("contact_email"),
  planSeats: integer("plan_seats"),
  contractStart: text("contract_start"),
  contractEnd: text("contract_end"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  // テストモード (管理画面から切替)。 ON のとき招待 (ユーザー登録) 時にテストデータを投入する。
  testMode: integer("test_mode", { mode: "boolean" }).notNull().default(false),
  createdAt: tsNow("created_at"),
  updatedAt: tsNowUpd("updated_at"),
});

export const profiles = sqliteTable(
  "profiles",
  {
    id: text("id").primaryKey(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    role: text("role", {
      enum: ["student", "admin"],
    })
      .notNull()
      .default("student"),
    displayName: text("display_name").notNull(),
    /**
     * display_name の出所。 招待時は "invite" (メールのローカル部) で作られ、 Google ログイン時に
     * ID トークンの name で "google" へ上書きされる。 本人が設定画面で変更すると "user" になり、
     * 以後 Google 名では上書きしない。
     */
    nameSource: text("name_source", { enum: ["invite", "google", "user"] })
      .notNull()
      .default("invite"),
    initials: text("initials"),
    /** Google アカウントのプロフィール画像 URL。 ログインのたびに最新化する。 */
    avatarUrl: text("avatar_url"),
    email: text("email"),
    disabled: integer("disabled", { mode: "boolean" }).notNull().default(false),
    booksEnabled: integer("books_enabled", { mode: "boolean" }).notNull().default(false),
    hideGroupActivity: integer("hide_group_activity", { mode: "boolean" }).notNull().default(false),
    /** 教材の OS 別ブロック (07 §11) で既定に開く OS。null は端末から推定する。 */
    osPreference: text("os_preference", { enum: ["windows", "macos"] }),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    hideGroupActivityCheck: check(
      "profiles_hide_group_activity_check",
      sql`${t.hideGroupActivity} IN (0, 1)`,
    ),
    emailUnique: uniqueIndex("profiles_email_uq").on(t.email),
    tenantIdentity: uniqueIndex("profiles_tenant_id_uq").on(t.tenantId, t.id),
  }),
);

// ---------------------------------------------------------------
// ステージ / セクション / レッスン / 課題
// ---------------------------------------------------------------

export const stages = sqliteTable(
  "stages",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    slug: text("slug").notNull(),
    format: integer("format").notNull().default(1),
    environment: text("environment"),
    title: text("title").notNull(),
    category: text("category"),
    color: text("color", { enum: ["indigo", "green", "amber", "slate"] }),
    /**
     * 一覧カードのサムネイル画像の R2 キー。教材リポジトリ (`packages/content`) の
     * `stages/<slug>/thumbnail.*` を seed が書き込む。null ならストライプ表示。
     */
    thumbnailPath: text("thumbnail_path"),
    /**
     * スキルツリーの星に出すステージアイコンの R2 キー。教材リポジトリの
     * `stages/<slug>/icon.svg` (単色シルエット) を seed が書き込む。null なら
     * 星は状態グリフ (★/▶/🔒/✨) のまま。
     */
    iconPath: text("icon_path"),
    durationHours: real("duration_hours"),
    description: text("description"),
    /**
     * 前提ステージの **slug** の JSON 配列文字列 (`["html-css-basics"]`)。null / 空配列は
     * 前提なし。すべてクリアするまでこのステージは開けない (スキルツリーのハードロック)。
     *
     * UUID ではなく slug を入れる: 正本は教材リポジトリ (`stages/<slug>/stage.json`) で、
     * そちらは stage UUID を知らない。評価器 (`@stella/shared/skill-map`) も slug で解く。
     * `json()` ヘルパを使わないのは、既存行に既定値を入れずに null のまま足したいため。
     */
    prerequisites: text("prerequisites"),
    /**
     * スキルツリーで線を引く親の **slug** (`prerequisites` のうちの 1 つ)。線・配置・視界は
     * この 1 本で決まり、解放条件は `prerequisites` 全部 (AND) のまま。null は評価器が
     * `prerequisites` の先頭に倒す (前提 1 つのステージは今までどおり線がつく)。
     */
    parent: text("parent"),
    /** 到達説明。「この星をともした人は◯◯ができる」のホバー表示に使う 1 文。 */
    canDo: text("can_do"),
    /** 霧の中の星に見せるテーマ名。視界外のステージはタイトルの代わりにこれだけを出す。 */
    theme: text("theme"),
    /**
     * スキルツリーのカタログ掲載範囲。`catalog` = 全受講者 (既定)。
     * `granted` = 実効の割り当てがある受講者だけカタログに載る (Git 正本の専用のステージ)。
     */
    audience: text("audience", { enum: ["catalog", "granted"] })
      .notNull()
      .default("catalog"),
    /** 講師表示名 (Issue #74)。 未設定 (null / 空) のステージは受講者 UI で講師を表示しない。 */
    instructorName: text("instructor_name"),
    status: text("status", { enum: ["draft", "published", "archived"] })
      .notNull()
      .default("draft"),
    requireAllLessons: integer("require_all_lessons", { mode: "boolean" }).notNull().default(true),
    requireQuizPass: integer("require_quiz_pass", { mode: "boolean" }).notNull().default(true),
    requireAssignmentPass: integer("require_assignment_pass", { mode: "boolean" })
      .notNull()
      .default(true),
    autoIssueCertificate: integer("auto_issue_certificate", { mode: "boolean" })
      .notNull()
      .default(true),
    createdBy: text("created_by"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    tenantSlugUnique: uniqueIndex("stages_tenant_slug_uq").on(t.tenantId, t.slug),
  }),
);

export const sections = sqliteTable(
  "sections",
  {
    id: uuid(),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    order: integer("order").notNull().default(0),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    stageIdx: index("sections_stage_id_idx").on(t.stageId),
  }),
);

export const contentUnits = sqliteTable("content_units", {
  sectionId: text("section_id")
    .primaryKey()
    .references(() => sections.id, { onDelete: "cascade" }),
  plannedHours: real("planned_hours").notNull(),
  skills: json<{ uses: string[]; assesses: string[] }>("skills", { uses: [], assesses: [] }),
  reuses: json<string[]>("reuses", []),
  references: json<unknown[]>("references", []),
});

export const tasks = sqliteTable(
  "tasks",
  {
    id: text("id").primaryKey(),
    sectionId: text("section_id")
      .notNull()
      .references(() => sections.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    kind: text("kind").notNull(),
    pattern: text("pattern").notNull(),
    skills: json<{ uses: string[]; assesses: string[] }>("skills", { uses: [], assesses: [] }),
    estimatedMinutes: real("estimated_minutes").notNull(),
    order: integer("order").notNull(),
    contentHash: text("content_hash").notNull(),
    definition: text("definition").notNull(),
    bundle: text("bundle").notNull(),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    /** seed が課題ごとに作る課題文のレッスン (`lessons.id`)。そのレッスンの「VS Code で開く」が課題を配る。 */
    lessonId: text("lesson_id"),
    /** 退役した類題の親課題 ID。通常課題の一覧・配布・修了判定から履歴を除くために使う。 */
    variantOf: text("variant_of"),
  },
  (t) => ({
    sectionIdx: index("tasks_section_id_idx").on(t.sectionId),
    variantPatternIdx: index("tasks_variant_pattern_idx")
      .on(t.pattern)
      .where(sql`variant_of IS NOT NULL`),
  }),
);

/** 配布した版は seed の更新で上書きしない。 */
export const taskRevisions = sqliteTable(
  "task_revisions",
  {
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    contentHash: text("content_hash").notNull(),
    definition: text("definition").notNull(),
    bundle: text("bundle").notNull(),
    createdAt: tsNow("created_at"),
    /** 廃止した課題のヒント・解答の素材の版へのひも付け。 */
    privateHash: text("private_hash"),
    problemHashes: text("problem_hashes"),
  },
  (t) => ({ pk: primaryKey({ columns: [t.taskId, t.contentHash] }) }),
);

export const taskPrivate = sqliteTable("task_private", {
  taskId: text("task_id")
    .primaryKey()
    .references(() => tasks.id, { onDelete: "cascade" }),
  files: text("files").notNull(),
});

/**
 * 非公開の素材 (`private/` の解答例・観点など、task_private と同じ形の JSON) の版。追記だけで
 * 書き換えない。課題の版 (content_hash) は非公開の素材を含まないので、素材の内容ハッシュ
 * (`private_hash`) で別に版を持つ。提出は受け付けた時点の版を記録し、AI のレビューはその版を読む (0048)。
 * 受講者向けの API では返さない。
 */
export const taskPrivateVersions = sqliteTable(
  "task_private_versions",
  {
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    privateHash: text("private_hash").notNull(),
    files: text("files").notNull(),
    createdAt: tsNow("created_at"),
  },
  (t) => ({ pk: primaryKey({ columns: [t.taskId, t.privateHash] }) }),
);

/**
 * 固定した開始点 (#31)。前の課題の動く実装を含むので通常の配布と分け、受講者が
 * 求めたときだけ返す。`content_hash` は seed 時の課題の版で、今の版と一致するときだけ配る。
 */
export const taskFixedStarts = sqliteTable("task_fixed_starts", {
  taskId: text("task_id")
    .primaryKey()
    .references(() => tasks.id, { onDelete: "cascade" }),
  contentHash: text("content_hash").notNull(),
  files: text("files").notNull(),
});

/**
 * 固定した開始点を受け取った記録。その課題と、開始点が実装を含む前の課題の提出の支援記録に
 * `fixed-start` を足す根拠になる。
 */
export const taskFixedStartUses = sqliteTable(
  "task_fixed_start_uses",
  {
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    contentHash: text("content_hash").notNull(),
    usedAt: tsNow("used_at"),
    /**
     * 受け取った版の開始点が実装を含む前の課題 (教材の `fixedStart.covers`)。受け取ったあとの
     * それらの課題の提出も支援付きにする。受け取った時点の教材で決め、あとから変えない。
     */
    coveredTaskIds: text("covered_task_ids", { mode: "json" }).$type<string[] | null>(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.userId, t.taskId, t.contentHash] }),
    taskIdx: index("task_fixed_start_uses_task_idx").on(t.taskId),
    tenantIdx: index("task_fixed_start_uses_tenant_idx").on(t.tenantId),
  }),
);

/**
 * 受講者がヒント・解答例・解説を開いた記録 (#36・07 §8)。素材ごと (ヒントは段ごと)・出した版
 * (課題の版と素材の版) ごとに最初の 1 回を残す。提出の支援記録に `hint`・`solution` を足す根拠になり、確認A・Bでは許されない支援として
 * 人に回す判定 (#33) にも使う。段を持つので「ヒントを最後まで開く」の検知 (#38) にも使う。
 * 罰ではなく記録で、合格後に開いたものも `after_pass` を付けて残す (後の提出の支援には数える)。
 */
export const taskHelpOpens = sqliteTable(
  "task_help_opens",
  {
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    /** `hint` / `solution` / `explanation`。レビューの観点は開けないので無い。 */
    item: text("item", { enum: ["hint", "solution", "explanation"] }).notNull(),
    /** ヒントの段 (1〜)。解答例・解説は 0。 */
    level: integer("level").notNull().default(0),
    /** 開いた時点の課題の版と、非公開の素材の版 (task_private_versions と同じ式)。 */
    contentHash: text("content_hash").notNull(),
    privateHash: text("private_hash").notNull(),
    /** 合格 (AI か人) の判定のあとに開いたか。 */
    afterPass: integer("after_pass", { mode: "boolean" }).notNull().default(false),
    openedAt: tsNow("opened_at"),
  },
  (t) => ({
    // 出した版ごとに残す。手元の版が違えば、同じ素材でも開き直して記録してから本文を返す。
    pk: primaryKey({
      columns: [t.userId, t.taskId, t.item, t.level, t.contentHash, t.privateHash],
    }),
    taskIdx: index("task_help_opens_task_idx").on(t.taskId),
    tenantIdx: index("task_help_opens_tenant_idx").on(t.tenantId),
    // つまずきの検知 (ヒントを最後まで開く) が、直近に開いた記録を15分ごとに引く (0059)。
    openedIdx: index("task_help_opens_opened_idx").on(t.openedAt),
  }),
);

/** 退役した類題の出題履歴 (#39)。 */
export const variantReviews = sqliteTable(
  "variant_reviews",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    pattern: text("pattern").notNull(),
    step: integer("step").notNull(),
    purpose: text("purpose", {
      enum: ["day3", "week1", "week3", "remedial", "unseen"],
    }).notNull(),
    /** 間隔を数える起点 (自力の間隔の始まり)。 */
    anchorAt: ts("anchor_at").notNull(),
    /** 出す日 (日本時間の学習日 `YYYY-MM-DD`)。 */
    dueOn: text("due_on").notNull(),
    status: text("status", {
      enum: ["scheduled", "issued", "passed", "out-of-stock", "withdrawn"],
    })
      .notNull()
      .default("scheduled"),
    /** 出した類題 (`tasks.id`)。出す前・在庫切れは null。 */
    variantTaskId: text("variant_task_id").references(() => tasks.id, { onDelete: "cascade" }),
    issuedAt: ts("issued_at"),
    passedAt: ts("passed_at"),
    /** 廃止された支援付き区分の保存済みデータ。 */
    passedAssisted: integer("passed_assisted", { mode: "boolean" }),
    /**
     * 人が類題の合格を覆して「出した」に戻した日時 (0061)。戻した出題は、ほかの類題を出していても
     * 開いたままにするので「出したまま合格していない類題は 1 つ」の一意制約から外す。
     */
    reopenedAt: ts("reopened_at"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    stepUq: uniqueIndex("variant_reviews_step_uq").on(t.tenantId, t.userId, t.pattern, t.step),
    variantUq: uniqueIndex("variant_reviews_variant_uq").on(t.tenantId, t.userId, t.variantTaskId),
    openUq: uniqueIndex("variant_reviews_open_uq")
      .on(t.tenantId, t.userId)
      .where(sql`status = 'issued' AND reopened_at IS NULL`),
    userIdx: index("variant_reviews_user_idx").on(t.userId),
    variantTaskIdx: index("variant_reviews_variant_task_idx").on(t.variantTaskId),
    tenantStatusIdx: index("variant_reviews_tenant_status_idx").on(t.tenantId, t.status),
  }),
);

export const taskProgress = sqliteTable(
  "task_progress",
  {
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    status: text("status", {
      enum: [
        "not-started",
        "local-passed",
        "submitted",
        "ai-passed",
        "instructor-pending",
        "resubmit",
        "passed",
      ],
    })
      .notNull()
      .default("not-started"),
    contentHash: text("content_hash").notNull(),
    updatedAt: tsNowUpd("updated_at"),
    passedAt: ts("passed_at"),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.userId, t.taskId] }),
    taskIdx: index("task_progress_task_id_idx").on(t.taskId),
  }),
);

/** 0126 の適用時に既存の開発ラボGの課題を控え、教材更新時に1回だけ消費する。 */
export const devlabPendingRevisions = sqliteTable("devlab_pending_revisions", {
  taskId: text("task_id")
    .primaryKey()
    .references(() => tasks.id, { onDelete: "cascade" }),
  beforeHash: text("before_hash").notNull(),
});

/**
 * 問題つきの課題の、問題ごとの合格したコード。1 問は 64KiB までなので R2 には置かない。
 * 課題の提出 (`submissions`) は、今の版の問題が全部そろったときだけ 1 行作る。
 */
export const taskProblemResults = sqliteTable(
  "task_problem_results",
  {
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    problemId: text("problem_id").notNull(),
    contentHash: text("content_hash").notNull(),
    /** 過去の合格を認めた移行先の版と元の問題。提出自体の版は contentHash に残す。 */
    creditHash: text("credit_hash"),
    creditFromId: text("credit_from_id"),
    path: text("path").notNull(),
    code: text("code").notNull(),
    files: safeJson<{ path: string; content: string }[]>("files"),
    problemDependencies: safeJson<string[]>("problem_dependencies"),
    styleStatus: text("style_status", { enum: ["pending", "fix", "accept", "unavailable"] }),
    styleAttemptId: text("style_attempt_id"),
    styleReviewId: text("style_review_id"),
    sha256: text("sha256").notNull(),
    source: text("source", { enum: ["tests", "manual"] })
      .notNull()
      .default("tests"),
    manualReason: text("manual_reason"),
    manualBy: text("manual_by"),
    manualAt: ts("manual_at"),
    attempts: integer("attempts").notNull().default(1),
    firstPassedAt: ts("first_passed_at").notNull(),
    updatedAt: ts("updated_at").notNull(),
  },
  (t) => ({ pk: primaryKey({ columns: [t.userId, t.taskId, t.problemId] }) }),
);

/** 課題と各問題の手がかり。課題全体の参照は problemId が空文字。 */
export const taskRefs = sqliteTable(
  "task_refs",
  {
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    problemId: text("problem_id").notNull(),
    position: integer("position").notNull(),
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.taskId, t.problemId, t.position] }),
    lessonIdx: index("task_refs_lesson_idx").on(t.lessonId),
  }),
);

/**
 * 手元の確認の要約 (#38)。受講者・課題ごとに 1 行の回数だけを持つ。
 * 実行ごとの履歴・コード・メッセージは持たない (07 §6.5)。版が変わると連続の失敗を数え直す。
 */
export const taskLocalRuns = sqliteTable(
  "task_local_runs",
  {
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    contentHash: text("content_hash").notNull(),
    passedRuns: integer("passed_runs").notNull().default(0),
    failedRuns: integer("failed_runs").notNull().default(0),
    errorRuns: integer("error_runs").notNull().default(0),
    /** 最後の合格から続けて失敗した回数。環境のエラーは数えない。 */
    failureStreak: integer("failure_streak").notNull().default(0),
    streakStartedAt: ts("streak_started_at"),
    /** この連続の失敗を担当講師に知らせた時刻。連続が切れると消す。 */
    streakAlertedAt: ts("streak_alerted_at"),
    lastOutcome: text("last_outcome", { enum: ["passed", "failed", "error"] }).notNull(),
    lastFailedSteps: json<string[]>("last_failed_steps", []),
    lastTestsPassed: integer("last_tests_passed"),
    lastTestsFailed: integer("last_tests_failed"),
    firstRunAt: ts("first_run_at").notNull(),
    lastRunAt: ts("last_run_at").notNull(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.userId, t.taskId] }),
    taskIdx: index("task_local_runs_task_id_idx").on(t.taskId),
    streakIdx: index("task_local_runs_streak_idx").on(t.failureStreak),
  }),
);

/**
 * 週次の育成メモ (#38・07 §6.5)。受講者 1 人・週 1 枚 (受講者と週で一意)。講師向けで、
 * 受講者本人の API には返さない。15分の cron が積み (`queued`)、数件ずつ書く (`ready`)。
 * 材料を集められないまま試行の上限に達したら `failed` で終える。
 * 待ち行列の列 (attempts〜last_error) は `lib/mentor-memo.ts` のリースに使う。
 */
export const mentorMemos = sqliteTable(
  "mentor_memos",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    learnerId: text("learner_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    /** 要約した週の月曜 (日本時間の YYYY-MM-DD)。 */
    weekStart: text("week_start").notNull(),
    state: text("state", { enum: ["queued", "ready", "failed"] })
      .notNull()
      .default("queued"),
    attempts: integer("attempts").notNull().default(0),
    nextAttemptAt: ts("next_attempt_at").notNull(),
    leaseId: text("lease_id"),
    leaseUntil: ts("lease_until"),
    lastError: text("last_error"),
    /** ai = AI が書いた、fallback = 機械的な要約 (API キーが無い・AI が失敗した)。 */
    source: text("source", { enum: ["ai", "fallback"] }),
    summary: text("summary"),
    observations: json<string[]>("observations", []),
    suggestedAction: text("suggested_action", { enum: ["message", "watch"] }),
    actionReason: text("action_reason"),
    messageDraft: text("message_draft"),
    /** 材料の要約 (数字と課題・スキルの名前だけ)。 */
    material: text("material", { mode: "json" }).$type<
      import("@stella/shared/mentoring/weekly-memo").MentorMemoMaterial
    >(),
    /** AI を使わなかった理由 (unavailable・refusal・timeout・invalid-format・error)。 */
    failure: text("failure"),
    model: text("model"),
    promptVersion: text("prompt_version"),
    usage: text("usage", { mode: "json" }).$type<Record<string, number | null>>(),
    generatedAt: ts("generated_at"),
    /** 講師の対応 (一言・様子見) を追記する。 */
    actions: json<import("@stella/shared/mentoring/weekly-memo").MentorMemoActionRecord[]>(
      "actions",
      [],
    ),
    handledAt: ts("handled_at"),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    learnerWeekUnique: uniqueIndex("mentor_memos_learner_week_uq").on(t.learnerId, t.weekStart),
    dueIdx: index("mentor_memos_due_idx").on(t.state, t.nextAttemptAt),
    tenantWeekIdx: index("mentor_memos_tenant_week_idx").on(t.tenantId, t.weekStart),
  }),
);

export const lessons = sqliteTable(
  "lessons",
  {
    id: uuid(),
    sectionId: text("section_id")
      .notNull()
      .references(() => sections.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    type: text("type", {
      enum: ["video", "slides", "text", "quiz", "assignment", "code"],
    }).notNull(),
    order: integer("order").notNull().default(0),
    durationLabel: text("duration_label"),
    videoPath: text("video_path"),
    videoScenes: text("video_scenes", { mode: "json" }).$type<VideoScene[]>(),
    /** seed が教材動画の manifest から書く。作れなかった理由。null は問題なし。CMS は書かない。 */
    videoIssue: text("video_issue"),
    pdfPath: text("pdf_path"),
    markdown: text("markdown"),
    assignmentId: text("assignment_id"),
    totalPages: integer("total_pages"),
    totalSec: integer("total_sec"),
    /**
     * ログインなしで読めるレッスン (Issue #41)。教材の `unit.json` に `"public": true` を書いた
     * 単元のスライドと手順に seed が入れ、公開 API (`routes/public-content.ts`) だけが読む。
     * 教材が正本で seed が毎回書き直す。CMS は書かない (作ったレッスンは既定の false のまま)。
     */
    public: integer("public", { mode: "boolean" }).notNull().default(false),
    /**
     * このレッスンが課題の問題なら、その課題と問題。問題のレッスンだけ両方が入り、ほかは null。
     * 外部キーは付けない。`tasks.lesson_id` が lessons を参照し、seed はレッスンを課題より先に入れる。
     */
    problemTaskId: text("problem_task_id"),
    problemId: text("problem_id"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    sectionIdx: index("lessons_section_id_idx").on(t.sectionId),
    // 公開 API は匿名で叩かれるので、印のある行だけを引く (表を全走査させない)。
    publicIdx: index("lessons_public_idx").on(t.sectionId).where(sql`public = 1`),
    // 同じ課題の同じ問題を、2 つのレッスンに付けない。null は問題のレッスンではない。
    problemUq: uniqueIndex("lessons_problem_uq")
      .on(t.problemTaskId, t.problemId)
      .where(sql`problem_task_id is not null and problem_id is not null`),
  }),
);

export const lessonComments = sqliteTable(
  "lesson_comments",
  {
    id: uuid(),
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    parentId: text("parent_id").references((): AnySQLiteColumn => lessonComments.id, {
      onDelete: "cascade",
    }),
    body: text("body").notNull(),
    positionSec: real("position_sec"),
    videoPath: text("video_path"),
    sceneId: text("scene_id"),
    sceneOffsetSec: real("scene_offset_sec"),
    sceneHash: text("scene_hash"),
    resolvedAt: ts("resolved_at"),
    resolvedBy: text("resolved_by").references(() => profiles.id, { onDelete: "set null" }),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    lessonParentCreatedIdx: index("lesson_comments_lesson_parent_created_idx").on(
      t.lessonId,
      t.parentId,
      t.createdAt,
    ),
    parentCreatedIdx: index("lesson_comments_parent_created_idx").on(t.parentId, t.createdAt),
    userCreatedIdx: index("lesson_comments_user_created_idx").on(t.userId, t.createdAt),
  }),
);

export const lessonCommentPosts = sqliteTable(
  "lesson_comment_posts",
  {
    id: uuid(),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    userCreatedIdx: index("lesson_comment_posts_user_created_idx").on(t.userId, t.createdAt),
  }),
);

export const lessonCommentMentions = sqliteTable(
  "lesson_comment_mentions",
  {
    commentId: text("comment_id")
      .notNull()
      .references(() => lessonComments.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.commentId, t.userId] }),
  }),
);

/**
 * 教材本文のリビジョン履歴 (バージョン管理の新仕様)。
 * seed (GitHub 正本) と CMS 編集の両方が、本文が変わったときだけ 1 行積む。
 * markdown はスナップショット全文 — quiz レッスンは本文列を持たないため、
 * 生成元 practice.md の全文を入れる。
 */
export const lessonRevisions = sqliteTable(
  "lesson_revisions",
  {
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    /** レッスン内の連番 (1..)。 */
    revision: integer("revision").notNull(),
    /** markdown スナップショットの SHA-256 (hex)。直前リビジョンとの同一判定に使う。 */
    sourceHash: text("source_hash").notNull(),
    markdown: text("markdown"),
    source: text("source", { enum: ["seed", "cms"] })
      .notNull()
      .default("seed"),
    /** cms のときの編集者 profile id。seed は null。 */
    createdBy: text("created_by"),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.lessonId, t.revision] }),
  }),
);

// ---------------------------------------------------------------
// レッスン進捗
// ---------------------------------------------------------------

export const lessonProgress = sqliteTable(
  "lesson_progress",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    lessonId: text("lesson_id").notNull(),
    completed: integer("completed", { mode: "boolean" }).notNull().default(false),
    completedAt: ts("completed_at"),
    lastPage: integer("last_page"),
    viewedPages: json<number[]>("viewed_pages", []),
    watchedSec: real("watched_sec"),
    updatedAt: ts("updated_at")
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (t) => ({
    userLessonUnique: uniqueIndex("lesson_progress_user_lesson_uq").on(t.userId, t.lessonId),
  }),
);

// ---------------------------------------------------------------
// 学習アクティビティ (日別ログ / Issue #73)
// ---------------------------------------------------------------

/**
 * 受講者の日別学習ログ。 `lesson_progress` はレッスンごとの最終状態しか持たないため、
 * 週間チャート / 連続学習ストリークを実データで出すためのログをここに積む。
 *
 * `date` はアプリ基準 TZ (Asia/Tokyo) の `YYYY-MM-DD`。 進捗 upsert のたびに
 * サーバ側で当日分を加算 upsert する (差分のみ加算 — `lib/study-activity.ts`)。
 */
export const studyActivity = sqliteTable(
  "study_activity",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    date: text("date").notNull(),
    watchedSec: real("watched_sec").notNull().default(0),
    completedLessons: integer("completed_lessons").notNull().default(0),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    userDateUnique: uniqueIndex("study_activity_user_date_uq").on(t.userId, t.date),
  }),
);

/** 学習ログの時間帯別の増分。日付・時とも Asia/Tokyo。 */
export const studyActivityHours = sqliteTable(
  "study_activity_hours",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    date: text("date").notNull(),
    hour: integer("hour").notNull(),
    watchedSec: real("watched_sec").notNull().default(0),
    completedLessons: integer("completed_lessons").notNull().default(0),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    userDateHourUnique: uniqueIndex("study_activity_hours_user_date_hour_uq").on(
      t.userId,
      t.date,
      t.hour,
    ),
    dateIdx: index("study_activity_hours_date_idx").on(t.date),
    hourRange: check("study_activity_hours_hour_range", sql`${t.hour} between 0 and 23`),
  }),
);

// ---------------------------------------------------------------
// 学習経路の記録 (スキルツリーの統計 / Phase 1)
// ---------------------------------------------------------------

/**
 * 「どの星をいつ点けたか」の追記ログ。受講開始 (`started`) とクリア (`cleared`) だけを積む。
 *
 * **進捗の正本ではない** — 状態の正本は `enrollments` / `certificates` で、こちらは
 * 「何人が・どの順で・どれくらいの間隔で進んだか」を後から集計するための素材。したがって
 * 書き込みは best-effort (失敗しても学習フローを止めない) で、同じ (user, stage, event) は
 * 1 件だけ積む (割当のやり直しで `started` が増殖すると経路の統計が歪むため)。
 * 「1 件だけ」は **一意索引で保証する** — アプリ側の「読んでから書く」だけでは、
 * 読みと書きの隙に同じ組が入ったときに二重に積まれる (0034)。
 */
export const stagePathEvents = sqliteTable(
  "stage_path_events",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    event: text("event", { enum: ["started", "cleared"] }).notNull(),
    /** 発生時刻 (epoch ms)。 */
    at: ts("at")
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (t) => ({
    // 「このステージを何人が始めて何人がクリアしたか」の集計用。
    tenantStageEventIdx: index("stage_path_events_tenant_stage_event_idx").on(
      t.tenantId,
      t.stageId,
      t.event,
    ),
    // 「この受講者がどの順で進んだか」の再生用。
    userAtIdx: index("stage_path_events_user_at_idx").on(t.userId, t.at),
    // 同じ (受講者, ステージ, event) は 1 件だけ。insert + do nothing の衝突先でもある。
    userStageEventUnique: uniqueIndex("stage_path_events_user_stage_event_uq").on(
      t.userId,
      t.stageId,
      t.event,
    ),
  }),
);

// ---------------------------------------------------------------
// 学習フォーカス (ホームの「今日の一手 + 道のり」/ Phase 2)
// ---------------------------------------------------------------

/**
 * 受講者が「いま進める」と決めた 1 ステージ。**同時に 1 つだけ**。
 *
 * Phase 1 は「直近に進捗が付いた未クリアのステージ」を毎回導出していたが、それだと
 * クリア済みの星を読み返した直後にフォーカスが動くし、「◯◯を一時停止してこちらへ
 * 切り替える」という受講者の意思がどこにも残らない。意思は端末をまたいで効くべきなので
 * サーバに置く。まだ一度も選んでいない受講者には導出をフォールバックとして使う。
 *
 * `active_stage_id` が null なのは「明示的にフォーカスを外した」状態で、行ごと消さない
 * のは「一度も選んでいない」と区別できるようにしておくため。
 */
export const learnerFocus = sqliteTable("learner_focus", {
  userId: text("user_id")
    .primaryKey()
    .references(() => profiles.id, { onDelete: "cascade" }),
  tenantId: text("tenant_id")
    .notNull()
    .references(() => tenants.id, { onDelete: "cascade" })
    .$defaultFn(() => LEGACY_TENANT_ID),
  /** null = フォーカスなし (導出フォールバックに戻す)。 */
  activeStageId: text("active_stage_id").references(() => stages.id, { onDelete: "set null" }),
  updatedAt: tsNowUpd("updated_at"),
});

/**
 * 腕試しまたは飛び級テストで開いた星。
 *
 * 評価器に `unlockedStageIds` として渡し、前提を満たしていなくても `unlocked` にする。
 * 修了は受講登録で判定する。この行は後続ステージの前提の充足判定には使わない。
 */
export const stageUnlocks = sqliteTable(
  "stage_unlocks",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    /** 廃止した腕試しの既存行と、飛び級テストの合格。 */
    via: text("via", { enum: ["skill_check", "placement"] })
      .notNull()
      .default("skill_check"),
    unlockedAt: tsNow("unlocked_at"),
  },
  (t) => ({
    // 二重解放を許さない。
    userStageUnique: uniqueIndex("stage_unlocks_user_stage_uq").on(t.userId, t.stageId),
  }),
);

// ---------------------------------------------------------------
// 飛び級テスト
// ---------------------------------------------------------------

export const placementTests = sqliteTable("placement_tests", {
  stageId: text("stage_id")
    .primaryKey()
    .notNull()
    .references(() => stages.id, { onDelete: "cascade" }),
  passRate: real("pass_rate").notNull(),
  problems: text("problems", { mode: "json" })
    .$type<{ task_id: string; problem_id: string }[]>()
    .notNull(),
  contentHash: text("content_hash").notNull(),
  updatedAt: tsNowUpd("updated_at"),
});

export const placementQuestions = sqliteTable(
  "placement_questions",
  {
    id: uuid(),
    stageId: text("stage_id")
      .notNull()
      .references(() => placementTests.stageId, { onDelete: "cascade" }),
    order: integer("order").notNull(),
    kind: text("kind", { enum: ["single", "multiple", "boolean"] }).notNull(),
    prompt: text("prompt").notNull(),
    body: text("body").notNull(),
    points: integer("points").notNull(),
  },
  (t) => [index("placement_questions_stage_idx").on(t.stageId, t.order)],
);

export const placementOptions = sqliteTable(
  "placement_options",
  {
    id: uuid(),
    questionId: text("question_id")
      .notNull()
      .references(() => placementQuestions.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    isCorrect: integer("is_correct", { mode: "boolean" }).notNull(),
    order: integer("order").notNull(),
  },
  (t) => [index("placement_options_question_idx").on(t.questionId, t.order)],
);

export const placementAttempts = sqliteTable(
  "placement_attempts",
  {
    id: uuid(),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    status: text("status", { enum: ["code", "passed", "failed"] }).notNull(),
    quizScore: integer("quiz_score").notNull(),
    quizMax: integer("quiz_max").notNull(),
    quizAnswers: text("quiz_answers", { mode: "json" })
      .$type<{ question_id: string; selected_option_ids: string[] }[]>()
      .notNull(),
    passedProblems: json<string[]>("passed_problems", []),
    startedAt: ts("started_at").notNull(),
    finishedAt: ts("finished_at"),
  },
  (t) => [
    index("placement_attempts_user_stage_idx").on(t.userId, t.stageId, sql`${t.startedAt} desc`),
    uniqueIndex("placement_attempts_active_uq")
      .on(t.userId, t.stageId)
      .where(sql`${t.status} = 'code'`),
  ],
);

// ---------------------------------------------------------------
// 小テスト
// ---------------------------------------------------------------

export const quizzes = sqliteTable(
  "quizzes",
  {
    id: uuid(),
    lessonId: text("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    source: text("source", { enum: ["practice", "knowledge"] })
      .notNull()
      .default("practice"),
    passScore: integer("pass_score").notNull().default(70),
    timeLimitSec: integer("time_limit_sec"),
    maxAttempts: integer("max_attempts"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    lessonIdx: index("quizzes_lesson_id_idx").on(t.lessonId),
  }),
);

export const quizQuestions = sqliteTable(
  "quiz_questions",
  {
    id: uuid(),
    quizId: text("quiz_id")
      .notNull()
      .references(() => quizzes.id, { onDelete: "cascade" }),
    kind: text("kind", { enum: ["single", "multiple", "boolean"] }).notNull(),
    skills: json<string[]>("skills", []),
    materialLessonIds: json<string[]>("material_lesson_ids", []),
    reviewEligible: integer("review_eligible", { mode: "boolean" }).notNull().default(true),
    prompt: text("prompt").notNull().default(""),
    body: text("body").notNull().default(""),
    explanation: text("explanation"),
    points: integer("points").notNull().default(1),
    order: integer("order").notNull().default(0),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    quizIdx: index("quiz_questions_quiz_id_idx").on(t.quizId),
  }),
);

export const quizOptions = sqliteTable(
  "quiz_options",
  {
    id: uuid(),
    questionId: text("question_id")
      .notNull()
      .references(() => quizQuestions.id, { onDelete: "cascade" }),
    label: text("label").notNull().default(""),
    isCorrect: integer("is_correct", { mode: "boolean" }).notNull().default(false),
    order: integer("order").notNull().default(0),
  },
  (t) => ({
    questionIdx: index("quiz_options_question_id_idx").on(t.questionId),
  }),
);

export const quizAttempts = sqliteTable(
  "quiz_attempts",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    quizId: text("quiz_id")
      .notNull()
      .references(() => quizzes.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    score: integer("score").notNull(),
    maxScore: integer("max_score").notNull(),
    passed: integer("passed", { mode: "boolean" }).notNull(),
    answers: json<unknown[]>("answers", []),
    submittedAt: tsNow("submitted_at"),
  },
  (t) => ({
    quizIdx: index("quiz_attempts_quiz_id_idx").on(t.quizId),
  }),
);

export const quizAttemptResults = sqliteTable(
  "quiz_attempt_results",
  {
    attemptId: text("attempt_id")
      .notNull()
      .references(() => quizAttempts.id, { onDelete: "cascade" }),
    // seed は受験を新しいクイズへ付け替えてから旧クイズを削除する。
    // 正誤の行は受験・設問に紐づけて残すため、quizId に外部キーを付けない。
    quizId: text("quiz_id").notNull(),
    questionId: text("question_id")
      .notNull()
      .references(() => quizQuestions.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    correct: integer("correct", { mode: "boolean" }).notNull(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.attemptId, t.questionId] }),
    questionIdx: index("quiz_attempt_results_question_id_idx").on(t.questionId),
    userIdx: index("quiz_attempt_results_user_id_idx").on(t.userId),
    correctCheck: check("quiz_attempt_results_correct_check", sql`${t.correct} in (0, 1)`),
  }),
);

// ---------------------------------------------------------------
// デイリー復習 (SRS)
// ---------------------------------------------------------------

/**
 * SM-2 のカード状態。 クイズで解答した設問ごとに 1 枚 (user_id × question_id)。
 * `due_date` はアプリ基準 TZ (Asia/Tokyo) の `YYYY-MM-DD` (study_activity.date と同じ規約)。
 * クイズ本編の受験と復習解答の両方が SM-2 の入力としてここを更新する。
 */
export const reviewCards = sqliteTable(
  "review_cards",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    /** ステージの問題。本・記事の問題では null (`bookChapterId` / `articleId` と `questionKey` を使う)。 */
    questionId: text("question_id").references(() => quizQuestions.id, { onDelete: "cascade" }),
    bookChapterId: text("book_chapter_id").references(() => bookChapters.id, {
      onDelete: "cascade",
    }),
    articleId: text("article_id").references(() => articles.id, { onDelete: "cascade" }),
    /** 章・記事の JSON にある問題の `id`。 */
    questionKey: text("question_key"),
    ease: real("ease").notNull().default(2.5),
    intervalDays: integer("interval_days").notNull().default(1),
    reps: integer("reps").notNull().default(0),
    dueDate: text("due_date").notNull(),
    lastReviewedAt: ts("last_reviewed_at").notNull(),
    lapses: integer("lapses").notNull().default(0),
    lastLapseAt: ts("last_lapse_at"),
    recentOutcomes: text("recent_outcomes").notNull().default(""),
    streakDays: integer("streak_days").notNull().default(0),
    lastCorrectDate: text("last_correct_date"),
    trainingSince: ts("training_since"),
    masteredAt: ts("mastered_at"),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    userQuestionUnique: uniqueIndex("review_cards_user_question_uq").on(t.userId, t.questionId),
    userChapterQuestionUnique: uniqueIndex("review_cards_user_chapter_question_uq").on(
      t.userId,
      t.bookChapterId,
      t.questionKey,
    ),
    userArticleQuestionUnique: uniqueIndex("review_cards_user_article_question_uq").on(
      t.userId,
      t.articleId,
      t.questionKey,
    ),
    userDueIdx: index("review_cards_user_due_idx").on(t.userId, t.dueDate),
    userTrainingIdx: index("review_cards_user_training_idx").on(t.userId, t.trainingSince),
    questionIdx: index("review_cards_question_id_idx").on(t.questionId),
    bookChapterIdx: index("review_cards_book_chapter_id_idx").on(t.bookChapterId),
    articleIdx: index("review_cards_article_id_idx").on(t.articleId),
    sourceCheck: check(
      "review_cards_source_ck",
      sql`(${t.questionId} IS NOT NULL AND ${t.bookChapterId} IS NULL AND ${t.articleId} IS NULL AND ${t.questionKey} IS NULL)
        OR (${t.questionId} IS NULL AND ${t.bookChapterId} IS NOT NULL AND ${t.articleId} IS NULL AND ${t.questionKey} IS NOT NULL)
        OR (${t.questionId} IS NULL AND ${t.bookChapterId} IS NULL AND ${t.articleId} IS NOT NULL AND ${t.questionKey} IS NOT NULL)`,
    ),
  }),
);

/**
 * 復習の解答ログ (1 解答 = 1 行の追記)。 「今日の解答数」の算出と、 将来の
 * アルゴリズム移行 (FSRS 等) のための学習データを兼ねる。 クイズ本編の受験は
 * quiz_attempts に残るためここには書かない。
 */
export const reviewLogs = sqliteTable(
  "review_logs",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    cardId: text("card_id")
      .notNull()
      .references(() => reviewCards.id, { onDelete: "cascade" }),
    /** ステージの問題。本・記事の問題では null で、`cardId` からカードをたどる。 */
    questionId: text("question_id"),
    correct: integer("correct", { mode: "boolean" }).notNull(),
    answeredAt: tsNow("answered_at"),
    source: text("source", { enum: ["daily", "training", "retry", "relearn"] })
      .notNull()
      .default("daily"),
  },
  (t) => ({
    userAnsweredIdx: index("review_logs_user_answered_idx").on(t.userId, t.answeredAt),
    cardIdx: index("review_logs_card_id_idx").on(t.cardId),
  }),
);

// ---------------------------------------------------------------
// 受講登録
// ---------------------------------------------------------------

export const enrollments = sqliteTable(
  "enrollments",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    assignedBy: text("assigned_by"),
    dueAt: ts("due_at"),
    required: integer("required", { mode: "boolean" }).notNull().default(false),
    status: text("status", { enum: ["active", "completed", "expired"] })
      .notNull()
      .default("active"),
    /**
     * この登録を **作った** 割当プリセット (`enrollment_presets.id`)。 手動割当なら null。
     *
     * 記録するのは出自であって 「今の期限 / 必須がプリセット由来か」 ではない。 あとから期限を
     * 手で直しても消さない。 消してしまうと 「このプリセットで登録した受講生」 の集合が
     * 個別調整のたびに欠け、 差分適用 (プリセットに後から足した教材を適用済みの受講生へ配る)
     * の足場が崩れるため。 画面のバッジもこの意味で表示する。
     *
     * FK は張らない: プリセット側は物理削除せず `archived` で退役させる運用なので参照は切れず、
     * 実データの入った `enrollments` を FK 追加のためにテーブル再作成したくないため。
     */
    presetId: text("preset_id"),
    /**
     * `preset_id` のプリセットでこの登録が作られた時刻。
     *
     * あとから別のプリセットを被せても、 手で期限を直しても更新しない。 「今の値の出どころ」
     * ではなく出自を表す列なので、 上書きすると `preset_id` と意味がずれる。
     */
    presetAppliedAt: ts("preset_applied_at"),
    enrolledAt: tsNow("enrolled_at"),
    completedAt: ts("completed_at"),
  },
  (t) => ({
    userStageUnique: uniqueIndex("enrollments_user_stage_uq").on(t.userId, t.stageId),
  }),
);

// ---------------------------------------------------------------
// 割当プリセット (受講登録のテンプレート)
// ---------------------------------------------------------------

/**
 * 「新入社員パック」 のように、 受講登録の組み合わせに名前を付けて保存したもの。
 *
 * 適用は 「その場で enrollments へ展開して終わり」 のスナップショット方式だった。 プリセットを
 * あとから編集しても、 適用済みの受講登録は追随しない (差分適用は `enrollments.preset_id`
 * を手掛かりに後から足せる)。 動的グループにすると、 教材を外したときの伝播や個別に
 * 伸ばした期限の扱いが一気に増えるため、 展開して切り離す作りにしてあった。
 *
 * ## Phase 3b で運用廃止。 テーブルは履歴として残置
 *
 * 管理者が割り当てる運用そのものを廃止し、 受講者が自分で始める自律モデルへ移行した
 * (`routes/stage-start.ts`)。 適用 API は 410 Gone、 適用 UI も無い。 それでもテーブルを
 * drop しないのは 2 つの理由から:
 *
 *   - **移行が additive でない**。 既存の `enrollments.preset_id` が指す先を失わせない
 *   - 監査ログ (`enrollment_preset_apply`) と過去の受講状況を突き合わせるのに要る
 *
 * 定義の CRUD (`routes/enrollment-presets.ts`) は残っているが、 新しく作っても適用先が
 * 無い。 実質は過去データの置き場である。
 */
export const enrollmentPresets = sqliteTable(
  "enrollment_presets",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    name: text("name").notNull(),
    description: text("description"),
    /**
     * 退役フラグ。 使用中のプリセットを物理削除すると監査ログの `preset_id` が
     * 参照先を失うため、 削除 API はこの列を立てるだけにする。
     */
    archived: integer("archived", { mode: "boolean" }).notNull().default(false),
    createdBy: text("created_by"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    // 同じ名前が並ぶと適用時に選び間違えるため、 名前を一意にする。
    // 物理の一意索引は (tenant_id, name) のまま。 tenant_id 列は次の migration で消す。
    //
    // ただし **退役していないものに限る** 部分インデックスにする。 削除は `archived` を立てる
    // 論理削除なので、 無条件の一意制約だと消した名前が永久に予約され、 同じ名前で作り直せない
    // (画面上は削除したのに 409 になる)。
    tenantNameUnique: uniqueIndex("enrollment_presets_tenant_name_uq")
      .on(t.tenantId, t.name)
      .where(sql`${t.archived} = 0`),
  }),
);

/**
 * プリセットに含まれる教材 1 件。
 *
 * 期限は絶対日付ではなく `due_offset_days` (基準日からの日数) で持つ。 絶対日付を焼き込むと
 * 4 月に作ったプリセットが 7 月には腐り、 適用のたびに手で直すことになる。
 */
export const enrollmentPresetItems = sqliteTable(
  "enrollment_preset_items",
  {
    id: uuid(),
    presetId: text("preset_id")
      .notNull()
      .references(() => enrollmentPresets.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    required: integer("required", { mode: "boolean" }).notNull().default(true),
    /** 基準日からの日数。 null なら期限なし。 */
    dueOffsetDays: integer("due_offset_days"),
    /** 表示順 (学習してほしい順序の意図を残す)。 */
    order: integer("order").notNull().default(0),
  },
  (t) => ({
    presetStageUnique: uniqueIndex("enrollment_preset_items_preset_stage_uq").on(
      t.presetId,
      t.stageId,
    ),
  }),
);

// ---------------------------------------------------------------
// 通知 / お知らせ
// ---------------------------------------------------------------

export const announcements = sqliteTable("announcements", {
  id: uuid(),
  tenantId: text("tenant_id")
    .notNull()
    .references(() => tenants.id, { onDelete: "cascade" })
    .$defaultFn(() => LEGACY_TENANT_ID),
  stageId: text("stage_id"),
  authorId: text("author_id"),
  authorName: text("author_name").notNull().default(""),
  title: text("title").notNull().default(""),
  body: text("body").notNull().default(""),
  publishedAt: tsNow("published_at"),
  createdAt: tsNow("created_at"),
});

export const notifications = sqliteTable("notifications", {
  id: uuid(),
  userId: text("user_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  tenantId: text("tenant_id")
    .notNull()
    .references(() => tenants.id, { onDelete: "cascade" })
    .$defaultFn(() => LEGACY_TENANT_ID),
  type: text("type", {
    enum: [
      "announcement",
      "review_completed",
      "problem_style_review",
      "assignment_due",
      // つまずきの検知 (#38)。担当講師宛て。
      "learner_stumble",
      // 週次の育成メモから担当講師が送る一言 (#38)。受講者宛て。text 列なのでマイグレーション不要。
      "mentor_message",
      // ステージの自動クリア (修了証の自動発行)。text 列なのでマイグレーション不要。
      "stage_cleared",
      "placement_passed",
      // AI が合格にした提出に、講師が判定を変えずにコメントを足した (#34)。受講者宛て。
      "review_comment",
      "lesson_comment",
      "lesson_comment_reply",
      "lesson_comment_mention",
      "group_reactions",
      "group_goal_achieved",
      // 記事を初めて公開した (段階 4)。受講者宛て。text 列なのでマイグレーション不要。
      "article_published",
    ],
  }).notNull(),
  title: text("title").notNull().default(""),
  body: text("body").notNull().default(""),
  payload: json<Record<string, unknown>>("payload", {}),
  read: integer("read", { mode: "boolean" }).notNull().default(false),
  createdAt: tsNow("created_at"),
});

// ---------------------------------------------------------------
// 課題提出 / 添削
// ---------------------------------------------------------------

export const submissions = sqliteTable(
  "submissions",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    studentId: text("student_id"),
    lessonId: text("lesson_id"),
    assignmentId: text("assignment_id"),
    stageTitle: text("stage_title").notNull(),
    sectionTitle: text("section_title"),
    assignmentTitle: text("assignment_title").notNull(),
    code: text("code").notNull(),
    taskId: text("task_id"),
    taskContentHash: text("task_content_hash"),
    /** 提出を受け付けた時点の非公開の素材の版 (`task_private_versions`)。分からなければ null (0048)。 */
    taskPrivateHash: text("task_private_hash"),
    /**
     * 提出を受け付けた時点のコーディング規則の版 (AI に渡す規則の本文のハッシュ)。今の版と違えば
     * AI は判定せずに人に回す。0048 より前の提出 (規則の正本がまだ無かった) は null (0048)。
     */
    ruleSetHash: text("rule_set_hash"),
    taskKind: text("task_kind"),
    submissionMode: text("submission_mode"),
    // 提出ごとの記録は壊れていても行を読めるようにする (`safeJson`)。壊れた記録の列名は
    // `SUBMISSION_RECORD_COLUMNS` で `json_valid` を確かめて staff に返す。
    localResult: safeJson<import("@stella/shared/tasks/run-result").RunResult>("local_result"),
    testHashes: safeJson<import("@stella/shared/tasks/run-result").HashedFile[]>("test_hashes"),
    explanation: text("explanation"),
    shareReflection: integer("share_reflection", { mode: "boolean" }).notNull().default(false),
    reflectionHiddenAt: ts("reflection_hidden_at"),
    reflectionHiddenBy: text("reflection_hidden_by").references(() => profiles.id, {
      onDelete: "set null",
    }),
    debuggingRecord:
      safeJson<import("@stella/shared/tasks/submission").DebuggingRecord>("debugging_record"),
    supportLog: safeJson<{ kind: string; at: string; detail?: string }[]>("support_log"),
    machineCheck: safeJson<import("@stella/shared/tasks/submission").MachineCheck>("machine_check"),
    taskSnapshot: safeJson<import("@stella/shared/tasks/catalog").TaskSnapshot>("task_snapshot"),
    assessedSkills: json<string[]>("assessed_skills", []),
    reviewTaskContentHash: text("review_task_content_hash"),
    /** `tests` は問題のテストが揃った提出。AI の合格 (`ai`) とは別。 */
    reviewSource: text("review_source", { enum: ["ai", "human", "tests", "manual"] }),
    /** 新形式の提出の AI 一次レビューの状態 (0048)。旧形式の提出は null。 */
    aiReviewStatus: text("ai_review_status", {
      enum: ["queued", "confirmed", "escalated", "superseded", "human"],
    }),
    status: text("status", {
      enum: ["pending", "passed", "resubmit", "failed"],
    })
      .notNull()
      .default("pending"),
    priority: text("priority", { enum: ["high", "normal", "low"] })
      .notNull()
      .default("normal"),
    attempt: integer("attempt").notNull().default(1),
    aiReady: integer("ai_ready", { mode: "boolean" }).notNull().default(false),
    aiSuggestions: json<unknown[]>("ai_suggestions", []),
    rubric: json<unknown[]>("rubric", []),
    reviewNotes: text("review_notes").notNull().default(""),
    verdict: text("verdict", { enum: ["pass", "resubmit", "fail"] }),
    submittedAt: tsNow("submitted_at"),
    reviewedAt: ts("reviewed_at"),
    reviewerId: text("reviewer_id"),
  },
  (t) => ({
    sharedReflectionIndex: index("submissions_shared_reflection_idx")
      .on(t.studentId, t.taskId, t.submittedAt, t.attempt, t.id)
      .where(sql`${t.shareReflection} = 1`),
    shareReflectionCheck: check(
      "submissions_share_reflection_check",
      sql`${t.shareReflection} in (0, 1)`,
    ),
  }),
);

/** 提出ごとの JSON の記録の列 (壊れていても行は読める。壊れているかは `json_valid` で見る)。 */
export const SUBMISSION_RECORD_COLUMNS = [
  "machine_check",
  "local_result",
  "test_hashes",
  "debugging_record",
  "support_log",
  "task_snapshot",
] as const;

/** ファイルは非公開 R2 に保存する。DB は索引と検証済みの内容ハッシュだけを持つ。 */
export const submissionFiles = sqliteTable(
  "submission_files",
  {
    submissionId: text("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),
    path: text("path").notNull(),
    objectKey: text("object_key").notNull(),
    sha256: text("sha256").notNull(),
    bytes: integer("bytes").notNull(),
  },
  (t) => ({ pk: primaryKey({ columns: [t.submissionId, t.path] }) }),
);
export const taskProblemStyleAttempts = sqliteTable(
  "task_problem_style_attempts",
  {
    id: text("id")
      .primaryKey()
      .references(() => submissions.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    problemId: text("problem_id").notNull(),
    contentHash: text("content_hash").notNull(),
    conditions: json<import("@stella/shared/tasks/problems").StyleCondition[]>("conditions", []),
    findings: json<import("@stella/shared/tasks/problems").StyleFinding[]>("findings", []),
    status: text("status", { enum: ["pending", "fix", "accept", "unavailable", "superseded"] }),
    reviewId: text("review_id"),
    overrideReason: text("override_reason"),
    overrideBy: text("override_by"),
    submittedAt: ts("submitted_at").notNull(),
  },
  (t) => ({
    problemIndex: index("problem_style_attempts_problem_idx").on(
      t.userId,
      t.taskId,
      t.problemId,
      t.submittedAt,
    ),
  }),
);
export const submissionReviews = sqliteTable(
  "submission_reviews",
  {
    id: uuid(),
    submissionId: text("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),
    taskContentHash: text("task_content_hash"),
    source: text("source", { enum: ["ai", "human"] }).notNull(),
    reviewerId: text("reviewer_id"),
    verdict: text("verdict", { enum: ["pass", "resubmit", "fail"] }).notNull(),
    notes: text("notes").notNull(),
    createdAt: tsNow("created_at"),
  },
  (t) => ({ submissionIdx: index("submission_reviews_submission_idx").on(t.submissionId) }),
);
/**
 * AI 一次レビューの待ち行列 (Issue #33)。提出直後の waitUntil と cron が、リースを取ってから処理する。
 * `leased_at` は 60 秒あたりの呼び出し回数の上限の数え方にも使う (`lib/ai-review-queue.ts`)。
 */
export const aiReviewJobs = sqliteTable(
  "ai_review_jobs",
  {
    submissionId: text("submission_id")
      .primaryKey()
      .references(() => submissions.id, { onDelete: "cascade" }),
    tenantId: text("tenant_id")
      .notNull()
      .$defaultFn(() => LEGACY_TENANT_ID),
    state: text("state", { enum: ["queued", "done", "cancelled"] })
      .notNull()
      .default("queued"),
    attempts: integer("attempts").notNull().default(0),
    nextAttemptAt: ts("next_attempt_at").notNull(),
    leaseId: text("lease_id"),
    leasedAt: ts("leased_at"),
    leaseUntil: ts("lease_until"),
    lastError: text("last_error"),
    enqueuedAt: tsNow("enqueued_at"),
    finishedAt: ts("finished_at"),
  },
  (t) => ({
    dueIdx: index("ai_review_jobs_due_idx").on(t.state, t.nextAttemptAt),
    leasedIdx: index("ai_review_jobs_leased_idx").on(t.leasedAt),
  }),
);

/**
 * AI 一次レビューの結果 (07 §6.7)。人の判定 (`submission_reviews`) と別に残す。
 * 受講者に返してよいのは、AI で確定した提出の `learner_reply` だけ。
 */
export const aiReviews = sqliteTable(
  "ai_reviews",
  {
    id: uuid(),
    submissionId: text("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),
    tenantId: text("tenant_id")
      .notNull()
      .$defaultFn(() => LEGACY_TENANT_ID),
    taskId: text("task_id").notNull(),
    taskContentHash: text("task_content_hash").notNull(),
    taskKind: text("task_kind").notNull(),
    outcome: text("outcome", { enum: ["confirmed", "escalated"] }).notNull(),
    routeReasons: json<import("@stella/shared/review/ai-review").RouteReason[]>(
      "route_reasons",
      [],
    ),
    confidence: text("confidence", { enum: ["high", "medium", "low"] }),
    reportedConfidence: text("reported_confidence", { enum: ["high", "medium", "low"] }),
    proposedVerdict: text("proposed_verdict", { enum: ["pass", "resubmit"] }),
    rubricResults: json<import("@stella/shared/review/ai-review").NormalizedRubricResult[]>(
      "rubric_results",
      [],
    ),
    findings: json<import("@stella/shared/review/ai-review").AiFinding[]>("findings", []),
    /** AI が書いた返信そのもの (staff の下書き用)。 */
    draftReply: text("draft_reply", { mode: "json" }).$type<
      import("@stella/shared/review/ai-review").AiLearnerReply
    >(),
    /** 解答例との照合を通した、受講者に見せてよい返信と所見。 */
    learnerReply: text("learner_reply", { mode: "json" }).$type<
      import("@stella/shared/review/ai-review").LearnerAiFeedback
    >(),
    leakCheck: text("leak_check", { mode: "json" }).$type<
      import("@stella/shared/review/solution-leak").SolutionLeakResult & { action: string }
    >(),
    appliedRules: json<{ id: string; required: boolean; contentHash: string | null }[]>(
      "applied_rules",
      [],
    ),
    ruleSetHash: text("rule_set_hash"),
    provider: text("provider", { enum: ["anthropic", "openai"] }),
    failure: text("failure", {
      enum: [
        "unavailable",
        "refusal",
        "timeout",
        "invalid-format",
        "too-large",
        "stale-material",
        "error",
      ],
    }),
    styleFeedback:
      safeJson<import("@stella/shared/tasks/problems").StyleReviewFeedback>("style_feedback"),
    model: text("model"),
    promptVersion: text("prompt_version").notNull(),
    thresholdVersion: text("threshold_version").notNull(),
    usage: text("usage", { mode: "json" }).$type<Record<string, number | null>>(),
    disposition: text("disposition", { enum: ["applied", "superseded"] }),
    appliedAt: ts("applied_at"),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    submissionIdx: index("ai_reviews_submission_idx").on(t.submissionId, t.createdAt),
    tenantIdx: index("ai_reviews_tenant_idx").on(t.tenantId, t.createdAt),
    appliedIdx: index("ai_reviews_applied_idx").on(t.appliedAt),
  }),
);

/**
 * AI が合格にした提出を人が確認した記録 (#34、07 §6.4 の 6)。期間は限らない。
 * confirmed = 確認済み、commented = 判定を変えずにコメントを足した (受講者へ通知)、
 * overturned = 再提出に覆した (その提出の合格とスキルの証拠を取り消し、理由を受講者へ通知)。
 */
export const submissionChecks = sqliteTable(
  "submission_checks",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    submissionId: text("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),
    aiReviewId: text("ai_review_id").references(() => aiReviews.id, { onDelete: "set null" }),
    reviewerId: text("reviewer_id").references(() => profiles.id, { onDelete: "set null" }),
    result: text("result", { enum: ["confirmed", "commented", "overturned"] }).notNull(),
    comment: text("comment").notNull().default(""),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    submissionIdx: index("submission_checks_submission_idx").on(t.submissionId, t.createdAt),
    tenantIdx: index("submission_checks_tenant_idx").on(t.tenantId, t.createdAt),
    reviewerIdx: index("submission_checks_reviewer_idx").on(t.reviewerId),
    aiReviewIdx: index("submission_checks_ai_review_idx").on(t.aiReviewId),
  }),
);

/**
 * 人が AI の判定を覆した記録 (#34、07 §6.4 の 7)。ルーブリックと AI への指示の改善に使う。
 * post-check = AI が合格にした提出を事後確認で覆した、final-review = 人に回した提出で
 * AI の判定案と違う判定 (合格か否か) にした。AI の所見は `ai_reviews` を引く。
 */
export const aiReviewOverrides = sqliteTable(
  "ai_review_overrides",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    submissionId: text("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),
    aiReviewId: text("ai_review_id")
      .notNull()
      .references(() => aiReviews.id, { onDelete: "cascade" }),
    source: text("source", { enum: ["post-check", "final-review"] }).notNull(),
    aiVerdict: text("ai_verdict", { enum: ["pass", "resubmit"] }).notNull(),
    humanVerdict: text("human_verdict", { enum: ["pass", "resubmit", "fail"] }).notNull(),
    reviewerId: text("reviewer_id").references(() => profiles.id, { onDelete: "set null" }),
    note: text("note").notNull().default(""),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    tenantIdx: index("ai_review_overrides_tenant_idx").on(t.tenantId, t.createdAt),
    submissionIdx: index("ai_review_overrides_submission_idx").on(t.submissionId),
    aiReviewIdx: index("ai_review_overrides_ai_review_idx").on(t.aiReviewId),
    reviewerIdx: index("ai_review_overrides_reviewer_idx").on(t.reviewerId),
  }),
);

/**
 * コメント集 (#34、07 §6.4 の 4)。課題のパターンごとに、よくある違反と定型コメントを持つ。
 * `stage_id` が null ならすべてのステージ、`pattern` が null ならステージの全パターンに出す。
 */
export const reviewCommentTemplates = sqliteTable(
  "review_comment_templates",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    stageId: text("stage_id").references(() => stages.id, { onDelete: "cascade" }),
    pattern: text("pattern"),
    /** コーディング規則の ID (`coding_rules` は seed で入れ直すので外部キーにしない)。 */
    ruleId: text("rule_id"),
    violation: text("violation").notNull(),
    body: text("body").notNull(),
    createdBy: text("created_by").references(() => profiles.id, { onDelete: "set null" }),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => ({
    scopeIdx: index("review_comment_templates_scope_idx").on(t.tenantId, t.stageId, t.pattern),
    stageIdx: index("review_comment_templates_stage_idx").on(t.stageId),
    creatorIdx: index("review_comment_templates_creator_idx").on(t.createdBy),
  }),
);

/** コーディング規則の正本 (packages/content/coding-rules.md とステージの追加分)。seed が入れる。 */
export const codingRules = sqliteTable(
  "coding_rules",
  {
    id: text("id").primaryKey(),
    /** `common` かステージの slug。 */
    scope: text("scope").notNull(),
    position: integer("position").notNull(),
    title: text("title").notNull(),
    statement: text("statement").notNull(),
    appliesTo: text("applies_to").notNull(),
    introducedIn: text("introduced_in").notNull(),
    exception: text("exception"),
    contentHash: text("content_hash").notNull(),
  },
  (t) => ({ scopeIdx: index("coding_rules_scope_idx").on(t.scope, t.position) }),
);

export const skills = sqliteTable("skills", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
});
export const skillEvidence = sqliteTable(
  "skill_evidence",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    skillId: text("skill_id")
      .notNull()
      .references(() => skills.id),
    level: text("level", { enum: ["supported", "independent", "retained"] }).notNull(),
    submissionId: text("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),
    assisted: integer("assisted", { mode: "boolean" }).notNull(),
    createdAt: tsNow("created_at"),
  },
  (t) => ({
    evidenceUnique: uniqueIndex("skill_evidence_submission_skill_uq").on(t.submissionId, t.skillId),
    userIdx: index("skill_evidence_user_idx").on(t.userId),
  }),
);

// ---------------------------------------------------------------
// 修了証
// ---------------------------------------------------------------

export const certificates = sqliteTable(
  "certificates",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    certCode: text("cert_code").notNull().unique(),
    issuedBy: text("issued_by"),
    issuedAt: tsNow("issued_at"),
    criteriaSnapshot: json<Record<string, unknown>>("criteria_snapshot", {}),
    recipientName: text("recipient_name").notNull(),
    stageTitle: text("stage_title").notNull(),
    issuerName: text("tenant_name").notNull(),
    revoked: integer("revoked", { mode: "boolean" }).notNull().default(false),
  },
  (t) => ({
    // 1 ユーザー 1 ステージにつき 1 通。 発行 API はこの制約を前提に
    // `onConflictDoNothing` で競合時のべき等性を担保する (制約が無いと D1 が
    // "ON CONFLICT clause does not match any PRIMARY KEY or UNIQUE constraint" で
    // 落ち、 修了証発行が常に 500 になる)。
    userStageUnique: uniqueIndex("certificates_user_stage_uq").on(t.userId, t.stageId),
  }),
);

// ---------------------------------------------------------------
// 排他ロック / 専用ステージの割当
// ---------------------------------------------------------------

/**
 * 汎用の排他ロック (Issue #237)。
 *
 * D1 の `insert ... on conflict do nothing` が「無ければ入れる」を不可分に行えることを
 * 使った素朴なミューテックス。 食い違わせたくない複数の書き込み (例: レッスン本文の
 * 更新とリビジョンの記録) を 1 つのロックの中で行い、 同じ対象への同時操作を直列化する。
 * `expires_at` を過ぎたロックは取り直せる (保持中に Worker が落ちても詰まらない)。
 */
export const resourceLocks = sqliteTable("resource_locks", {
  /** ロック対象の識別子 (例: `lesson-markdown:<lessonId>`)。 */
  id: text("id").primaryKey(),
  /** 取得者を表す使い捨てトークン。 自分が取ったロックだけを解放するために持つ。 */
  holder: text("holder").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
});

/** 受講者ごとの専用ステージ (`audience = granted`) 割当。 マップ掲載のみ — enrollment は自己開始。 */
export const stageGrants = sqliteTable(
  "stage_grants",
  {
    id: uuid(),
    tenantId: text("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .$defaultFn(() => LEGACY_TENANT_ID),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    profileId: text("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    sourceName: text("source_name"),
    dueAt: text("due_at"),
    message: text("message"),
    grantedBy: text("granted_by"),
    grantedAt: tsNow("granted_at"),
  },
  (t) => ({
    stageProfileUnique: uniqueIndex("stage_grants_stage_profile_uq").on(t.stageId, t.profileId),
    profileIdx: index("stage_grants_profile_idx").on(t.profileId),
  }),
);

// ---------------------------------------------------------------
// 監査ログ
// ---------------------------------------------------------------

export const auditLogs = sqliteTable("audit_logs", {
  id: uuid(),
  tenantId: text("tenant_id")
    .notNull()
    .$defaultFn(() => LEGACY_TENANT_ID),
  actorId: text("actor_id"),
  actorName: text("actor_name").notNull().default(""),
  actorRole: text("actor_role"),
  action: text("action").notNull(),
  targetType: text("target_type").notNull(),
  targetId: text("target_id"),
  ip: text("ip"),
  metadata: json<Record<string, unknown>>("metadata", {}),
  createdAt: tsNow("created_at"),
});

// ---------------------------------------------------------------
// サポート問い合わせ (ログイン不要フォーム)
// ---------------------------------------------------------------

/**
 * サポート問い合わせ。 ログイン画面「サポート」リンク先の公開フォームから投稿される。
 * 未ログインでも投稿できるため tenant / user は任意 (ログイン中のみ user_id を記録)。
 */
export const supportInquiries = sqliteTable("support_inquiries", {
  id: uuid(),
  name: text("name").notNull().default(""),
  email: text("email").notNull(),
  category: text("category", {
    enum: ["login", "account", "billing", "bug", "other"],
  })
    .notNull()
    .default("other"),
  message: text("message").notNull(),
  status: text("status", { enum: ["open", "closed"] })
    .notNull()
    .default("open"),
  userId: text("user_id"),
  createdAt: tsNow("created_at"),
});

/** D1 smoke 用テーブル名一覧 (auth 含む)。 */
export const APP_TABLES = [
  "auth_users",
  "auth_otp_codes",
  "auth_vscode_links",
  "tenants",
  "profiles",
  "stages",
  "sections",
  "lessons",
  "lesson_revisions",
  "lesson_progress",
  "study_activity",
  "stage_path_events",
  "learner_focus",
  "stage_unlocks",
  "stage_grants",
  "quizzes",
  "quiz_questions",
  "quiz_options",
  "quiz_attempts",
  "books",
  "book_chapters",
  "book_chapter_progress",
  "book_quiz_attempts",
  "articles",
  "article_progress",
  "article_quiz_attempts",
  "article_reports",
  "review_cards",
  "review_logs",
  "enrollments",
  "enrollment_presets",
  "enrollment_preset_items",
  "announcements",
  "notifications",
  "submissions",
  "certificates",
  "audit_logs",
  "support_inquiries",
] as const;

export const TABLE_COUNT = APP_TABLES.length;

/** 外部アプリの認証情報。平文トークンは保存しない。 */
export const integrationClients = sqliteTable("integration_clients", {
  id: uuid(),
  name: text("name").notNull(),
  tokenHash: text("token_hash").notNull().unique(),
  tokenPrefix: text("token_prefix").notNull(),
  scopes: json<import("@stella/shared/integrations/types").IntegrationScope[]>("scopes", []),
  allowedStagePrefixes: json<string[]>("allowed_stage_prefixes", []),
  enabled: integer("enabled", { mode: "boolean" }).notNull().default(true),
  lastUsedAt: ts("last_used_at"),
  createdBy: text("created_by").references(() => profiles.id, { onDelete: "set null" }),
  createdAt: tsNow("created_at"),
  updatedAt: tsNowUpd("updated_at"),
});
export const groups = sqliteTable(
  "groups",
  {
    id: uuid(),
    clientId: text("client_id").references(() => integrationClients.id, { onDelete: "cascade" }),
    externalKey: text("external_key"),
    shareProgress: integer("share_progress", { mode: "boolean" }).notNull().default(false),
    shareActivity: integer("share_activity", { mode: "boolean" }).notNull().default(false),
    /** 記事の公開範囲に使えるか。migration 0124 で追加。既定はオフ。 */
    allowArticles: integer("allow_articles", { mode: "boolean" }).notNull().default(false),
    createdBy: text("created_by").references(() => profiles.id, { onDelete: "set null" }),
    name: text("name").notNull(),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => [
    uniqueIndex("groups_client_key").on(t.clientId, t.externalKey),
    check(
      "groups_client_external_key_pair",
      sql`(${t.clientId} IS NULL) = (${t.externalKey} IS NULL)`,
    ),
    check(
      "groups_external_key_check",
      sql`length(${t.externalKey}) BETWEEN 1 AND 100 AND ${t.externalKey} NOT GLOB '*[^A-Za-z0-9:_-]*'`,
    ),
    check("groups_share_progress_check", sql`${t.shareProgress} IN (0, 1)`),
    check("groups_share_activity_check", sql`${t.shareActivity} IN (0, 1)`),
    check("groups_allow_articles_check", sql`${t.allowArticles} IN (0, 1)`),
  ],
);
export const groupMembers = sqliteTable(
  "group_members",
  {
    groupId: text("group_id")
      .notNull()
      .references(() => groups.id, { onDelete: "cascade" }),
    profileId: text("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    externalId: text("external_id"),
    peerName: text("peer_name"),
    hidden: integer("hidden", { mode: "boolean" }).notNull().default(false),
    joinedAt: tsNow("joined_at"),
  },
  (t) => [
    primaryKey({ columns: [t.groupId, t.profileId] }),
    index("group_members_profile").on(t.profileId),
    uniqueIndex("group_members_external_unique").on(t.groupId, t.externalId),
    check("group_members_peer_name_check", sql`length(${t.peerName}) BETWEEN 1 AND 50`),
    check("group_members_hidden_check", sql`${t.hidden} IN (0, 1)`),
  ],
);

export const groupStages = sqliteTable(
  "group_stages",
  {
    groupId: text("group_id")
      .notNull()
      .references(() => groups.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    dueAt: text("due_at"),
    message: text("message"),
  },
  (t) => [primaryKey({ columns: [t.groupId, t.stageId] })],
);

export const groupWeeklyGoals = sqliteTable(
  "group_weekly_goals",
  {
    groupId: text("group_id")
      .notNull()
      .references(() => groups.id, { onDelete: "cascade" }),
    weekStart: text("week_start").notNull(),
    target: integer("target"),
    setBy: text("set_by").references(() => profiles.id, { onDelete: "set null" }),
    createdAt: tsNow("created_at"),
  },
  (t) => [
    primaryKey({ columns: [t.groupId, t.weekStart] }),
    check("group_weekly_goals_target_check", sql`${t.target} BETWEEN 1 AND 1000`),
  ],
);

export const groupWeeklyGoalResults = sqliteTable(
  "group_weekly_goal_results",
  {
    groupId: text("group_id")
      .notNull()
      .references(() => groups.id, { onDelete: "cascade" }),
    weekStart: text("week_start").notNull(),
    target: integer("target").notNull(),
    count: integer("count").notNull(),
    achievedAt: ts("achieved_at"),
    closedAt: ts("closed_at"),
  },
  (t) => [primaryKey({ columns: [t.groupId, t.weekStart] })],
);

export const groupActivityReactions = sqliteTable(
  "group_activity_reactions",
  {
    groupId: text("group_id")
      .notNull()
      .references(() => groups.id, { onDelete: "cascade" }),
    kind: text("kind", { enum: ["stage_start", "stage_clear", "task_pass", "ahead"] }).notNull(),
    targetProfileId: text("target_profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    ref: text("ref").notNull(),
    fromProfileId: text("from_profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    emoji: text("emoji").notNull(),
    createdAt: ts("created_at").notNull(),
  },
  (t) => [
    primaryKey({
      columns: [t.groupId, t.kind, t.targetProfileId, t.ref, t.fromProfileId, t.emoji],
    }),
    // プロフィール削除時の CASCADE が target_profile_id で引く。
    index("group_activity_reactions_target_created").on(t.targetProfileId, t.createdAt),
    index("group_activity_reactions_created").on(t.createdAt),
    check(
      "group_activity_reactions_kind_check",
      sql`${t.kind} IN ('stage_start', 'stage_clear', 'task_pass', 'ahead')`,
    ),
  ],
);

export const effectiveStageGrants = sqliteView("effective_stage_grants", {
  stageId: text("stage_id").notNull(),
  profileId: text("profile_id").notNull(),
  dueAt: text("due_at"),
  message: text("message"),
  sourceName: text("source_name"),
  groupId: text("group_id"),
}).existing();

/** 連携用の不変の出来事索引。既存テーブルのトリガーが同じトランザクションで記録する。 */
export const integrationEvents = sqliteTable(
  "integration_events",
  {
    seq: integer("seq").primaryKey({ autoIncrement: true }),
    id: text("id").notNull().unique(),
    type: text("type").notNull(),
    occurredAt: ts("occurred_at").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    taskId: text("task_id").references(() => tasks.id, { onDelete: "cascade" }),
    submissionId: text("submission_id"),
    source: text("source"),
    submissionAttempt: integer("submission_attempt").notNull().default(1),
    reason: text("reason"),
    problemId: text("problem_id"),
    contentHash: text("content_hash"),
    problemDependencies: safeJson<string[]>("problem_dependencies"),
  },
  (t) => ({
    position: index("integration_events_position_idx").on(t.occurredAt, t.id),
    scope: index("integration_events_scope_idx").on(t.userId, t.stageId, t.occurredAt),
    problem: index("integration_events_problem_idx").on(
      t.userId,
      t.taskId,
      t.problemId,
      t.contentHash,
      t.source,
      t.occurredAt,
    ),
  }),
);

export const pointAccounts = sqliteTable(
  "point_accounts",
  {
    userId: text("user_id")
      .primaryKey()
      .references(() => profiles.id, { onDelete: "cascade" }),
    balance: integer("balance").notNull().default(0),
    earnedTotal: integer("earned_total").notNull().default(0),
    startedOn: text("started_on").notNull(),
    createdAt: tsNow("created_at"),
    updatedAt: tsNow("updated_at"),
  },
  (t) => [check("point_accounts_balance_check", sql`${t.balance} >= 0`)],
);

export const pointLedger = sqliteTable(
  "point_ledger",
  {
    id: uuid(),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    delta: integer("delta").notNull(),
    kind: text("kind", { enum: POINT_LEDGER_KINDS }).notNull(),
    refKey: text("ref_key").notNull(),
    studyDate: text("study_date"),
    stageId: text("stage_id").references(() => stages.id, { onDelete: "set null" }),
    note: text("note"),
    createdBy: text("created_by"),
    createdAt: tsNow("created_at"),
  },
  (t) => [
    uniqueIndex("point_ledger_ref_uq").on(t.userId, t.kind, t.refKey),
    index("point_ledger_user_created_idx").on(t.userId, t.createdAt),
    check("point_ledger_delta_check", sql`${t.delta} <> 0`),
    check(
      "point_ledger_kind_check",
      sql`${t.kind} IN (${sql.join(
        POINT_LEDGER_KINDS.map((kind) => sql.raw(`'${kind}'`)),
        sql`, `,
      )})`,
    ),
  ],
);

export const stageOffers = sqliteTable(
  "stage_offers",
  {
    stageId: text("stage_id")
      .primaryKey()
      .references(() => stages.id, { onDelete: "cascade" }),
    mode: text("mode", { enum: ["purchase", "auto"] }).notNull(),
    price: integer("price").notNull(),
    updatedBy: text("updated_by").references(() => profiles.id, { onDelete: "set null" }),
    createdAt: tsNow("created_at"),
    updatedAt: tsNow("updated_at"),
  },
  (t) => [
    check(
      "stage_offers_price_check",
      sql`typeof(${t.price}) = 'integer' AND ((${t.mode} = 'auto' AND ${t.price} = 0) OR (${t.mode} = 'purchase' AND ${t.price} BETWEEN 1 AND 100000))`,
    ),
  ],
);

export const stageEntitlements = sqliteTable(
  "stage_entitlements",
  {
    stageId: text("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    profileId: text("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    source: text("source", { enum: ["purchase", "auto"] }).notNull(),
    pricePaid: integer("price_paid").notNull().default(0),
    acquiredAt: tsNow("acquired_at"),
  },
  (t) => [
    primaryKey({ columns: [t.stageId, t.profileId] }),
    index("stage_entitlements_profile_idx").on(t.profileId),
    check("stage_entitlements_source_check", sql`${t.source} IN ('purchase', 'auto')`),
    check("stage_entitlements_price_check", sql`${t.pricePaid} >= 0`),
  ],
);

export const effectiveStageAccess = sqliteView("effective_stage_access", {
  stageId: text("stage_id").notNull(),
  profileId: text("profile_id").notNull(),
  source: text("source", { enum: ["grant", "group", "purchase", "auto"] }).notNull(),
}).existing();

// ---------------------------------------------------------------
// 本
// ---------------------------------------------------------------

export const books = sqliteTable(
  "books",
  {
    id: uuid(),
    ownerId: text("owner_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    packageId: text("package_id").notNull(),
    title: text("title").notNull(),
    authors: json<string[]>("authors", []),
    isbn: text("isbn"),
    edition: text("edition"),
    reviewEnabled: integer("review_enabled", { mode: "boolean" }).notNull().default(true),
    revision: integer("revision").notNull().default(1),
    importToken: text("import_token"),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => [
    uniqueIndex("books_owner_package_uq").on(t.ownerId, t.packageId),
    check("books_review_enabled_check", sql`${t.reviewEnabled} in (0, 1)`),
  ],
);

export const bookChapters = sqliteTable(
  "book_chapters",
  {
    id: uuid(),
    bookId: text("book_id")
      .notNull()
      .references(() => books.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    order: integer("order").notNull(),
    title: text("title").notNull(),
    pages: text("pages"),
    keyPoints: text("key_points", { mode: "json" }).$type<string[]>().notNull(),
    summary: text("summary").notNull(),
    questions: text("questions", { mode: "json" }).$type<BookQuestion[]>().notNull(),
    contentHash: text("content_hash").notNull(),
    updatedAt: tsNowUpd("updated_at"),
  },
  (t) => [uniqueIndex("book_chapters_book_key_uq").on(t.bookId, t.key)],
);

export const bookChapterProgress = sqliteTable(
  "book_chapter_progress",
  {
    chapterId: text("chapter_id")
      .notNull()
      .references(() => bookChapters.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    openedAt: ts("opened_at"),
    passedAt: ts("passed_at"),
    bestScore: integer("best_score"),
    /** 章を開くたびに更新する (opened_at は初回のまま)。migration 0122 で追加。列の位置は最後。 */
    lastOpenedAt: ts("last_opened_at"),
  },
  (t) => [
    primaryKey({ columns: [t.chapterId, t.userId] }),
    index("book_chapter_progress_user_idx").on(t.userId),
  ],
);

export const bookQuizAttempts = sqliteTable(
  "book_quiz_attempts",
  {
    id: uuid(),
    chapterId: text("chapter_id")
      .notNull()
      .references(() => bookChapters.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    score: integer("score").notNull(),
    passed: integer("passed", { mode: "boolean" }).notNull(),
    answers: text("answers", { mode: "json" })
      .$type<{ questionId: string; selected: number[]; correct: boolean }[]>()
      .notNull(),
    submittedAt: tsNow("submitted_at"),
  },
  (t) => [
    index("book_quiz_attempts_user_idx").on(t.userId, t.submittedAt),
    index("book_quiz_attempts_chapter_idx").on(t.chapterId),
    check("book_quiz_attempts_passed_check", sql`${t.passed} in (0, 1)`),
  ],
);

// ---------------------------------------------------------------
// 記事
// ---------------------------------------------------------------

export const articles = sqliteTable(
  "articles",
  {
    id: uuid(),
    packageId: text("package_id").notNull().unique(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    keyPoints: text("key_points", { mode: "json" }).$type<string[]>().notNull(),
    body: text("body").notNull(),
    tags: json<string[]>("tags", []),
    questions: text("questions", { mode: "json" }).$type<ReadingQuestion[]>().notNull(),
    contentHash: text("content_hash").notNull(),
    status: text("status").$type<ArticleStatus>().notNull().default("draft"),
    publishedAt: ts("published_at"),
    revision: integer("revision").notNull().default(1),
    createdBy: text("created_by").references(() => profiles.id, { onDelete: "set null" }),
    createdAt: tsNow("created_at"),
    updatedAt: tsNowUpd("updated_at"),
    /** 作者。migration 0124 で追加。既存行は created_by を写す。削除すると記事も消える。 */
    authorId: text("author_id").references(() => profiles.id, { onDelete: "cascade" }),
    audience: text("audience").$type<ArticleAudience>().notNull().default("app"),
    withdrawnBy: text("withdrawn_by").references(() => profiles.id, { onDelete: "set null" }),
    withdrawReason: text("withdraw_reason"),
    /** 「本文は自分の言葉で書きました」を確認した日時 (ミリ秒)。 */
    ownWordsConfirmedAt: ts("own_words_confirmed_at"),
  },
  (t) => [
    index("articles_status_published_idx").on(t.status, t.publishedAt),
    index("articles_author_idx").on(t.authorId),
    check("articles_status_check", sql`${t.status} in ('draft', 'published', 'withdrawn')`),
    check("articles_audience_check", sql`${t.audience} in ('app', 'groups')`),
    check(
      "articles_withdraw_reason_check",
      sql`${t.withdrawReason} is null or length(${t.withdrawReason}) <= 500`,
    ),
  ],
);

/** グループ公開の記事が、どのグループのメンバーに見えるか。 */
export const articleGroups = sqliteTable(
  "article_groups",
  {
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    groupId: text("group_id")
      .notNull()
      .references(() => groups.id, { onDelete: "cascade" }),
  },
  (t) => [
    primaryKey({ columns: [t.articleId, t.groupId] }),
    index("article_groups_group_idx").on(t.groupId),
  ],
);

export const articleProgress = sqliteTable(
  "article_progress",
  {
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    openedAt: ts("opened_at"),
    passedAt: ts("passed_at"),
    bestScore: integer("best_score"),
  },
  (t) => [
    primaryKey({ columns: [t.articleId, t.userId] }),
    index("article_progress_user_idx").on(t.userId),
  ],
);

export const articleQuizAttempts = sqliteTable(
  "article_quiz_attempts",
  {
    id: uuid(),
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    score: integer("score").notNull(),
    passed: integer("passed", { mode: "boolean" }).notNull(),
    answers: text("answers", { mode: "json" })
      .$type<{ questionId: string; selected: number[]; correct: boolean }[]>()
      .notNull(),
    submittedAt: tsNow("submitted_at"),
  },
  (t) => [
    index("article_quiz_attempts_user_idx").on(t.userId, t.submittedAt),
    index("article_quiz_attempts_article_idx").on(t.articleId),
    check("article_quiz_attempts_passed_check", sql`${t.passed} in (0, 1)`),
  ],
);

/** 記事の報告 (migration 0125)。1 人が同じ記事に送れるのは 1 回。解決済みも残す。 */
export const articleReports = sqliteTable(
  "article_reports",
  {
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    reporterId: text("reporter_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    reason: text("reason").notNull(),
    resolvedAt: ts("resolved_at"),
    createdAt: tsNow("created_at"),
  },
  (t) => [
    primaryKey({ columns: [t.articleId, t.reporterId] }),
    index("article_reports_reporter_idx").on(t.reporterId),
    index("article_reports_open_idx").on(t.resolvedAt, t.articleId),
    check("article_reports_reason_check", sql`length(${t.reason}) between 1 and 500`),
  ],
);
