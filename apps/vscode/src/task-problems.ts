import type { StyleReviewFeedback, StyleReviewStatus } from "@stella/shared/tasks/problems";
/**
 * 問題つきの課題の一覧・状態・提出の本文。
 *
 * 画面 (コマンド・パネル) がこのファイルの結果を表示する。
 */

import type { TaskBundleResponse } from "@stella/shared/tasks/catalog";
import {
  problemStepLabel,
  type ProblemResultSource,
  type ProblemStepState,
  type TaskRefSummary,
} from "@stella/shared/tasks/problem-steps";
import { normalizeForHash } from "@stella/shared/tasks/hash";
import type { TaskManifest } from "@stella/shared/tasks/manifest";
import {
  isProblemSource,
  problemCheckPath,
  problemFiles,
  type TaskProblem,
} from "@stella/shared/tasks/problems";
import { canSubmit, type RunResult } from "@stella/shared/tasks/run-result";
import { RUNNERS } from "@stella/shared/tasks/runners";
import {
  isRunResult,
  problemFolderSubmissionIssue,
  PROBLEM_FOLDER_LIMITS,
  type TaskSubmissionInput,
} from "@stella/shared/tasks/submission";
import { apiRequest, apiSession } from "./api.js";
import {
  hashFiles,
  isFileInRoot,
  LIMITS,
  listFiles,
  readFileInRoot,
  sha256Hex,
} from "./runner/files.js";
import { loadTask } from "./runner/run-task.js";
import { taskBundleUrl } from "./task-bundle-url.js";
import {
  hasDeferredDistribution,
  protectedTaskFiles,
  releaseDeferredFiles,
} from "./task-distribution.js";
import { readDistribution, SUBMIT_AGAIN } from "./task-submission.js";

/** 未提出、手元の確認が合格、サーバーに提出済み。 */
export type ProblemWorkStatus =
  | "not-submitted"
  | "local-passed"
  | "submitted"
  | "pending-style"
  | "fix-style";

export const PROBLEM_STATUS_LABELS: Readonly<Record<ProblemWorkStatus, string>> = {
  "not-submitted": "未提出",
  "local-passed": "未提出",
  submitted: "提出済み",
  "pending-style": "AI が確認中",
  "fix-style": "書き方を直す",
};

export interface ProblemState {
  id: string;
  title: string;
  /** 課題フォルダーからの相対パス (`src/<id>.<ext>`)。 */
  source?: string;
  folder?: string;
  status: ProblemWorkStatus;
  /** サーバーがロックしているときの、提出を止める理由。 */
  lockReason?: string;
  /** 課題フォルダーに通常のファイルとしてある。書き出していないソースにはリンクを出さない。 */
  onDisk?: true;
  failed?: true;
}

export interface ServerProblem {
  id: string;
  title: string;
  status: "passed" | "not-submitted";
  styleStatus?: StyleReviewStatus;
  styleFeedback?: StyleReviewFeedback | null;
  firstPassedAt: string | null;
  source?: ProblemResultSource | null;
  state?: ProblemStepState;
  afterTitle?: string;
  stepLessonId?: string;
  afterLessonId?: string;
  refs?: TaskRefSummary[];
}

export interface ProblemResults {
  gated?: true;
  /** 飛び級テストの受験者 (受講登録なし) に返る。解くのはこの問題だけ。 */
  placement?: { problemIds: string[] };
  refs?: TaskRefSummary[];
  problems: ServerProblem[];
  passedProblems: number;
  totalProblems: number;
  taskPassed: boolean;
}

export interface ProblemSubmitResponse {
  styleStatus?: "pending";
  problemId: string;
  passedProblems: number;
  totalProblems: number;
  taskPassed: boolean;
}

/** ステータスバーとパネルに出す件数。 */
export function problemCountLabel(passed: number, total: number): string {
  return `${passed}/${total} 問`;
}

/** 手元の合格は次の操作の案内に使い、提出するまでは「未提出」と表示する。 */
export function problemWorkStatus(
  serverPassed: boolean,
  localOutcome: RunResult["outcome"] | undefined,
): ProblemWorkStatus {
  if (serverPassed) return "submitted";
  if (localOutcome === "passed") return "local-passed";
  return "not-submitted";
}

