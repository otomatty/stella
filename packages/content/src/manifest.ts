/**
 * packages/content/stages/<slug>/modules/** を走査して、LMS の Stage /
 * Section / Lesson と quiz seed を組み立てる。ファイルが正本で、D1 はここから
 * 毎回作り直される。ステージを足すときは stages/<slug>/ を増やす。
 *
 * 対応:
 *   stages/<slug>/stage.json   → Stage
 *   モジュール (m0..)            → Section
 *   トピック   (t1..)            → Lesson (type: "slides")
 *   レッスンの steps.md          → Lesson (type: "text")。手順のページ
 *   レッスンの practice.md 確認クイズ → Lesson (type: "quiz") + QuizSeed
 */

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type {
  Lesson as WebLesson,
  Section as WebSection,
  Stage as WebStage,
} from "../../../apps/web/src/data/types.js";
import type { LessonType } from "../../shared/src/cms/types.js";
import {
  firstMarkdownH1,
  publicReferences,
  referenceContentIds,
  readSourceRegistry,
  readUnitReferences,
  referencedMarkdown,
  referenceNotesMarkdown,
  referencesMarkdown,
} from "./source-references.js";
import {
  problemCommentMarkdown,
  problemFigureMarkerLines,
  problemInlineCode,
  splitProblemIntroduction,
} from "../../shared/src/tasks/problem-markdown.js";
import { problemStepLabel } from "../../shared/src/tasks/problem-steps.js";
import type { TaskProblem } from "../../shared/src/tasks/problems.js";
import type { PublicSourceReference } from "../../shared/src/tasks/source-reference.js";
import {
  isIslandWithoutRequirements,
  SKILL_MAP_ISLANDS,
} from "../../shared/src/skill-map/islands.js";
import { sortNatural } from "./natural-order.mjs";
import { parseQuiz } from "./parse-quiz.js";
import { parseKnowledge, readKnowledgeMetadata } from "./parse-knowledge.js";
import {
  assertKnownSkills,
  readEnvironment,
  readProblemComment,
  readUnit,
  registryIds,
  type TaskSeed,
  type UnitSeed,
} from "./task-content.js";
import { parseSlides } from "./parse-slides.js";
import { PROBLEM_DIAGRAM_ASSET_FOLDER } from "./problem-diagrams.js";
import { splitSlides } from "./split-slides.js";
import { type CodingRule, readCodingRules } from "./coding-rules.js";
import type { StageColor, StageConfig, QuizQuestionSeed, QuizSeed } from "./types.js";

export type ContentLesson = Omit<WebLesson, "type"> & { type: LessonType };
type ContentSection = Omit<WebSection, "lessons"> & { lessons: ContentLesson[] };
export type ContentStage = Omit<WebStage, "sections"> & {
  sections?: ContentSection[];
  placement?: {
    problems: { task_id: string; problem_id: string }[];
    passRate: number;
    questions: QuizQuestionSeed[];
  };
};

/** 既存コード互換。新ステージのテナントは stage.json の tenantId。 */
export const TENANT_ID = "ses";
/** 既存コード互換。いま入っているステージの slug。 */
export const ENTRY_STAGE_SLUG = "dev-env-basics";

const STAGE_COLORS = new Set<StageColor>(["indigo", "green", "amber", "slate"]);

export function assetPath(stageSlug: string, topicDir: string, fileName: string): string {
  // R2 に保存済みの接頭辞なので `courses` のまま
  return `tenant/${TENANT_ID}/courses/${stageSlug}/assets/${topicDir}/${fileName}`;
}

/**
 * stage.json の thumbnail 省略時に探すファイル名（この順に採用する）。
 *
 * scripts/check_thumbnails.mjs の CANDIDATES と同じ並びに保つこと。検査だけが知っている
 * 拡張子があると、CI は通るのに manifest が拾わず、無言でストライプ表示のままになる。
 */
const THUMBNAIL_CANDIDATES = [
  "thumbnail.webp",
  "thumbnail.png",
  "thumbnail.jpg",
  "thumbnail.jpeg",
] as const;

const THUMBNAIL_CONTENT_TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

/** ステージサムネイル 1 件。R2 のキーが D1 `stages.thumbnail_path` にそのまま入る。 */
export interface StageThumbnail {
  slug: string;
  tenantId: string;
  /** リポジトリ内の実ファイル（絶対パス） */
  sourceFile: string;
  /** R2 キー。内容ハッシュ入りなので、差し替えると URL ごと変わりキャッシュを跨がない。 */
  key: string;
  contentType: string;
}

/**
 * ステージディレクトリ直下のサムネイルを解決する。
 *
 * キーに内容ハッシュを混ぜるのは、公開 R2 の URL が固定だと差し替えが CDN /
 * ブラウザキャッシュに阻まれて反映されないため。古いキーのオブジェクトは
 * `bun run r2:orphans` の棚卸しに出る（参照は最新の 1 件だけ）。
 *
 * テナントは assetPath() と同じ TENANT_ID を使う。seed (export-seed-sql.ts) が
 * 教材コースを `emitStage("ses", ...)` で固定して入れるので、キーだけ stage.json の
 * tenantId に従うと「ses のコース行が別テナントのプレフィクスを指す」状態になり、
 * その別テナントの r2:orphans が配信中のサムネイルを孤児として消せてしまう。
 */
function resolveThumbnail(
  stageDir: string,
  slug: string,
  config: StageConfig & { tenantId: string },
): StageThumbnail | undefined {
  const explicit = config.thumbnail?.trim();
  if (explicit && (explicit.includes("..") || explicit.startsWith("/"))) {
    throw new Error(
      `stages/${slug}/stage.json の thumbnail はステージディレクトリ内の相対パスにしてください: ${explicit}`,
    );
  }
  const candidates = explicit ? [explicit] : [...THUMBNAIL_CANDIDATES];
  for (const rel of candidates) {
    const file = join(stageDir, rel);
    if (!existsSync(file)) continue;
    const ext = extname(file).toLowerCase();
    const contentType = THUMBNAIL_CONTENT_TYPES[ext];
    if (!contentType) {
      throw new Error(
        `stages/${slug} のサムネイルは ${Object.keys(THUMBNAIL_CONTENT_TYPES).join(" / ")} のみ対応しています: ${rel}`,
      );
    }
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 8);
    return {
      slug,
      tenantId: TENANT_ID,
      sourceFile: file,
      // R2 に保存済みの接頭辞なので `courses` のまま
      key: `tenant/${TENANT_ID}/courses/${slug}/thumbnail-${hash}${ext}`,
      contentType,
    };
  }
  if (explicit) {
    throw new Error(
      `stages/${slug}/stage.json の thumbnail が指すファイルがありません: ${explicit}`,
    );
  }
  return undefined;
}

