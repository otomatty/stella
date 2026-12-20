import type { StyleReviewStatus } from "./problems.js";
import {
  FIGURE_FOLDER,
  isProblemFigurePath,
  type ProblemFigure,
  problemFigurePath,
} from "./problem-figures.js";
import type {
  ProblemResultSource,
  ProblemStepState,
  TaskProblemStepSummary,
  TaskRefSummary,
} from "./problem-steps.js";
import {
  isSafeRelativePattern,
  parseTaskManifest,
  type TaskKind,
  type TaskManifest,
} from "./manifest.js";

export const TASK_STATUSES = [
  "not-started",
  "local-passed",
  "submitted",
  "ai-passed",
  "instructor-pending",
  "resubmit",
  "passed",
] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];
export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  "not-started": "未着手",
  "local-passed": "未提出",
  // 提出を受けたら AI が一次レビューする。人に回すと「講師の確認待ち」になる (07 §6.3)。
  submitted: "AI が確認中",
  "ai-passed": "AI で合格",
  "instructor-pending": "管理者の確認待ち",
  resubmit: "再提出",
  passed: "合格",
};
export interface TaskProblemItem {
  id: string;
  title: string;
  label: string;
  source?: string;
  statement?: string;
  figures?: ProblemFigure[];
  resultSource?: ProblemResultSource;
  firstPassedAt?: string | null;
  styleStatus?: StyleReviewStatus;
  hasStyle?: true;
  state: ProblemStepState;
  afterLessonId?: string;
  afterTitle?: string;
  stepLessonId?: string;
  refs: TaskRefSummary[];
}

export interface TaskSummary {
  id: string;
  sectionId: string;
  title: string;
  kind: TaskKind;
  pattern: string;
  skills: { uses: string[]; assesses: string[] };
  estimatedMinutes: number;
  status: TaskStatus;
  /** 課題文のレッスン (`lessons.id`)。そのレッスンにも「VS Code で開く」を出す。 */
  lessonId: string | null;
  refs?: TaskRefSummary[];
  /** 問題つきの課題だけ。今の版の問題数。 */
  problems_total?: number;
  /** 動画と提出で順に出す問題。レッスン一覧の順で返す。 */
  problems?: TaskProblemStepSummary[];
  /** 問題つきの課題の全問。教材の problems に記載された順で返す。 */
  problem_items?: TaskProblemItem[];
  /** 問題つきの課題だけ。提出済みの問題数。 */
  problems_passed?: number;
}
/** 公開用の明示的なファイル一覧。private とレビュー用の素材はここに載せない。 */
export interface TaskBundle {
  manifest: TaskManifest;
  contentHash: string;
  files: Record<string, string>;
}

/** `GET /api/tasks/bundle` の応答。 */
/** 保存済みの課題全体の提出には problems の無い定義も残っている。 */
export type TaskSnapshot = Omit<TaskBundle, "manifest"> & {
  manifest: Omit<TaskManifest, "problems"> & Partial<Pick<TaskManifest, "problems">>;
};

export interface TaskBundleResponse {
  bundle: TaskBundle;
}

/**
 * 配布一式 (通常の配布・固定した開始点) の大きさの上限。どちらも D1 の 1 行 (約 2MB) に
 * base64 の JSON で入り、Worker が 1 回の要求で丸ごと読む。base64 で 4/3 倍になっても
 * 1 行に収まり、拡張が配布ファイルのハッシュを取る上限 (10MB) より十分小さい大きさにする。
 */
export const TASK_BUNDLE_LIMITS = {
  fileBytes: 1024 * 1024,
  totalBytes: 1_200_000,
} as const;

function decodedBytes(base64: string): number {
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  return Math.floor((base64.length * 3) / 4) - padding;
}

/** 配布一式が上限を超えていれば理由を返す (教材の検査と API の両方で使う)。 */
export function bundleSizeProblem(files: Record<string, string>): string | undefined {
  let total = 0;
  for (const [path, encoded] of Object.entries(files)) {
    const bytes = decodedBytes(encoded);
    if (bytes > TASK_BUNDLE_LIMITS.fileBytes)
      return `${path} が大きすぎます (1 ファイル ${TASK_BUNDLE_LIMITS.fileBytes} バイトまで)`;
    total += bytes;
  }
  if (total > TASK_BUNDLE_LIMITS.totalBytes)
    return `配布ファイルの合計が大きすぎます (${total} バイト。${TASK_BUNDLE_LIMITS.totalBytes} バイトまで)`;
  return undefined;
}

/**
 * API・配布・教材検査で同じ公開境界を使い、余分な top-level 情報を除く。
 * bundle は教材側で starter・tests から組み立て、private は別に保存する。
 * この検証はその構造の境界を確認するもの。本文の機密性は執筆レビューで確認する。
 */
export function parsePublicTaskBundle(raw: unknown): TaskBundle {
  if (
    typeof raw !== "object" ||
    raw === null ||
    !("manifest" in raw) ||
    !("files" in raw) ||
    !("contentHash" in raw)
  )
    throw new Error("課題の配布データが不正です");
  const manifest = parseTaskManifest(raw.manifest);
  if (
    !manifest.ok ||
    typeof raw.contentHash !== "string" ||
    !/^[a-f0-9]{64}$/.test(raw.contentHash)
  )
    throw new Error("課題の配布データが不正です");
  const files = readPublicTaskFiles(raw.files);
  const expected = new Set(
    manifest.manifest.problems.flatMap(
      ({ figures }) => figures?.map(({ sha256 }) => problemFigurePath(sha256)) ?? [],
    ),
  );
  for (const path of Object.keys(files)) {
    if (isProblemFigurePath(path) && !expected.delete(path))
      throw new Error(`問題文にない図です: ${path}`);
  }
  if (expected.size) throw new Error("問題文の図が配布に含まれていません");
  return { manifest: manifest.manifest, contentHash: raw.contentHash, files };
}

/** 過去の配布記録の照合でも、公開ファイルの境界は同じ。 */
export function readPublicTaskFiles(raw: unknown): Record<string, string> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    throw new Error("課題の配布データが不正です");
  const files = raw as Record<string, unknown>;
  for (const [path, value] of Object.entries(files)) {
    if (
      !isSafeRelativePattern(path) ||
      (path.split("/")[0].toLowerCase() === FIGURE_FOLDER && !isProblemFigurePath(path)) ||
      /[*?{}[\]]/.test(path) ||
      path.split("/").some((s) => ["private", "solution", "variants"].includes(s)) ||
      ["hints.md", "explanation.md", "review.md"].includes(path) ||
      typeof value !== "string"
    )
      throw new Error(`配布できないファイルです: ${path}`);
  }
  return files as Record<string, string>;
}