export function problemSource(manifest: TaskManifest, id: string): string | null {
  const problem = manifest.problems?.find((item) => item.id === id);
  return problem?.check
    ? null
    : (problemFiles(manifest.runner, id, problem?.folder)?.source ?? null);
}

/**
 * パスが問題のソース (`src/<id>.<ext>`) に完全一致するときだけ、その問題を返す。
 * テスト・別の拡張子・途中のフォルダーは返さない。
 */
export function problemForPath(manifest: TaskManifest, rel: string): TaskProblem | undefined {
  const problems = manifest.problems;
  if (!problems?.length) return undefined;
  const normalized = rel.replaceAll("\\", "/");
  return problems.find((problem) => {
    const files = problemFiles(manifest.runner, problem.id, problem.folder);
    return files && isProblemSource(files, normalized);
  });
}

export function problemForTestPath(manifest: TaskManifest, rel: string): TaskProblem | undefined {
  const normalized = rel.replaceAll("\\", "/");
  return manifest.problems?.find(
    (problem) =>
      (problemCheckPath(problem) ?? problemFiles(manifest.runner, problem.id)?.test) === normalized,
  );
}

/** 提出済みでない最初の問題。全部提出済みなら undefined。 */
export function nextUnsubmittedProblem(states: readonly ProblemState[]): ProblemState | undefined {
  return states.find((state) => state.status !== "submitted" && state.status !== "pending-style");
}

/** 暗黙の選択の候補。飛び級テストの対象外の問題は選ばない。 */
function selectableStates(states: readonly ProblemState[]): ProblemState[] {
  return states.filter((state) => state.lockReason !== PLACEMENT_LOCK_REASON);
}

export function problemToWorkOn(states: readonly ProblemState[]): ProblemState | undefined {
  return nextUnsubmittedProblem(states.filter((state) => !state.lockReason));
}

export function problemTaskProgress(manifest: TaskManifest, problems: TaskProblems) {
  const next = problemToWorkOn(problems.states);
  const folders = problems.states.flatMap(({ folder, id, title, lockReason }) =>
    folder
      ? [
          {
            id,
            source: folder,
            label: problemStepLabel(
              title,
              manifest.problems?.findIndex((problem) => problem.id === id) ?? 0,
            ),
            locked: lockReason !== undefined,
          },
        ]
      : [],
  );
  return {
    problemProgress: problems.progress,
    problemSteps: manifest.problemSteps,
    problemTaskCode: manifest.id.split("/").at(-1),
    hasStyle: manifest.problems.some(({ style }) => style !== undefined),
    styleProblems: problems.states.flatMap(({ id, title, status, source, folder }) =>
      status === "pending-style" || status === "fix-style"
        ? [
            {
              id,
              source,
              folder,
              status,
              label: problemStepLabel(
                title,
                manifest.problems.findIndex((p) => p.id === id),
              ),
            },
          ]
        : [],
    ),
    ...(folders.length ? { folderProblems: folders } : {}),
    currentProblem: next && {
      id: next.id,
      label: problemStepLabel(
        next.title,
        manifest.problems?.findIndex(({ id }) => id === next.id) ?? 0,
      ),
    },
  };
}

/** 開くファイル。次の未提出。全問が配布・提出済みなら 1 問目。 */
export function problemFileToOpen(
  states: readonly ProblemState[],
  requested?: string,
  totalProblems = states.length,
): string | undefined {
  const selected =
    states.find(({ id }) => id === requested) ??
    nextUnsubmittedProblem(selectableStates(states)) ??
    (requested === undefined && states.length === totalProblems
      ? selectableStates(states)[0]
      : undefined);
  return selected && (!selected.folder || selected.onDisk) ? selected.source : undefined;
}

/**
 * 確認・提出する問題。開いているファイルが問題のソースかテストならそれ。
 * そうでなければ次の未提出。全部提出済みなら 1 問目。
 */