/**
 * スキルツリーの星に出すステージアイコン (`stages/<slug>/icon.svg`)。
 *
 * 単色シルエットの SVG で、色は持たず画面側が CSS mask + currentColor で塗る
 * (ダーク / ライトどちらのテーマでも星の文字色に追従する)。キーはサムネイルと
 * 同じく内容ハッシュ入りで、D1 `stages.icon_path` と R2 のキー計算を一致させる。
 */
function resolveIcon(stageDir: string, slug: string): StageThumbnail | undefined {
  const file = join(stageDir, "icon.svg");
  if (!existsSync(file)) return undefined;
  const hash = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 8);
  return {
    slug,
    tenantId: TENANT_ID,
    sourceFile: file,
    // R2 に保存済みの接頭辞なので `courses` のまま
    key: `tenant/${TENANT_ID}/courses/${slug}/icon-${hash}.svg`,
    contentType: "image/svg+xml",
  };
}

/**
 * 直下のディレクトリを自然順で返す。並び = セクション / レッスン / トピックの順序なので、
 * 辞書順にすると `m10-mock-exam` が `m1` と `m2` の間に割り込む。
 */
function dirsIn(path: string): string[] {
  return sortNatural(readdirSync(path).filter((e) => statSync(join(path, e)).isDirectory()));
}

function defaultStagesRoot(): string {
  return join(dirname(fileURLToPath(import.meta.url)), "..", "stages");
}

function readStageConfig(stageDir: string, slug: string): StageConfig & { tenantId: string } {
  const file = join(stageDir, "stage.json");
  if (!existsSync(file)) {
    throw new Error(
      `stages/${slug}/stage.json がありません。templates/stage.json をコピーしてください。`,
    );
  }
  const raw = JSON.parse(readFileSync(file, "utf8")) as StageConfig;
  if (Object.hasOwn(raw, "exercises"))
    throw new Error(
      `stages/${slug}/stage.json の exercises は廃止されました。課題は単元の tasks/ に置いてください。`,
    );
  if (raw.format !== undefined && raw.format !== 1 && raw.format !== 2)
    throw new Error(`stages/${slug}: format は 1 / 2 にしてください`);
  if (raw.review !== undefined && typeof raw.review !== "boolean")
    throw new Error(`stages/${slug}/stage.json の review は true / false にしてください`);
  if (raw.format === 2 || raw.plannedHours !== undefined) {
    if (
      typeof raw.plannedHours !== "number" ||
      !Number.isFinite(raw.plannedHours) ||
      raw.plannedHours <= 0
    )
      throw new Error(`stages/${slug}: plannedHours は正の数にしてください`);
  }
  if (raw.format === 2) {
    readEnvironment(dirname(dirname(stageDir)), raw.environment);
  }
  if (typeof raw.title !== "string" || raw.title.trim() === "") {
    throw new Error(`stages/${slug}/stage.json の title が空です。`);
  }
  if (raw.color != null && !STAGE_COLORS.has(raw.color)) {
    throw new Error(`stages/${slug}/stage.json の color が不正です: ${raw.color}`);
  }
  if (raw.prerequisites != null) {
    if (!Array.isArray(raw.prerequisites) || raw.prerequisites.some((p) => typeof p !== "string")) {
      throw new Error(`stages/${slug}/stage.json の prerequisites は slug の配列にしてください。`);
    }
    const trimmed = raw.prerequisites.map((p) => p.trim());
    if (trimmed.some((p) => p === "")) {
      throw new Error(`stages/${slug}/stage.json の prerequisites に空の slug があります。`);
    }
    if (trimmed.includes(slug)) {
      throw new Error(`stages/${slug}/stage.json の prerequisites が自分自身を指しています。`);
    }
    if (new Set(trimmed).size !== trimmed.length) {
      throw new Error(`stages/${slug}/stage.json の prerequisites に重複があります。`);
    }
  }
  if (raw.appearances != null) {
    if (!Array.isArray(raw.appearances) || raw.appearances.some((s) => typeof s !== "string")) {
      throw new Error(
        `stages/${slug}/stage.json の appearances は扇名 (文字列) の配列にしてください。`,
      );
    }
    const trimmed = raw.appearances.map((s) => s.trim());
    if (trimmed.some((s) => s === "")) {
      throw new Error(`stages/${slug}/stage.json の appearances に空の扇名があります。`);
    }
    if (new Set(trimmed).size !== trimmed.length) {
      throw new Error(`stages/${slug}/stage.json の appearances に重複があります。`);
    }
    if (trimmed.length < 2) {
      throw new Error(
        `stages/${slug}/stage.json の appearances は 2 つ以上の扇にしてください (1 つなら category で足ります)。`,
      );
    }
    // 扇ごとの親が無いと、複製は線の元も鍵も持てない (実行時は複製そのものを作らない)。
    if (raw.appearancePrerequisites == null) {
      throw new Error(
        `stages/${slug}/stage.json の appearances には appearancePrerequisites が必要です (全扇ぶんの親を書きます)。`,
      );
    }
  }
  if (raw.appearancePrerequisites != null) {
    const sectors = (raw.appearances ?? []).map((s) => s.trim());
    if (sectors.length === 0) {
      throw new Error(
        `stages/${slug}/stage.json の appearancePrerequisites には appearances が必要です。`,
      );
    }
    const groups = raw.appearancePrerequisites;
    if (typeof groups !== "object" || Array.isArray(groups)) {
      throw new Error(
        `stages/${slug}/stage.json の appearancePrerequisites は扇名 → slug 配列にしてください。`,
      );
    }
    const keys = Object.keys(groups);
    if ([...keys].sort().join("\0") !== [...sectors].sort().join("\0")) {
      throw new Error(
        `stages/${slug}/stage.json の appearancePrerequisites のキーは appearances と同じ扇にしてください。`,
      );
    }
    const union: string[] = [];
    for (const sector of sectors) {
      const slugs = groups[sector];
      if (!Array.isArray(slugs) || slugs.some((p) => typeof p !== "string")) {
        throw new Error(
          `stages/${slug}/stage.json の appearancePrerequisites.${sector} は slug の配列にしてください。`,
        );
      }
      const trimmedSlugs = slugs.map((p) => p.trim());
      if (trimmedSlugs.some((p) => p === "")) {
        throw new Error(
          `stages/${slug}/stage.json の appearancePrerequisites.${sector} に空の slug があります。`,
        );
      }
      if (trimmedSlugs.includes(slug)) {
        throw new Error(
          `stages/${slug}/stage.json の appearancePrerequisites.${sector} が自分自身を指しています。`,
        );
      }
      if (new Set(trimmedSlugs).size !== trimmedSlugs.length) {
        throw new Error(
          `stages/${slug}/stage.json の appearancePrerequisites.${sector} に重複があります。`,
        );
      }
      if (trimmedSlugs.length !== 1) {
        throw new Error(
          `stages/${slug}/stage.json の appearancePrerequisites.${sector} は slug をちょうど 1 つにしてください (その扇の親 = 線の元)。`,
        );
      }
      for (const prereq of trimmedSlugs) {
        if (!union.includes(prereq)) union.push(prereq);
      }
    }
    const listed = (raw.prerequisites ?? []).map((p) => p.trim());
    if (listed.join("\0") !== union.join("\0")) {
      throw new Error(
        `stages/${slug}/stage.json の prerequisites は appearancePrerequisites の和集合にしてください。`,
      );
    }
  }
  {
    const listed = (raw.prerequisites ?? []).map((p) => p.trim());
    if (raw.parent != null) {
      if (typeof raw.parent !== "string" || raw.parent.trim() === "") {
        throw new Error(`stages/${slug}/stage.json の parent は slug (文字列) にしてください。`);
      }
      if (raw.appearances != null) {
        throw new Error(
          `stages/${slug}/stage.json の parent は appearances と併用できません (扇ごとの親は appearancePrerequisites に書きます)。`,
        );
      }
      const allowPlacementOnly =
        raw.audience === "granted" &&
        listed.length === 0 &&
        isIslandWithoutRequirements(raw.category);
      if (!listed.includes(raw.parent.trim()) && !allowPlacementOnly) {
        throw new Error(
          `stages/${slug}/stage.json の parent は prerequisites に含めてください: ${raw.parent}`,
        );
      }
    } else if (listed.length >= 2 && raw.appearances == null) {
      throw new Error(
        `stages/${slug}/stage.json の prerequisites が 2 つ以上なので、線を引く 1 つを parent に指定してください。`,
      );
    }
  }
  if (raw.completion !== undefined && (raw.format !== 2 || raw.completion !== "tasks")) {
    throw new Error(
      `stages/${slug}/stage.json の completion には format 2 で tasks を指定できます。`,
    );
  }
  for (const field of ["canDo", "theme"] as const) {
    const value = raw[field];
    if (value != null && (typeof value !== "string" || value.trim() === "")) {
      throw new Error(`stages/${slug}/stage.json の ${field} は空でない文字列にしてください。`);
    }
  }
  const audience = raw.audience ?? "catalog";
  if (audience !== "catalog" && audience !== "granted") {
    throw new Error(
      `stages/${slug}/stage.json の audience は "catalog" または "granted" にしてください: ${String(raw.audience)}`,
    );
  }
  if (audience === "granted") {
    if (!raw.prerequisites?.length && !isIslandWithoutRequirements(raw.category)) {
      throw new Error(
        `stages/${slug}/stage.json の audience が granted のときは prerequisites を 1 つ以上書いてください。`,
      );
    }
    if (raw.appearances != null) {
      throw new Error(
        `stages/${slug}/stage.json の audience が granted のときは appearances を書けません。`,
      );
    }
  }
  const tenantId = raw.tenantId?.trim() || TENANT_ID;
  // seed は教材コースを TENANT_ID 固定で入れる。ここだけ別テナントを名乗れると、
  // コース行と R2 キーのテナントがずれる (どちらも黙って壊れる) ので先に落とす。
  if (tenantId !== TENANT_ID) {
    throw new Error(
      `stages/${slug}/stage.json の tenantId は "${TENANT_ID}" のみ対応しています: ${tenantId}`,
    );
  }
  return { ...raw, tenantId };
}

/**
 * 相対画像パスを R2 の公開パスへ書き換える。
 *
 * steps.md はレッスンディレクトリから見た `t1-.../assets/x.svg` 形式、
 * slides.md はトピックディレクトリから見た `assets/x.svg` 形式で書かれている。
 * 前者は自分でトピックを名乗るので `topicDir` を渡さず、後者は呼び出し側が渡す。
 */
function rewriteImagePaths(stageSlug: string, markdown: string, topicDir?: string): string {
  return markdown.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (whole, alt: string, src: string) => {
    if (/^https?:/.test(src)) return whole;
    const withTopic = /^(t[^/]+)\/assets\/(.+)$/.exec(src);
    if (withTopic) return `![${alt}](${assetPath(stageSlug, withTopic[1], withTopic[2])})`;
    const bare = /^(?:\.\/)?assets\/(.+)$/.exec(src);
    if (bare && topicDir) return `![${alt}](${assetPath(stageSlug, topicDir, bare[1])})`;
    return whole;
  });
}

/**
 * 確認クイズの所要時間表示。
 *
 * レッスン末尾の確認クイズは 3〜5 問なので既定は「5分」。ただし模擬試験
 * (aws-clf-c02-basics の M10 は 65 問) のような桁違いに長いクイズまで 5 分と
 * 出すと、受講者と講師の時間見積もりが大きく狂う。10 問を超えるものだけ
 * 1 問 80 秒で概算し、5 分単位に切り上げる。
 */
function quizDuration(questionCount: number, durationMinutes?: number): string {
  if (durationMinutes !== undefined) return `${durationMinutes}分`;
  if (questionCount <= 10) return "5分";
  return `${Math.ceil((questionCount * 80) / 60 / 5) * 5}分`;
}

/** レッスンディレクトリ ID (`l1-variables`) と id (`1-1`) から steps/quiz の安定キーを作る。 */
function lessonKey(topicIds: string[]): string {
  // トピック id は "1-1-2" 形式。先頭 2 節がレッスンを表す。
  const first = topicIds[0] ?? "";
  return first.split("-").slice(0, 2).join("-");
}