export function chooseProblem(
  states: readonly ProblemState[],
  openPath: string | undefined,
  manifest: TaskManifest,
): ProblemState | undefined {
  if (openPath) {
    const fromFile = problemForPath(manifest, openPath) ?? problemForTestPath(manifest, openPath);
    const found = fromFile ? states.find((state) => state.id === fromFile.id) : undefined;
    if (found) return found;
  }
  const candidates = selectableStates(states);
  return problemToWorkOn(states) ?? nextUnsubmittedProblem(candidates) ?? candidates[0];
}

export function readServerProblemResults(value: unknown): ProblemResults | undefined {
  if (!value || typeof value !== "object") return undefined;
  const row = value as Partial<ProblemResults>;
  if (!Array.isArray(row.problems)) return undefined;
  if (
    row.placement !== undefined &&
    (typeof row.placement !== "object" ||
      row.placement === null ||
      !Array.isArray(row.placement.problemIds) ||
      !row.placement.problemIds.every((id) => typeof id === "string"))
  )
    return undefined;
  if (typeof row.passedProblems !== "number" || typeof row.totalProblems !== "number")
    return undefined;
  if (typeof row.taskPassed !== "boolean") return undefined;
  if (!row.problems.every((problem) => problem && typeof problem.id === "string")) return undefined;
  if (
    row.gated &&
    !row.problems.every(
      ({ state }) =>
        state === "open" ||
        state === "submitted" ||
        state === "locked-video" ||
        state === "locked-previous",
    )
  )
    return undefined;
  return row as ProblemResults;
}

export async function fetchProblemResults(
  taskId: string,
  signal?: AbortSignal,
): Promise<ProblemResults> {
  const session = apiSession();
  const data = await apiRequest<unknown>(
    `/api/tasks/problem-results?taskId=${encodeURIComponent(taskId)}`,
    ...(signal ? [{ signal, ...(session === undefined ? {} : { session }) }] : []),
  );
  const parsed = readServerProblemResults(data);
  if (!parsed || session !== apiSession()) throw new Error("問題の状態を読み出せません");
  return parsed;
}

export async function readProblemRun(
  root: string,
  taskId: string,
  problemId: string,
): Promise<RunResult | undefined> {
  try {
    const raw: unknown = JSON.parse(
      new TextDecoder().decode(
        await readFileInRoot(root, `.stella/problem-runs/${problemId}.json`, 1024 * 1024),
      ),
    );
    if (
      !isRunResult(raw) ||
      raw.taskId !== taskId ||
      raw.problemId !== problemId ||
      typeof raw.outcome !== "string" ||
      !Object.hasOwn(RUNNERS, raw.runner) ||
      Object.values(raw.toolVersions).some((value) => typeof value !== "string")
    )
      return undefined;
    // 提出用の検証に加え、結果パネルが使う任意の表示項目も確かめる。
    if (
      raw.steps.some(
        (step) =>
          typeof step.status !== "string" ||
          step.tests?.some(
            ({ status, file, message }) =>
              typeof status !== "string" ||
              (file !== undefined && typeof file !== "string") ||
              (message !== undefined && typeof message !== "string"),
          ) ||
          (step.logTail !== undefined && typeof step.logTail !== "string") ||
          (step.files !== undefined &&
            (!Array.isArray(step.files) || step.files.some((file) => typeof file !== "string"))) ||
          (step.lint !== undefined &&
            (!Array.isArray(step.lint) ||
              step.lint.some(
                (finding) =>
                  !finding ||
                  typeof finding.file !== "string" ||
                  typeof finding.line !== "number" ||
                  typeof finding.column !== "number" ||
                  (finding.ruleId !== null && typeof finding.ruleId !== "string") ||
                  typeof finding.message !== "string" ||
                  (finding.severity !== "error" && finding.severity !== "warning"),
              ))),
      )
    )
      return undefined;
    return raw;
  } catch {
    return undefined;
  }
}