/**
 * ログインなしで読める単元 (`unit.json` の `public`) を置けるステージか。
 *
 * 公開するのは VS Code を入れる前に読む入口の単元だけ。前提のあるステージはスキルツリーで
 * 霧やロックの向こうにあり、本文を未ログインで読めると、伏せているステージの中身が漏れる。
 * 専用星 (`audience: granted`) は割り当てた受講者にしか見せないステージなので置けない。
 */
function assertPublicUnitStage(
  slug: string,
  unitId: string,
  config: StageConfig & { tenantId: string },
): void {
  if (config.audience === "granted")
    throw new Error(
      `stages/${slug}/modules/${unitId}: audience が granted のステージには、ログインなしで読める単元 (unit.json の public) を置けません`,
    );
  if ((config.prerequisites ?? []).length > 0 || (config.appearances ?? []).length > 0)
    throw new Error(
      `stages/${slug}/modules/${unitId}: ログインなしで読める単元 (unit.json の public) は、前提のないステージ (スキルツリーの入口) にだけ置けます`,
    );
}

/** 先頭の括弧が末尾で閉じる場合だけ外し、括弧が並ぶ補足はそのまま残す。 */
function unwrapProblemIntroduction(text: string): string {
  const open = text[0];
  const close = open === "（" ? "）" : open === "(" ? ")" : undefined;
  if (!close || !text.endsWith(close)) return text;

  let depth = 1;
  for (let index = 1; index < text.length; index++) {
    if (text[index] === open) depth++;
    if (text[index] === close) depth--;
    if (depth === 0) return index === text.length - 1 ? text.slice(1, -1).trim() : text;
  }
  return text;
}

/** 画面に題名があるので、雛形のコメントから問題を解くための補足だけを本文にする。 */
function problemStepMarkdown(task: TaskSeed, problem: TaskProblem, title: string): string {
  if (problem.statement !== undefined) return problem.statement;
  const { heading: firstLine = title, details = [] } =
    readProblemComment(task.definition.runner, problem, task.bundle.files) ?? {};
  const hasTitle = firstLine.startsWith(title);
  const { introduction, consumed } = splitProblemIntroduction(
    hasTitle ? firstLine.slice(title.length).replace(/^[。、.,\s]+/, "") : firstLine,
    details,
  );
  const supplementalLines = details.slice(consumed).filter((line) => line.trim() !== title);
  let markdown = problemCommentMarkdown(supplementalLines);
  const diagram = task.diagrams?.get(problem.id);
  if (diagram) {
    const lines = markdown.split("\n");
    const [marker] = problemFigureMarkerLines(lines);
    const key = assetPath(task.stageId, PROBLEM_DIAGRAM_ASSET_FOLDER, basename(diagram.file));
    const alt = diagram.alt.replace(/[\\[\]!`*_&<>]/g, "\\$&");
    lines[marker] = `![${alt}](${key})`;
    markdown = lines.join("\n");
  }
  const formattedIntroduction = problemInlineCode(
    hasTitle && consumed === 0 ? unwrapProblemIntroduction(introduction) : introduction,
  );
  // 番号と直後の型や呼び出しが同じコードスパンに入ることがある。
  const bodyIntroduction = hasTitle
    ? formattedIntroduction
    : formattedIntroduction.replace(/^問(?:\d+[ \t　]+|(`+)\d+[ \t　]+)/, "$1");
  return [bodyIntroduction, markdown].filter(Boolean).join("\n\n");
}

/** 指定された動画の単元に問題を置き、提出順をレッスンの位置から決めます。 */
function insertProblemSteps(
  sections: ContentSection[],
  tasks: TaskSeed[],
  stepsAfterTopic: ReadonlyMap<string, string>,
) {
  const topics = new Map(
    sections.flatMap((section, unitIndex) =>
      section.lessons.flatMap((lesson, lessonIndex) =>
        lesson.type === "slides" ? [[lesson.id, { unitIndex, lessonIndex }] as const] : [],
      ),
    ),
  );
  const after = new Map<string, ContentLesson[]>();
  for (const task of tasks) {
    if (!task.bundle.manifest.problemSteps) continue;
    const unitIndex = sections.findIndex((section) => section.id === task.unitId);
    const problems = (task.definition.problems ?? []).map((problem, index) => {
      const afterLessonId = problem.after;
      const topic = afterLessonId ? topics.get(afterLessonId) : undefined;
      if (!afterLessonId || !topic || topic.unitIndex > unitIndex) {
        throw new Error(
          `${task.definition.id} の問題 ${problem.id} の after は同じ単元か前の単元のトピック ID を書いてください: ${problem.after}`,
        );
      }
      return { problem, index, afterLessonId, ...topic };
    });
    problems.sort(
      (a, b) => a.unitIndex - b.unitIndex || a.lessonIndex - b.lessonIndex || a.index - b.index,
    );
    const taskId = task.definition.id.split("/")[2];
    task.problemSteps = problems.map(({ problem, index, afterLessonId }) => {
      const stepLessonId = `problem-${task.unitId}-${taskId}-${problem.id}`;
      const title = `${problemStepLabel(problem.title, index)} ${problem.title}`;
      const anchor = stepsAfterTopic.get(afterLessonId) ?? afterLessonId;
      const insert = after.get(anchor) ?? [];
      insert.push({
        id: stepLessonId,
        title,
        type: "text",
        duration: "",
        status: "todo",
        markdown: problemStepMarkdown(task, problem, title),
      });
      after.set(anchor, insert);
      return { problemId: problem.id, stepLessonId };
    });
  }
  for (const section of sections) {
    section.lessons = section.lessons.flatMap((lesson) => [
      lesson,
      ...(after.get(lesson.id) ?? []),
    ]);
  }
}

type TaskRefLessons = Map<string, { lessonId: string; unitIndex: number; problemOrder?: number }>;

function resolveTaskRefs(
  tasks: TaskSeed[],
  stages: ContentStage[],
  refLessonsByStage: Map<string, TaskRefLessons>,
): void {
  const bySlug = new Map(stages.map((stage) => [stage.id, stage]));
  for (const task of tasks) {
    const { definition, stageId } = task;
    const groups = [
      { problemId: "", refs: definition.refs },
      ...(definition.problems ?? []).map(({ id, refs }) => ({ problemId: id, refs })),
    ].filter(({ refs }) => refs?.length);
    if (groups.length === 0) continue;

    const unitIndex = bySlug.get(stageId)?.sections?.findIndex((s) => s.id === task.unitId) ?? -1;
    const ancestors = new Set<string>();
    const visit = (slug: string) => {
      for (const prerequisite of bySlug.get(slug)?.prerequisites ?? []) {
        if (ancestors.has(prerequisite)) continue;
        ancestors.add(prerequisite);
        visit(prerequisite);
      }
    };
    visit(stageId);

    task.refs = groups.flatMap(({ problemId, refs }) =>
      (refs ?? []).map((ref, position) => {
        const [targetStageId, key] = ref.includes(":") ? ref.split(":") : [stageId, ref];
        const at = `${definition.id}${problemId ? ` の問題 ${problemId}` : ""} の refs`;
        const lessons = refLessonsByStage.get(targetStageId);
        if (!lessons) throw new Error(`${at} が存在しないステージを指しています: ${ref}`);
        if (targetStageId !== stageId && !ancestors.has(targetStageId))
          throw new Error(`${at} は前提をたどって到達できるステージを指してください: ${ref}`);
        const target = lessons.get(key);
        if (!target) throw new Error(`${at} が存在しないレッスンを指しています: ${ref}`);
        if (target.problemOrder !== undefined && targetStageId === stageId) {
          const current = task.problemSteps?.find((step) => step.problemId === problemId);
          const order = current && lessons.get(current.stepLessonId)?.problemOrder;
          if (order === undefined || order <= target.problemOrder)
            throw new Error(`${at} の復習先には現在より前の問題を指定してください: ${ref}`);
        }
        if (targetStageId === stageId && target.unitIndex > unitIndex)
          throw new Error(`${at} は同じ単元か前の単元のレッスンを指してください: ${ref}`);
        return { problemId, position, stageId: targetStageId, lessonId: target.lessonId };
      }),
    );
  }
}