export async function loadProblemStates(
  root: string,
  manifest: TaskManifest,
  server: ProblemResults | undefined,
): Promise<ProblemState[]> {
  const gated = manifest.problemSteps && server?.gated;
  const placementIds = server?.placement ? new Set(server.placement.problemIds) : undefined;
  const remote = new Map((server?.problems ?? []).map((problem) => [problem.id, problem]));
  const passed = new Set(
    (server?.problems ?? [])
      .filter((problem) => (gated ? problem.state === "submitted" : problem.status === "passed"))
      .map((problem) => problem.id),
  );
  const states: ProblemState[] = [];
  for (const problem of manifest.problems ?? []) {
    const paths = problemFiles(manifest.runner, problem.id, problem.folder);
    if (!paths && !problem.check) continue;
    const local = await readProblemRun(root, manifest.id, problem.id);
    const lockReason =
      placementIds && !placementIds.has(problem.id)
        ? PLACEMENT_LOCK_REASON
        : gated
          ? problemLockedReason(remote.get(problem.id))
          : undefined;
    const folderFiles = paths?.folder
      ? await listFiles(root, LIMITS.walkedFiles, paths).catch(() => [])
      : [];
    const source = folderFiles[0] ?? paths?.source;
    const onDisk = source && (await isFileInRoot(root, source));
    const styleStatus = remote.get(problem.id)?.styleStatus;
    states.push({
      id: problem.id,
      title: problem.title,
      ...(source ? { source } : {}),
      ...(paths?.folder ? { folder: paths.source } : {}),
      status:
        styleStatus === "pending"
          ? "pending-style"
          : styleStatus === "fix"
            ? "fix-style"
            : problemWorkStatus(passed.has(problem.id), local?.outcome),
      ...(lockReason ? { lockReason } : {}),
      ...(onDisk ? { onDisk } : {}),
      ...(local?.outcome === "failed" || local?.outcome === "error" ? { failed: true } : {}),
    });
  }
  return states;
}

export const PLACEMENT_LOCK_REASON = "飛び級テストの対象ではありません";

function problemLockedReason(problem: ServerProblem | undefined): string | undefined {
  if (problem?.state === "locked-video")
    return problem.afterTitle
      ? `「${problem.afterTitle}」を終えると解けます`
      : "次の問題は指定された動画を見ると出ます";
  if (problem?.state === "locked-previous")
    return problem.afterTitle
      ? `「${problem.afterTitle}」を提出すると解けます`
      : "前の問題を提出すると、この問題を提出できます";
  return undefined;
}

export interface TaskProblems {
  server?: ProblemResults;
  states: ProblemState[];
  blocked: Map<string, string>;
  progress: { passed: number; total: number };
  /** 古い deferred の書き出しが、未保存などでまだ終わっていない。 */
  releasePending?: boolean;
  releaseError?: string;
}

type DistributionGuards = NonNullable<Parameters<typeof releaseDeferredFiles>[3]>;

/** 表示と操作で同じ状態を使う。古い配布記録の控えがあれば、ここで書き出す。 */
const refreshing = new Map<string, Promise<TaskProblems>>();

export function loadTaskProblems(
  root: string,
  manifest: TaskManifest,
  {
    refresh = true,
    afterSubmission = false,
    trainingRoot,
    ...guards
  }: {
    refresh?: boolean;
    afterSubmission?: boolean;
    /** 学習フォルダー。控えたファイルを書くとき、ここから課題フォルダーまでを確かめる。 */
    trainingRoot?: string;
  } & DistributionGuards = {},
): Promise<TaskProblems> {
  if (!refresh || !manifest.problemSteps)
    return readTaskProblems(root, manifest, refresh, trainingRoot);
  const key = JSON.stringify([
    root,
    manifest.id,
    apiSession(),
    (manifest.problems ?? []).map((problem) => problem.id),
  ]);
  const rest = { ...guards, ...(trainingRoot ? { trainingRoot } : {}) };
  const inFlight = refreshing.get(key);
  if (inFlight)
    return afterSubmission ? inFlight.then(() => loadTaskProblems(root, manifest, rest)) : inFlight;
  const pending = readTaskProblems(root, manifest, true, trainingRoot, guards).finally(() =>
    refreshing.delete(key),
  );
  refreshing.set(key, pending);
  return pending;
}

async function readTaskProblems(
  root: string,
  manifest: TaskManifest,
  refresh: boolean,
  trainingRoot?: string,
  guards?: DistributionGuards,
): Promise<TaskProblems> {
  const session = apiSession();
  const server = refresh
    ? await fetchProblemResults(
        manifest.id,
        manifest.problemSteps ? AbortSignal.timeout(4_000) : undefined,
      ).catch(() => undefined)
    : undefined;
  let releasePending = false;
  let releaseError: string | undefined;
  if (manifest.problemSteps && refresh) {
    if (session !== apiSession()) {
      // 結果を待っているあいだに接続が変わっても、控えたファイルは書かない。
      // deferred が残っていれば確認・提出・相談を止め、無い課題の手元の確認はそのままにする。
      if (await hasDeferredDistribution(root)) releasePending = true;
    } else {
      try {
        await releaseDeferredFiles(
          trainingRoot,
          root,
          async (receipt) => {
            const signal = AbortSignal.timeout(4_000);
            const options = { signal, ...(session === undefined ? {} : { session }) };
            const { bundle } = await apiRequest<TaskBundleResponse>(
              taskBundleUrl(manifest.id),
              options,
            );
            if (session !== apiSession()) throw new Error("LMS への接続が変わりました");
            if (bundle.manifest.id !== manifest.id || bundle.contentHash !== receipt.contentHash)
              throw new Error(
                "教材が更新されています。Web の課題文から「VS Code で開く」を押してください",
              );
            return bundle;
          },
          guards,
        );
      } catch (error) {
        if (await hasDeferredDistribution(root)) {
          releasePending = true;
          releaseError = error instanceof Error ? error.message : String(error);
        } else {
          throw error;
        }
      }
    }
  }
  const states = await loadProblemStates(root, manifest, server);
  const blocked = new Map<string, string>();
  for (const state of states) {
    if (state.lockReason) blocked.set(state.id, state.lockReason);
  }
  return {
    ...(server ? { server } : {}),
    states,
    blocked,
    ...(releasePending ? { releasePending } : {}),
    ...(releaseError ? { releaseError } : {}),
    progress: server?.placement
      ? {
          passed: states.filter(
            ({ status, lockReason }) => status === "submitted" && lockReason === undefined,
          ).length,
          total: states.filter(({ lockReason }) => lockReason !== PLACEMENT_LOCK_REASON).length,
        }
      : {
          passed: states.filter(({ status }) => status === "submitted").length,
          total: manifest.problemSteps ? (manifest.problems?.length ?? 0) : states.length,
        },
  };
}

const RECHECK = `確認後にファイルが変わっています。${SUBMIT_AGAIN}`;

/**
 * 1 問の提出本文。問題 ID、その問題のファイル、`.stella/problem-runs/<id>.json` の結果。
 * 結果に残ったハッシュと今のファイルが違えば提出しない。
 */
export async function prepareProblemSubmission(
  root: string,
  problemId: string,
): Promise<TaskSubmissionInput> {
  return prepareProblemInput(root, problemId, "submit", "");
}

/** 相談は、確認後に書き直したファイルと、その問題の実行結果を送る。 */
export async function prepareProblemConsultation(
  root: string,
  problemId: string,
  explanation: string,
): Promise<TaskSubmissionInput> {
  return prepareProblemInput(root, problemId, "consult", explanation);
}