function buildOneStage(
  slug: string,
  stageDir: string,
  modulesRoot: string,
  config: StageConfig & { tenantId: string },
): {
  stage: ContentStage;
  quizzes: QuizSeed[];
  tasks: TaskSeed[];
  units: UnitSeed[];
  refLessons: TaskRefLessons;
} {
  const sections: ContentSection[] = [];
  const quizzes: QuizSeed[] = [];
  const tasks: TaskSeed[] = [];
  const units: UnitSeed[] = [];
  const contentRoot = dirname(dirname(stageDir));
  const skillIds =
    config.format === 2 ? registryIds(contentRoot, "skills.json") : new Set<string>();
  const moduleTitles = config.modules ?? {};
  const refLessons: TaskRefLessons = new Map();
  const stepsAfterTopic = new Map<string, string>();

  for (const moduleDir of dirsIn(modulesRoot)) {
    const modulePath = join(modulesRoot, moduleDir);
    const unitIndex = sections.length;
    const lessons: ContentLesson[] = [];
    let referenceMap: ReturnType<typeof readUnitReferences>;
    let sourceRegistry: ReturnType<typeof readSourceRegistry> = new Map();
    try {
      referenceMap = readUnitReferences(modulePath);
      if (referenceMap) {
        sourceRegistry = readSourceRegistry(contentRoot);
        publicReferences(referenceMap, sourceRegistry);
      }
    } catch (error) {
      if (config.format === 2) throw error;
      // 旧単元の不足は専用ゲートで改訂範囲に応じて警告／エラーにする。
      referenceMap = undefined;
    }
    // 参照元の記録が無い単元 (未改訂の旧単元) は本文の画像を解析しない。
    const contentReferences = (contentId: string, source = ""): PublicSourceReference[] =>
      referenceMap
        ? publicReferences(referenceMap, sourceRegistry, referenceContentIds(source, contentId))
        : [];
    const renderContent = (source: string, contentId: string): string =>
      referencedMarkdown(source, contentReferences(contentId, source), referenceMap, contentId);
    let publicUnit = false;
    if (config.format === 2) {
      const loaded = readUnit(contentRoot, slug, moduleDir, modulePath, skillIds);
      units.push(loaded.unit);
      tasks.push(...loaded.tasks);
      publicUnit = loaded.unit.config.public === true;
      if (publicUnit) assertPublicUnitStage(slug, moduleDir, config);
    }

    for (const lessonDir of dirsIn(modulePath)) {
      if (config.format === 2 && lessonDir === "tasks") continue;
      const lessonPath = join(modulePath, lessonDir);
      const lessonLocation = `${slug}/${moduleDir}/${lessonDir}`;
      if (existsSync(join(lessonPath, "doc.md"))) {
        throw new Error(
          `まとめ (doc.md) は廃止しました (#278)。手順は steps.md に、OS 別の手順は課題文に書きます: ${lessonLocation}/doc.md`,
        );
      }
      const topicDirs = dirsIn(lessonPath);
      const topicIdsByDir = new Map<string, string>();

      for (const topicDir of topicDirs) {
        const slidesFile = join(lessonPath, topicDir, "slides.md");
        if (!existsSync(slidesFile)) continue;
        const source = readFileSync(slidesFile, "utf8");
        const fm = parseSlides(source);
        topicIdsByDir.set(topicDir, fm.id);
        refLessons.set(fm.id, { lessonId: fm.id, unitIndex });
        // 受講者に渡すのは講師ノートを外した本文だけ。区切りは `---` のまま残し、
        // 何枚に分けるかは描画側が splitSlides で決める。
        // `_class` は build_pptx.py と同じくスライドの見た目の型 (lead / summary) を
        // 決めるので、コメントのまま本文に戻す。描画側 (MarkdownSlides) が型を読んだ
        // あと本文から外す。react-markdown は生 HTML をエスケープして表示してしまうので、
        // 外さずに渡すと受講者にこのコメントが見えてしまう点に注意。
        const body = splitSlides(source)
          .map(
            (s) =>
              (s.cls ? `<!-- _class: ${s.cls} -->\n\n` : "") +
              rewriteImagePaths(slug, s.body, topicDir),
          )
          .join("\n\n---\n\n");
        // 出典欄は最後のスライドに付ける (枚数 = totalPages を変えない)。独自制作だけの
        // スライドは外部資料の一覧が空になるので、解説・課題と同じ独自制作の記録を出す。
        const slidesContentId = `${lessonDir}/${topicDir}/slides.md`;
        lessons.push({
          id: fm.id,
          ...(fm.progressRevision === undefined ? {} : { progressRevision: fm.progressRevision }),
          title: fm.title,
          type: "slides",
          hasNarration:
            existsSync(join(lessonPath, topicDir, "video.json")) ||
            existsSync(join(lessonPath, topicDir, "narration.json")),
          duration: "3分",
          status: "todo",
          ...(publicUnit ? { public: true } : {}),
          markdown:
            body +
            (referenceMap
              ? referenceNotesMarkdown(
                  source,
                  contentReferences(slidesContentId, source),
                  referenceMap,
                  slidesContentId,
                )
              : ""),
          totalPages: fm.slideCount,
        });
      }

      const topicIds = [...topicIdsByDir.values()];
      const topicKey = lessonKey(topicIds);
      const stepsFile = join(lessonPath, "steps.md");
      const stepsSource = existsSync(stepsFile)
        ? readFileSync(stepsFile, "utf8").replace(/\r\n/g, "\n")
        : undefined;
      const stepsHeading = stepsSource === undefined ? undefined : firstMarkdownH1(stepsSource);
      if (stepsSource !== undefined && !stepsHeading) {
        throw new Error(`${lessonLocation}/steps.md の先頭に「# 題」を書いてください`);
      }
      const practiceName = config.format === 2 ? "knowledge.md" : "practice.md";
      const practiceFile = join(lessonPath, practiceName);
      const practiceContentId = `${lessonDir}/${practiceName}`;
      const practiceSource = readFileSync(practiceFile, "utf8").replace(/\r\n/g, "\n");
      const metadata = config.format === 2 ? readKnowledgeMetadata(practiceSource) : {};
      // スライドを持たない format 2 では単元とレッスンのディレクトリを安定キーにする。
      const textOnly = config.format === 2 && !topicKey;
      const key = textOnly ? `${moduleDir}-${lessonDir}` : topicKey;
      const lessonTitle = textOnly
        ? (stepsHeading?.title ?? metadata.title ?? moduleTitles[moduleDir] ?? lessonDir)
        : key;
      if (stepsSource !== undefined && stepsHeading) {
        // 参照元は元のソースから解決し、本文の位置で題の行を外す。
        const rendered = renderContent(stepsSource, `${lessonDir}/steps.md`);
        const body = (
          rendered.slice(0, stepsHeading.start) + rendered.slice(stepsHeading.end)
        ).replace(/^(?:[ \t]*\r?\n)+/, "");
        const stepsId = `steps-${key}`;
        const lastTopic = topicIds.at(-1);
        if (lastTopic) stepsAfterTopic.set(lastTopic, stepsId);
        lessons.push({
          id: stepsId,
          title: stepsHeading.title,
          type: "text",
          duration: "10分",
          status: "todo",
          ...(publicUnit ? { public: true } : {}),
          markdown: rewriteImagePaths(slug, body),
        });
      }

      const questions =
        config.format === 2 ? parseKnowledge(practiceSource) : parseQuiz(practiceSource);
      const defaultMaterials =
        topicIds.length > 0 ? topicIds : stepsHeading ? [`steps-${key}`] : [];
      for (const q of questions) {
        if (config.format === 2) assertKnownSkills(q.skills ?? [], skillIds);
        q.reviewEligible = q.review ?? config.review ?? true;
        q.materialLessonIds =
          q.topics?.map((topic) => {
            const id = topicIdsByDir.get(topic);
            if (id === undefined)
              throw new Error(
                `${lessonLocation}/${practiceName}: 設問「${q.prompt}」の topic "${topic}" に対応する slides.md がありません`,
              );
            return id;
          }) ?? defaultMaterials;
      }
      if (questions.length > 0) {
        const quizLessonId = `quiz-${key}`;
        const quizReferences = contentReferences(practiceContentId, practiceSource).filter(
          (ref) => ref.attribution,
        );
        lessons.push({
          id: quizLessonId,
          title: metadata.title ?? `${lessonTitle} 確認クイズ`,
          type: "quiz",
          duration: quizDuration(questions.length, metadata.durationMinutes),
          status: "todo",
          ...(referenceMap ? { markdown: referencesMarkdown(quizReferences) } : {}),
        });
        quizzes.push({
          stageId: slug,
          lessonId: quizLessonId,
          passScore: 80,
          questions,
          sourceText: renderContent(practiceSource, practiceContentId),
          ...(config.format === 2 ? { source: "knowledge" as const } : {}),
        });
      }
    }

    if (config.format === 2) {
      // 動画のあとに出す問題では、課題文は VS Code で読む。
      for (const task of tasks.filter((t) => t.unitId === moduleDir)) {
        if (task.lessonId === null) continue;
        lessons.push({
          id: task.lessonId,
          title: `${task.definition.title}の問題`,
          type: "text",
          duration: `${task.definition.problems.length} 問`,
          status: "todo",
          markdown: "",
        });
      }
    }

    if (referenceMap) {
      const lastText = [...lessons].reverse().find((lesson) => lesson.type === "text");
      // テキストレッスンが無い単元は、最後のスライドの末尾に同じ一覧を足す。
      // `---` で新しいスライドは作らず、totalPages も変えない。
      const referenceTarget =
        lastText ?? [...lessons].reverse().find((lesson) => lesson.type === "slides");
      if (referenceTarget?.markdown !== undefined)
        referenceTarget.markdown += referencesMarkdown(
          publicReferences(referenceMap, sourceRegistry),
          "単元の参照元",
        );
    }
    sections.push({
      id: moduleDir,
      title: moduleTitles[moduleDir] ?? moduleDir,
      lessons,
    });
  }

  insertProblemSteps(sections, tasks, stepsAfterTopic);
  // 同じ動画の後にも複数の問題が並ぶ。復習先は挿入後のレッスン順で判定する。
  let problemOrder = 0;
  for (const [unitIndex, section] of sections.entries()) {
    for (const { id } of section.lessons) {
      if (id.startsWith("problem-"))
        refLessons.set(id, { lessonId: id, unitIndex, problemOrder: problemOrder++ });
    }
  }

  if (config.completion === "tasks" && tasks.length === 0) {
    throw new Error(`stages/${slug}/stage.json の completion: tasks には課題が必要です。`);
  }

  const lessonsCount = sections.reduce((n, s) => n + s.lessons.length, 0);
  const thumbnail = resolveThumbnail(stageDir, slug, config);
  const icon = resolveIcon(stageDir, slug);
  // 線を引く親。省略時は前提が 1 つならそれ (下流が「無い」を解釈しなくて済む)。
  // ただし appearances 持ちは補完しない — 扇ごとの親は appearancePrerequisites が持つので、
  // 全扇が同じ前提を指して和集合が 1 件になっても、このステージに parent は付かない。
  const placement = readPlacement(stageDir, slug, config);
  const prerequisiteSlugs = (config.prerequisites ?? []).map((p) => p.trim());
  const hasAppearances = (config.appearances?.length ?? 0) > 0;
  const parent =
    config.parent?.trim() ??
    (prerequisiteSlugs.length === 1 && !hasAppearances ? prerequisiteSlugs[0] : undefined);

  return {
    stage: {
      id: slug,
      ...(placement ? { placement } : {}),
      ...(config.completion ? { completion: config.completion } : {}),
      ...(config.format === 2 ? { format: 2 as const, environment: config.environment } : {}),
      ...(config.plannedHours === undefined ? {} : { duration: config.plannedHours }),
      title: config.title,
      category: config.category ?? "",
      color: config.color ?? "indigo",
      lessonsCount,
      progress: 0,
      description: config.description,
      ...(thumbnail ? { thumbnailPath: thumbnail.key } : {}),
      ...(icon ? { iconPath: icon.key } : {}),
      // 空配列は「前提なし」と同義なので落とす (seed の JSON 列を null に保つ)。
      ...(config.prerequisites && config.prerequisites.length > 0
        ? { prerequisites: config.prerequisites.map((p) => p.trim()) }
        : {}),
      ...(parent ? { parent } : {}),
      ...(config.canDo ? { canDo: config.canDo.trim() } : {}),
      ...(config.theme ? { theme: config.theme.trim() } : {}),
      ...(config.audience === "granted" ? { audience: "granted" as const } : {}),
      ...(config.appearances && config.appearances.length > 0
        ? { appearances: config.appearances.map((s) => s.trim()) }
        : {}),
      sections,
    },
    quizzes,
    tasks,
    units,
    refLessons,
  };
}

function readPlacement(
  stageDir: string,
  slug: string,
  config: StageConfig,
): ContentStage["placement"] {
  const directory = join(stageDir, "placement");
  const prefix = `stages/${slug}/placement`;
  const placement = config.placement;
  if (placement === undefined) {
    if (existsSync(directory)) throw new Error(`${prefix}: stage.json に placement が必要です`);
    return undefined;
  }
  if (
    !placement ||
    !Array.isArray(placement.problems) ||
    placement.problems.length < 1 ||
    placement.problems.length > 2 ||
    placement.problems.some((ref) => typeof ref !== "string" || !/^[^#\s]+#[^#\s]+$/.test(ref)) ||
    new Set(placement.problems).size !== placement.problems.length
  ) {
    throw new Error(`${prefix}: problems に重複のない課題 ID#問題 ID を 1〜2 件指定してください`);
  }
  const passRate = placement.passRate === undefined ? 0.8 : placement.passRate;
  if (!Number.isFinite(passRate) || passRate < 0 || passRate > 1)
    throw new Error(`${prefix}: passRate は 0〜1 で指定してください`);
  if (!config.prerequisites?.length)
    throw new Error(`${prefix}: 前提のあるステージにだけ設定できます`);
  if (
    SKILL_MAP_ISLANDS.some(
      ({ category, revealOneAtATime }) => category === config.category && revealOneAtATime,
    )
  )
    throw new Error(`${prefix}: ステージを順に公開するコースには設定できません`);
  const file = join(directory, "quiz.md");
  if (!existsSync(file)) throw new Error(`${prefix}/quiz.md がありません`);
  let questions: QuizQuestionSeed[];
  try {
    questions = parseKnowledge(readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(`${prefix}/quiz.md: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (questions.length < 5) throw new Error(`${prefix}/quiz.md: 設問は 5 問以上必要です`);
  return {
    problems: placement.problems.map((ref) => {
      const [task_id, problem_id] = ref.split("#");
      return { task_id, problem_id };
    }),
    passRate,
    questions,
  };
}

function assertPlacementProblems(stages: ContentStage[], tasks: TaskSeed[]): void {
  const bySlug = new Map(stages.map((stage) => [stage.id, stage]));
  const byTask = new Map(tasks.map((task) => [task.definition.id, task]));
  for (const stage of stages) {
    if (!stage.placement) continue;
    const ancestors = new Set<string>();
    const pending = [...(stage.prerequisites ?? [])];
    for (const slug of pending) {
      if (ancestors.has(slug)) continue;
      ancestors.add(slug);
      pending.push(...(bySlug.get(slug)?.prerequisites ?? []));
    }
    for (const { task_id, problem_id } of stage.placement.problems) {
      const prefix = `stages/${stage.id}/placement: ${task_id}#${problem_id}`;
      const task = byTask.get(task_id);
      if (!task?.definition.problems?.some(({ id }) => id === problem_id))
        throw new Error(`${prefix} が存在しません`);
      if (!ancestors.has(task.stageId))
        throw new Error(`${prefix} は前提ステージの問題を指定してください`);
      if (["ci-deploy", "git-record"].includes(task.bundle.manifest.runner))
        throw new Error(`${prefix} は飛び級テストに使えない runner です`);
    }
  }
}

/**
 * 前提ステージ (`prerequisites`) に書いた slug が実在するか。
 *
 * 前提はスキルツリーの **ハードロック** なので、綴り違いをそのまま D1 へ流すと
 * 「誰も開けないステージ」が黙って生まれる。循環は `assertPrerequisiteCycles`。
 */
function assertPrerequisiteTargets(stages: ContentStage[]): void {
  const bySlug = new Map(stages.map((c) => [c.id, c]));
  for (const stage of stages) {
    for (const prereq of stage.prerequisites ?? []) {
      if (!bySlug.has(prereq)) {
        throw new Error(
          `stages/${stage.id}/stage.json の prerequisites に存在しないステージがあります: ${prereq}`,
        );
      }
    }
  }
}

/** 深さ優先で後退辺 (= 循環) を探す。ステージ数は 2 桁なので素朴な再帰で足りる。 */
function assertPrerequisiteCycles(stages: ContentStage[]): void {
  const bySlug = new Map(stages.map((c) => [c.id, c]));
  const visiting = new Set<string>();
  const done = new Set<string>();
  const path: string[] = [];
  const walk = (slug: string): void => {
    if (done.has(slug)) return;
    if (visiting.has(slug)) {
      const cycle = [...path.slice(path.indexOf(slug)), slug];
      throw new Error(`stage.json の prerequisites が循環しています: ${cycle.join(" → ")}`);
    }
    visiting.add(slug);
    path.push(slug);
    for (const prereq of bySlug.get(slug)?.prerequisites ?? []) walk(prereq);
    path.pop();
    visiting.delete(slug);
    done.add(slug);
  };
  for (const stage of stages) walk(stage.id);
}

/** 線の親。明示の `parent`、無ければ `prerequisites` の先頭。 */
function lineParentSlug(stage: ContentStage): string | undefined {
  const explicit = stage.parent?.trim();
  if (explicit) return explicit;
  const first = stage.prerequisites?.find((p) => p.trim() !== "");
  return first?.trim();
}

/**
 * `audience: granted` のグラフ制約。
 *
 * catalog が granted を prerequisites / parent に持つと、他の受講者が永久ロックされ、
 * ロック理由から名前が漏れる。これは禁止のまま。
 *
 * granted の線の親をたどると catalog ステージか、表示条件の無い同じ島の根に着くことを検査する。
 * 循環で止まらないよう訪問済みで打ち切る (循環そのものは `assertPrerequisiteCycles`)。
 */
function assertGrantedAudienceGraph(stages: ContentStage[]): void {
  const bySlug = new Map(stages.map((c) => [c.id, c]));
  const grantedSlugs = new Set(stages.filter((c) => c.audience === "granted").map((c) => c.id));
  if (grantedSlugs.size === 0) return;

  for (const stage of stages) {
    if (stage.audience === "granted") continue;
    for (const prereq of stage.prerequisites ?? []) {
      if (grantedSlugs.has(prereq)) {
        throw new Error(
          `stages/${stage.id}/stage.json の prerequisites に granted ステージを書けません: ${prereq}`,
        );
      }
    }
    if (stage.parent != null && grantedSlugs.has(stage.parent)) {
      throw new Error(
        `stages/${stage.id}/stage.json の parent に granted ステージを書けません: ${stage.parent}`,
      );
    }
  }

  for (const stage of stages) {
    if (stage.audience !== "granted") continue;
    if (stage.parent && !stage.prerequisites?.length) {
      const parent = bySlug.get(stage.parent);
      if (parent?.category !== stage.category || parent?.audience !== "granted") {
        throw new Error(
          `stages/${stage.id}/stage.json の配置用の parent は同じ島の granted ステージを指定してください。`,
        );
      }
    }
    const visited = new Set<string>();
    let slug: string | undefined = stage.id;
    let reachedRoot = false;
    while (slug && !visited.has(slug)) {
      visited.add(slug);
      const node = bySlug.get(slug);
      if (!node) break;
      const parent = lineParentSlug(node);
      if (
        node.audience !== "granted" ||
        (parent === undefined &&
          node.category === stage.category &&
          isIslandWithoutRequirements(node.category))
      ) {
        reachedRoot = true;
        break;
      }
      slug = parent;
    }
    if (!reachedRoot) {
      const islandRoot = isIslandWithoutRequirements(stage.category)
        ? "同じ島の前提なしステージか "
        : "";
      throw new Error(
        `stages/${stage.id}/stage.json の granted ステージは、線の親をたどると ${islandRoot}catalog ステージに着く必要があります。`,
      );
    }
  }
}

/** 執筆中のコースだけを検査する場合も、前提ステージを含めた同じ検証を行う。 */
export function buildContentManifest(
  stagesRoot: string = defaultStagesRoot(),
  includeStage?: (slug: string) => boolean,
): {
  stages: ContentStage[];
  quizzes: QuizSeed[];
  tasks: TaskSeed[];
  units: UnitSeed[];
  codingRules: CodingRule[];
} {
  const stages: ContentStage[] = [];
  const quizzes: QuizSeed[] = [];
  const tasks: TaskSeed[] = [];
  const units: UnitSeed[] = [];
  const refLessonsByStage = new Map<string, TaskRefLessons>();

  for (const slug of dirsIn(stagesRoot)) {
    if (includeStage && !includeStage(slug)) continue;
    const stageDir = join(stagesRoot, slug);
    const modulesRoot = join(stageDir, "modules");
    if (!existsSync(modulesRoot) || !statSync(modulesRoot).isDirectory()) continue;
    const config = readStageConfig(stageDir, slug);
    const built = buildOneStage(slug, stageDir, modulesRoot, config);
    stages.push(built.stage);
    quizzes.push(...built.quizzes);
    tasks.push(...built.tasks);
    units.push(...built.units);
    refLessonsByStage.set(slug, built.refLessons);
  }

  assertPrerequisiteTargets(stages);
  // 閉じた granted 鎖は、循環より先に「有効な根に着かない」として落とす。
  assertGrantedAudienceGraph(stages);
  assertPrerequisiteCycles(stages);
  assertPlacementProblems(stages, tasks);
  resolveTaskRefs(tasks, stages, refLessonsByStage);

  const codingRules = readCodingRules(dirname(stagesRoot));

  return { stages, quizzes, tasks, units, codingRules };
}

/**
 * 全ステージのサムネイルを列挙する。R2 へ流す `upload-materials.ts` が使う。
 *
 * キーは buildContentManifest() が D1 に入れる `stages.thumbnail_path` と同じ
 * 計算なので、seed とアップロードが同じコミットから走る限り必ず一致する。
 */
export function collectStageThumbnails(stagesRoot: string = defaultStagesRoot()): StageThumbnail[] {
  const thumbnails: StageThumbnail[] = [];
  for (const slug of dirsIn(stagesRoot)) {
    const stageDir = join(stagesRoot, slug);
    if (!existsSync(join(stageDir, "modules"))) continue;
    const thumbnail = resolveThumbnail(stageDir, slug, readStageConfig(stageDir, slug));
    if (thumbnail) thumbnails.push(thumbnail);
  }
  return thumbnails;
}

/**
 * 全ステージのスキルツリーアイコンを列挙する。R2 へ流す `upload-materials.ts` が使う。
 *
 * キーは buildContentManifest() が D1 に入れる `stages.icon_path` と同じ計算なので、
 * seed とアップロードが同じコミットから走る限り必ず一致する。
 */
export function collectStageIcons(stagesRoot: string = defaultStagesRoot()): StageThumbnail[] {
  const icons: StageThumbnail[] = [];
  for (const slug of dirsIn(stagesRoot)) {
    const stageDir = join(stagesRoot, slug);
    if (!existsSync(join(stageDir, "modules"))) continue;
    const icon = resolveIcon(stageDir, slug);
    if (icon) icons.push(icon);
  }
  return icons;
}