async function prepareProblemInput(
  root: string,
  problemId: string,
  mode: "submit" | "consult",
  explanation: string,
): Promise<TaskSubmissionInput> {
  const loaded = await loadTask(root);
  if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
  const { manifest } = loaded;
  const problem = manifest.problems?.find(({ id }) => id === problemId);
  const paths = problem && problemFiles(manifest.runner, problemId, problem.folder);
  if (!paths && !problem?.check) {
    throw new Error("この課題の問題ではありません");
  }
  const result = await readProblemRun(root, manifest.id, problemId);
  if (!result) throw new Error("この問題の実行結果がありません。先に確認してください");
  if (mode === "submit" && !canSubmit(result, Boolean(paths?.folder || problem?.check)))
    throw new Error("手元の確認がすべて通ってから提出してください");
  if (mode === "consult" && canSubmit(result, Boolean(paths?.folder || problem?.check)))
    throw new Error("手元の確認が通っています。「提出」を使ってください");
  const sources = paths?.folder
    ? await listFiles(root, PROBLEM_FOLDER_LIMITS.files, paths)
    : paths
      ? [paths.source]
      : [];
  const files: TaskSubmissionInput["files"] = [];
  const hashes: RunResult["files"] = [];
  let total = 0;
  for (const path of sources) {
    const bytes = await readFileInRoot(
      root,
      path,
      paths?.folder ? PROBLEM_FOLDER_LIMITS.fileBytes : LIMITS.fileBytes,
    );
    total += bytes.byteLength;
    if (paths?.folder && total > PROBLEM_FOLDER_LIMITS.totalBytes)
      throw new Error("1 問の提出ファイルの合計は 256KiB までです");
    files.push({ path, content: bytes.toString("base64") });
    hashes.push({ path, sha256: sha256Hex(normalizeForHash(bytes)), bytes: bytes.byteLength });
  }
  if (paths?.folder) {
    const issue = problemFolderSubmissionIssue(paths, manifest, hashes);
    if (issue) throw new Error(issue);
  }
  if (mode === "submit") {
    const recorded = result.files;
    if (
      recorded.length !== hashes.length ||
      hashes.some((hash, index) => {
        const entry = recorded[index];
        return (
          entry?.path !== hash.path || entry.sha256 !== hash.sha256 || entry.bytes !== hash.bytes
        );
      })
    )
      throw new Error(RECHECK);
    const recordedImports = result.importedFiles;
    if (recordedImports) {
      const imported = await hashFiles(
        root,
        recordedImports.map((file) => file.path),
        LIMITS.fileBytes,
      ).catch(() => {
        throw new Error(RECHECK);
      });
      const sameImports = imported.every(
        (file, index) =>
          file.sha256 === recordedImports[index]?.sha256 &&
          file.bytes === recordedImports[index]?.bytes,
      );
      if (!sameImports) throw new Error(RECHECK);
    }
  }
  const listed = await listFiles(root);
  const protection = protectedTaskFiles(manifest, listed);
  const protectedHashes = await hashFiles(root, protection.files, LIMITS.protectedFileBytes);
  const protectedSame =
    loaded.manifestSha256 === result.manifestSha256 &&
    protectedHashes.length === result.protected.length &&
    protectedHashes.every((file) =>
      result.protected.some((item) => item.path === file.path && item.sha256 === file.sha256),
    );
  if (mode === "submit" && !protectedSame) throw new Error(RECHECK);
  const receipt = await readDistribution(root);
  if (!receipt)
    throw new Error("配布した課題の記録がありません。LMS から配布した課題を開いてください");
  if (
    receipt.taskId !== manifest.id ||
    (result.taskContentHash && result.taskContentHash !== receipt.contentHash)
  )
    throw new Error(
      mode === "consult"
        ? "確認した課題のバージョンが変わっています。もう一度確認してください"
        : "確認した課題のバージョンが変わっています。もう一度「確認して提出」を押してください",
    );
  return {
    taskId: manifest.id,
    contentHash: result.taskContentHash ?? receipt.contentHash,
    mode,
    problemId,
    files,
    localResult: result,
    protected: protectedHashes,
    explanation,
  };
}

export async function sendProblemSubmission(
  root: string,
  problemId: string,
  session?: number,
): Promise<ProblemSubmitResponse> {
  const body = await prepareProblemSubmission(root, problemId);
  return apiRequest<ProblemSubmitResponse>("/api/submissions", {
    method: "POST",
    body,
    ...(session === undefined ? {} : { session }),
  });
}

export async function sendProblemConsultation(
  root: string,
  problemId: string,
  explanation: string,
  session?: number,
): Promise<{ id: string; attempt: number }> {
  const body = await prepareProblemConsultation(root, problemId, explanation);
  const response = await apiRequest<{ row: { id: string; attempt: number } }>("/api/submissions", {
    method: "POST",
    body,
    ...(session === undefined ? {} : { session }),
  });
  return response.row;
}
