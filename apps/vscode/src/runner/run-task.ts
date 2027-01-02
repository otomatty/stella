import { lintStyle, matchStyle } from "./style.js";
/**
 * 課題フォルダーを見つけ、runner の手順を順に実行して結果をまとめる。
 *
 * VS Code の API に依存しない (テストで直接呼べるようにする)。Workspace Trust の
 * 確認や画面表示は拡張側 (task-commands.ts) が受け持つ。
 */

import { stat } from "node:fs/promises";
import path from "node:path";
import {
  parseTaskManifest,
  readProblemChecks,
  TASK_MANIFEST_MAX_BYTES,
  TASK_MANIFEST_PATH,
  type TaskManifest,
} from "@stella/shared/tasks/manifest";
import {
  decideOutcome,
  type HashedFile,
  type RunResult,
  type RunStepId,
  type RunStepResult,
} from "@stella/shared/tasks/run-result";
import { normalizeForHash } from "@stella/shared/tasks/hash";
import {
  isCheckProblemRunner,
  isProblemSource,
  problemCheckPath,
  type ProblemPaths,
  problemFiles,
  relativeImportSpecifiers,
  resolveRelativeImport,
} from "@stella/shared/tasks/problems";
import { RUNNERS } from "@stella/shared/tasks/runners";
import {
  problemFolderSubmissionIssue,
  PROBLEM_FOLDER_LIMITS,
} from "@stella/shared/tasks/submission";
import {
  checkSubmitSizes,
  FileTooLargeError,
  hashFiles,
  LIMITS,
  listFiles,
  matchPatterns,
  readFileInRoot,
  sha256Hex,
  TooManyFilesError,
  UnsafePathError,
  writeProblemRun,
  writeStateFile,
} from "./files.js";
import { protectedTaskFiles } from "../task-distribution.js";
import type { SqlPreview } from "./parsers.js";
import { buildPlan } from "./plans.js";
import { childEnv, runProcess } from "./process.js";
import { prepareSharedBun, type SharedToolsPaths } from "./shared-tools.js";
import {
  bunFormatStep,
  bunPreparationStep,
  checkFormat,
  type CiRunInput,
  formatSourceText,
  lintTargets,
  type StepContext,
  type StepDefinition,
  TIMEOUTS,
} from "./steps.js";
import { findExecutable, type NpmInvocation, resolveNpm } from "./toolchain.js";

export type LoadedTask =
  | { ok: true; root: string; manifest: TaskManifest; manifestSha256: string }
  | { ok: false; root: string; errors: string[] };

async function isFile(file: string): Promise<boolean> {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

async function isDirectory(file: string): Promise<boolean> {
  try {
    return (await stat(file)).isDirectory();
  } catch {
    return false;
  }
}

/**
 * start (ファイルかフォルダー) から親へたどり、`.stella/task.json` のあるフォルダーを返す。
 * boundaries (ワークスペースのフォルダー) に着いたら、そこで止める。
 */
export async function findTaskRoot(
  start: string,
  boundaries: readonly string[] = [],
): Promise<string | null> {
  let dir = (await isDirectory(start)) ? start : path.dirname(start);
  const stops = new Set(boundaries.map((b) => path.resolve(b)));
  for (;;) {
    if (await isFile(path.join(dir, ...TASK_MANIFEST_PATH.split("/")))) return dir;
    const parent = path.dirname(dir);
    if (stops.has(path.resolve(dir)) || parent === dir) return null;
    dir = parent;
  }
}

export async function loadTask(root: string): Promise<LoadedTask> {
  // BOM 付き (Windows のメモ帳など) でも読めるよう、ハッシュと同じ正規化を通してから読む。
  // 信頼の確認より前に読むので、大きさに上限を掛ける (巨大な定義で拡張を止めさせない)。
  let normalized: Uint8Array;
  try {
    normalized = normalizeForHash(
      await readFileInRoot(root, TASK_MANIFEST_PATH, TASK_MANIFEST_MAX_BYTES),
    );
  } catch (error) {
    const message =
      error instanceof FileTooLargeError
        ? error.message
        : `${TASK_MANIFEST_PATH} を読めませんでした`;
    return { ok: false, root, errors: [message] };
  }
  let raw: unknown;
  try {
    raw = JSON.parse(new TextDecoder().decode(normalized));
  } catch {
    return { ok: false, root, errors: [`${TASK_MANIFEST_PATH} が JSON として読めません`] };
  }
  const parsed = parseTaskManifest(raw);
  if (!parsed.ok) return { ok: false, root, errors: parsed.errors };
  return {
    ok: true,
    root,
    manifest: parsed.manifest,
    manifestSha256: sha256Hex(normalized),
  };
}

export type RunProgress =
  | { type: "plan"; steps: { id: RunStepId; label: string }[] }
  | { type: "step-start"; index: number }
  | { type: "step-finish"; index: number; step: RunStepResult };

export interface RunTaskOptions {
  root: string;
  manifest: TaskManifest;
  manifestSha256: string;
  signal?: AbortSignal;
  onProgress?: (event: RunProgress) => void;
  onSqlPreview?: (preview: SqlPreview) => void;
  /** 実行ログ (手順の見出しと道具の出力)。 */
  log?: (text: string) => void;
  platform?: NodeJS.Platform;
  env?: NodeJS.ProcessEnv;
  /** 道具の場所を差し替える (テスト用)。 */
  toolchain?: { node: string | null; npm: NpmInvocation | null };
  sharedTools?: SharedToolsPaths;
  now?: () => Date;
  /** CI と公開の課題で、受講者が入力した実行・公開先の URL (07 §5.5)。 */
  ci?: CiRunInput;
  /**
   * 課題の中の 1 問。manifest.problems にある ID だけを使う。
   * 受け取った文字列はそのままコマンドにしない。無いときは課題全体。
   */
  problem?: string;
}

async function resolveToolchain(
  env: NodeJS.ProcessEnv,
  platform: NodeJS.Platform,
): Promise<{ node: string | null; npm: NpmInvocation | null }> {
  const node = await findExecutable("node", env, platform);
  const npm = await resolveNpm(node, env, platform);
  return { node, npm };
}

function readProblem(error: unknown): string {
  // 一覧のあとにファイルがリンクへ差し替えられた・大きくなった・消えた。提出物として扱わない。
  if (error instanceof UnsafePathError)
    return `${error.message}。シンボリックリンクは提出できません`;
  if (error instanceof FileTooLargeError) return error.message;
  return "ファイルを読めませんでした";
}

/** 問題から相対 import でたどれる提出対象のファイルを集める。 */
export async function importedEditableFiles(
  root: string,
  source: string,
  editable: readonly string[],
  available: readonly string[] = editable,
): Promise<string[]> {
  const allowed = new Set(available);
  const editableSet = new Set(editable);
  const visited = new Set([source]);
  const pending = [source];
  for (const file of pending) {
    let content: string;
    try {
      content = (await readFileInRoot(root, file, LIMITS.fileBytes)).toString("utf8");
    } catch {
      continue;
    }
    for (const specifier of relativeImportSpecifiers(content)) {
      const imported = resolveRelativeImport(file, specifier, allowed, source.endsWith(".js"));
      if (!imported || visited.has(imported)) continue;
      visited.add(imported);
      if (available === editable || /\.[cm]?[jt]sx?$/.test(imported)) pending.push(imported);
    }
  }
  return [...visited].filter((file) => file !== source && editableSet.has(file)).sort();
}

const FILES_STEP = { id: "files", label: "提出するファイルの確認" } as const;

async function collectFiles(
  root: string,
  manifest: TaskManifest,
  problem?: ProblemPaths,
): Promise<{
  step: RunStepResult;
  files: HashedFile[];
  protected: HashedFile[];
  imported: HashedFile[];
}> {
  const started = Date.now();
  let listed: string[];
  try {
    listed = await listFiles(root);
  } catch (error) {
    const summary =
      error instanceof TooManyFilesError
        ? `課題フォルダーのファイルが多すぎます (${LIMITS.walkedFiles} 件まで)`
        : "課題フォルダーを読めませんでした";
    return {
      step: { ...FILES_STEP, status: "error", summary, durationMs: Date.now() - started },
      files: [],
      protected: [],
      imported: [],
    };
  }
  const submitAll = matchPatterns(listed, manifest.submit.files);
  const prot = protectedTaskFiles(manifest, listed);
  const problems: string[] = [];
  const missing: string[] = [];
  let files: HashedFile[] = [];
  let protectedFiles: HashedFile[] = [];
  let imported: HashedFile[] = [];
  try {
    const submit = problem
      ? problem.folder
        ? { files: await listFiles(root, LIMITS.walkedFiles, problem), unmatched: [] }
        : {
            files: submitAll.files.filter((file) => isProblemSource(problem, file)),
            unmatched: submitAll.files.includes(problem.source) ? [] : [problem.source],
          }
      : {
          ...submitAll,
          unmatched: submitAll.unmatched.filter(
            (pattern) =>
              !(manifest.problems?.every(({ folder }) => folder) && pattern.startsWith("src/")),
          ),
        };
    if (submit.unmatched.length > 0) {
      problems.push("提出するファイルが見つかりません。ファイル名と置き場所を確認してください");
      missing.push(...submit.unmatched);
    }
    if (prot.unmatched.length > 0) {
      problems.push(
        "配布したファイルが見つかりません。消したり名前を変えたりしていないか確認してください",
      );
      missing.push(...prot.unmatched);
    }
    const sizes = await checkSubmitSizes(
      root,
      submit.files,
      problem?.folder
        ? { ...PROBLEM_FOLDER_LIMITS, submitFiles: PROBLEM_FOLDER_LIMITS.files }
        : LIMITS,
    );
    // 問題つきの課題を問題の指定なしで実行するのは content:check だけ。
    // 受講者は 1 問ずつ出すので、件数の上限はここには当てない。1 件の大きさは今のまま。
    const countLimited = problem !== undefined;
    if (sizes.tooMany && countLimited)
      problems.push(`提出するファイルが多すぎます (${LIMITS.submitFiles} 件まで)`);
    if (sizes.totalTooLarge)
      problems.push(
        `提出するファイルの合計が大きすぎます (${problem?.folder ? "256KiB" : "5MB"} まで)`,
      );
    for (const { path } of sizes.problems) {
      problems.push(`${path} が大きすぎます (${problem?.folder ? "64KiB" : "1MB"} まで)`);
    }
    // 上限を超えた提出は受け付けないので読まない (動画や生成物を誤って含めたときに、
    // 全部をメモリへ載せて拡張ごと止めないため)。
    const withinLimits =
      (!sizes.tooMany || !countLimited) && !sizes.totalTooLarge && sizes.problems.length === 0;
    if (withinLimits)
      files = await hashFiles(
        root,
        submit.files,
        problem?.folder ? PROBLEM_FOLDER_LIMITS.fileBytes : LIMITS.fileBytes,
      );
    if (problem?.folder) {
      const issue = problemFolderSubmissionIssue(problem, manifest, files);
      if (issue) problems.push(issue);
    }
    protectedFiles = [
      ...(await hashFiles(root, prot.files, LIMITS.protectedFileBytes)),
      ...prot.references,
    ];
    if (problem && (files.length > 0 || problem.folder)) {
      const paths = problem.folder
        ? [
            ...new Set(
              (
                await Promise.all(
                  [...files.map(({ path }) => path), problem.test]
                    .filter((file) => /\.[cm]?[jt]sx?$/.test(file))
                    .map((source) => importedEditableFiles(root, source, submitAll.files, listed)),
                )
              ).flat(),
            ),
          ]
            .filter((file) => !isProblemSource(problem, file))
            .sort()
        : await importedEditableFiles(root, problem.source, submitAll.files);
      imported = await hashFiles(root, paths, LIMITS.fileBytes);
    }
  } catch (error) {
    problems.push(readProblem(error));
    files = [];
    protectedFiles = [];
    imported = [];
  }
  const step: RunStepResult = {
    ...FILES_STEP,
    status: problems.length > 0 ? "failed" : "passed",
    summary: problems.length > 0 ? problems.join("。") : `提出するファイル ${files.length} 件`,
    durationMs: Date.now() - started,
    ...(missing.length > 0 ? { files: missing } : {}),
  };
  return { step, files, protected: protectedFiles, imported };
}

/** 前提のうち、要修正 (failed) で終わった手順。無ければこの手順は実行してよい。 */
export function unmetNeed(
  step: StepDefinition,
  done: readonly RunStepResult[],
): RunStepResult | undefined {
  for (const id of step.needs ?? []) {
    const prior = done.find((item) => item.id === id && item.status === "failed");
    if (prior) return prior;
  }
  return undefined;
}

function resolveRunProblem(
  manifest: TaskManifest,
  requested: string | undefined,
):
  | { ok: true; problem?: StepContext["problem"]; checkPath?: string }
  | { ok: false; summary: string } {
  if (requested === undefined) {
    return manifest.problems?.some(({ check }) => check)
      ? { ok: false, summary: "確認する問題を選んでください" }
      : { ok: true };
  }
  const found = manifest.problems?.find((item) => item.id === requested);
  const checkPath = found && problemCheckPath(found);
  if (checkPath) return { ok: true, checkPath };
  const files = found ? problemFiles(manifest.runner, found.id, found.folder) : null;
  if (!found || !files) {
    return { ok: false, summary: `問題 ${requested} はこの課題にありません` };
  }
  return { ok: true, problem: { id: found.id, ...files } };
}

/**
 * VS Code の fsPath は Windows でドライブ文字を小文字で返す。
 * 大文字のパスと混ざって Vitest が二重に読み込まれないよう、実行時は大文字にそろえる。
 */
export function normalizeTaskRoot(root: string, platform: NodeJS.Platform): string {
  return platform === "win32" ? root.replace(/^[a-z]:/i, (drive) => drive.toUpperCase()) : root;
}

/** 同じ課題フォルダーか。Windows ではドライブ文字の大小を区別しない。 */
export function sameTaskRoot(
  a: string | undefined,
  b: string | undefined,
  platform: NodeJS.Platform = process.platform,
): boolean {
  return (
    a !== undefined &&
    b !== undefined &&
    normalizeTaskRoot(a, platform) === normalizeTaskRoot(b, platform)
  );
}

export type PrepareTaskOptions = Pick<
  RunTaskOptions,
  "root" | "manifest" | "signal" | "log" | "platform" | "env" | "toolchain" | "sharedTools"
>;

const FORMAT_PATH_ERROR = "課題フォルダーの中のファイルだけ整形できます";
const FORMAT_DISABLED = "この課題は整形を確かめません";

/** 課題フォルダーからの `/` 区切りの相対パスか。外・絶対パス・NUL は受け付けない。 */
function formatRelativePath(root: string, file: string): string | undefined {
  if (!file || file.includes("\0") || path.isAbsolute(file) || path.win32.isAbsolute(file)) {
    return undefined;
  }
  const resolved = path.resolve(root, file);
  const relative = path.relative(root, resolved);
  if (
    relative === "" ||
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    return undefined;
  }
  return relative.split(path.sep).join("/");
}

/**
 * 確認と同じ道具で、1 ファイル分のテキストを整形する。
 * パスが課題フォルダーの外を指すときと、整形を確かめない課題では実行しない。
 */
export async function formatTaskText(
  options: PrepareTaskOptions & { file: string; text: string },
): Promise<{ ok: true; text: string } | { ok: false; summary: string }> {
  if (!options.manifest.checks.format) return { ok: false, summary: FORMAT_DISABLED };
  const platform = options.platform ?? process.platform;
  const root = normalizeTaskRoot(options.root, platform);
  const file = formatRelativePath(root, options.file);
  if (!file) return { ok: false, summary: FORMAT_PATH_ERROR };
  try {
    const formatted = await formatSourceText(await createStepContext(options), file, options.text);
    if (!formatted.ok) return { ok: false, summary: formatted.outcome.summary };
    return { ok: true, text: formatted.text };
  } catch (error) {
    return {
      ok: false,
      summary: `整形できませんでした: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}

/** 確認で整形が必要と判定された編集対象を整える。ファイルは書き換えない。 */
export async function formatRunTargets(
  options: PrepareTaskOptions & Pick<RunTaskOptions, "problem">,
): Promise<{ file: string; original: string; formatted: string }[]> {
  const { manifest, signal } = options;
  if (!manifest.checks.format || signal?.aborted) return [];
  if (!buildPlan(manifest).some(({ id }) => id === "format")) return [];
  const selected = resolveRunProblem(manifest, options.problem);
  if (!selected.ok || selected.checkPath) return [];

  try {
    const ctx = await createStepContext(options, selected.problem);
    const { root } = ctx;
    if (selected.problem?.folder) {
      const collected = await collectFiles(root, manifest, selected.problem);
      ctx.submitFiles = collected.files.map(({ path }) => path);
    } else if (!selected.problem) {
      ctx.submitFiles = matchPatterns(await listFiles(root), manifest.submit.files).files;
    }
    const targets = lintTargets(ctx);
    const fixed = new Set(protectedTaskFiles(manifest, targets).files);
    const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
    const originals = new Map<string, string>();
    for (const file of targets) {
      if (signal?.aborted) return [];
      if (fixed.has(file)) continue;
      try {
        const bytes = await readFileInRoot(root, file, LIMITS.fileBytes);
        if (bytes.length <= LIMITS.fileBytes) originals.set(file, decoder.decode(bytes));
      } catch {
        // 読めないファイルは確認に任せる。
      }
    }
    if (signal?.aborted || originals.size === 0) return [];
    const outcome = await checkFormat(ctx, [...originals.keys()]);
    const changes = [];
    for (const file of outcome.files ?? []) {
      if (signal?.aborted) return [];
      const original = originals.get(file);
      if (original === undefined) continue;
      const result = await formatSourceText(ctx, file, original);
      if (
        result.ok &&
        result.text !== original &&
        (result.text.trim() !== "" || original.trim() === "") &&
        (!original.startsWith("\uFEFF") || result.text.startsWith("\uFEFF"))
      ) {
        changes.push({ file, original, formatted: result.text });
      }
    }
    return signal?.aborted ? [] : changes;
  } catch {
    return [];
  }
}

async function createStepContext(
  options: PrepareTaskOptions & Pick<RunTaskOptions, "ci">,
  problem?: StepContext["problem"],
): Promise<StepContext> {
  const { manifest, sharedTools } = options;
  const platform = options.platform ?? process.platform;
  const root = normalizeTaskRoot(options.root, platform);
  const env = childEnv(options.env ?? process.env);
  const runner = RUNNERS[manifest.runner];

  const toolchain =
    options.toolchain ??
    (runner.requiresNode || runner.plan === "diagnose"
      ? await resolveToolchain(env, platform)
      : { node: null, npm: null });

  const exec: StepContext["exec"] = ({ quiet, ...spec }) =>
    runProcess(
      { ...spec, env: spec.env ?? env },
      { signal: options.signal, onOutput: quiet ? undefined : options.log, platform },
    );

  const toolVersions: StepContext["toolVersions"] = {};
  if (toolchain.node && runner.requiresNode) {
    const out = await exec({
      file: toolchain.node,
      args: ["--version"],
      cwd: root,
      timeoutMs: TIMEOUTS.version,
    });
    if (out.exitCode === 0 && out.stdout.trim()) toolVersions.node = out.stdout.trim();
  }

  return {
    root,
    manifest,
    platform,
    env,
    node: toolchain.node,
    npm: toolchain.npm,
    ...(sharedTools
      ? {
          prepareBun: () =>
            prepareSharedBun(sharedTools, { env, exec, npm: toolchain.npm, platform }),
        }
      : {}),
    submitFiles: [],
    ...(problem ? { problem } : {}),
    toolVersions,
    ...(options.ci ? { ci: options.ci } : {}),
    outputs: {},
    exec,
  };
}

async function executePlan(
  plan: readonly StepDefinition[],
  ctx: StepContext,
  { log = () => undefined, signal }: Pick<RunTaskOptions, "log" | "signal">,
  report: (event: RunProgress) => void = () => undefined,
): Promise<RunStepResult[]> {
  const steps: RunStepResult[] = [];
  const finishStep = (step: RunStepResult): void => {
    const index = steps.length;
    steps.push(step);
    report({ type: "step-finish", index, step });
  };
  let stopReason: string | null = null;
  for (const step of plan) {
    if (stopReason === null && signal?.aborted) stopReason = "中断したため省略しました";
    if (stopReason !== null) {
      finishStep({
        id: step.id,
        label: step.label,
        status: "skipped",
        summary: stopReason,
        durationMs: 0,
      });
      continue;
    }
    const blocked = unmetNeed(step, steps);
    if (blocked) {
      const summary = `「${blocked.label}」が通らなかったため省略しました`;
      log(`\n▶ ${step.label}\n`);
      finishStep({
        id: step.id,
        label: step.label,
        status: "skipped",
        summary,
        durationMs: 0,
      });
      log(`  → ${summary}\n`);
      continue;
    }
    report({ type: "step-start", index: steps.length });
    log(`\n▶ ${step.label}\n`);
    const started = Date.now();
    let outcome: Awaited<ReturnType<typeof step.run>>;
    try {
      outcome = await step.run(ctx);
    } catch (error) {
      outcome = {
        status: "error",
        summary: `${step.label}で予期しないエラーが出ました: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
    finishStep({ id: step.id, label: step.label, durationMs: Date.now() - started, ...outcome });
    log(`  → ${outcome.summary}\n`);
    if (outcome.status === "error") {
      stopReason = signal?.aborted
        ? "中断したため省略しました"
        : "前の手順が環境の問題で止まったため省略しました";
    }
  }

  return steps;
}

/** 依存の準備だけを行い、確認の結果は保存しない。 */
export async function prepareTaskDependencies(
  options: PrepareTaskOptions,
): Promise<RunStepResult[]> {
  const runPlan = buildPlan(options.manifest);
  const plan = runPlan.filter(({ id }) => id === "deps" || id === "browsers");
  if (runPlan.includes(bunFormatStep)) plan.push(bunPreparationStep);
  if (plan.length === 0 || options.signal?.aborted) return [];
  return executePlan(plan, await createStepContext(options), options);
}

export async function runTask(options: RunTaskOptions): Promise<RunResult> {
  const { manifest } = options;
  const platform = options.platform ?? process.platform;
  const root = normalizeTaskRoot(options.root, platform);
  const startedAt = (options.now ?? (() => new Date()))();
  const selected = resolveRunProblem(manifest, options.problem);
  if (!selected.ok) {
    return {
      schemaVersion: 1,
      taskId: manifest.id,
      runner: manifest.runner,
      outcome: "error",
      startedAt: startedAt.toISOString(),
      durationMs: Date.now() - startedAt.getTime(),
      platform,
      toolVersions: {},
      steps: [
        {
          id: "files",
          label: "問題の指定",
          status: "error",
          summary: selected.summary,
          durationMs: 0,
        },
      ],
      files: [],
      protected: [],
      manifestSha256: options.manifestSha256,
    };
  }
  const ctx = await createStepContext(options, selected.problem);
  if (manifest.submit.files.length > 0) {
    try {
      ctx.submitFiles = matchPatterns(await listFiles(root), manifest.submit.files).files;
    } catch {
      // 一覧の失敗は最後の「提出するファイルの確認」で報告する。
    }
  }

  const report = (event: RunProgress): void => {
    try {
      options.onProgress?.(event.type === "step-finish" ? structuredClone(event) : event);
    } catch {
      // 表示の例外で課題の確認を止めない。
    }
  };
  const style = manifest.problems.find(({ id }) => id === options.problem)?.style;
  let styleResults: RunResult["style"];
  const plan = [...buildPlan(manifest)];
  if (style) {
    plan.push({
      id: "style",
      label: "書き方の照合",
      async run(context) {
        const sources = await Promise.all(
          context.submitFiles.map(async (file) => ({
            file,
            text: (await readFileInRoot(root, file, LIMITS.fileBytes)).toString("utf8"),
          })),
        );
        styleResults = matchStyle(style, sources, await lintStyle(context, style, sources));
        const unmatched = styleResults.filter(({ matched }) => !matched);
        return {
          status: "passed",
          summary: `${style.length} 件中 ${style.length - unmatched.length} 件が条件に一致`,
          lint: unmatched.flatMap(({ condition, locations }) =>
            (locations.length
              ? locations
              : sources.slice(0, 1).map(({ file }) => ({ file, line: 1, column: 1 }))
            ).map((location) => ({
              ...location,
              ruleId: style[condition].target,
              message: `条件に合っていません: ${style[condition].description ?? style[condition].target}`,
              severity: "warning" as const,
            })),
          ),
        };
      },
    });
  }
  const hasFilesStep = manifest.submit.files.length > 0 || manifest.protected.length > 0;
  const plannedSteps = plan.map(({ id, label }) => ({ id, label }));
  if (hasFilesStep) plannedSteps.push({ ...FILES_STEP });
  report({ type: "plan", steps: plannedSteps });

  const before =
    (selected.problem?.folder || selected.checkPath || style) && hasFilesStep
      ? await collectFiles(root, manifest, selected.problem)
      : undefined;
  if (before) ctx.submitFiles = before.files.map(({ path }) => path);
  const checkPath = selected.checkPath;
  const runner = manifest.runner;
  const executionPlan =
    checkPath && isCheckProblemRunner(runner)
      ? plan.map(
          (step): StepDefinition => ({
            ...step,
            async run(context) {
              try {
                const source = await readFileInRoot(root, checkPath, LIMITS.protectedFileBytes);
                context.problemChecks = readProblemChecks(
                  runner,
                  source.toString("utf8"),
                  checkPath,
                );
              } catch (error) {
                return {
                  status: "error",
                  summary: error instanceof Error ? error.message : String(error),
                };
              }
              return step.run(context);
            },
          }),
        )
      : plan;
  const steps = await executePlan(executionPlan, ctx, options, report);
  if (ctx.outputs.sqlPreview && !options.signal?.aborted) {
    try {
      options.onSqlPreview?.(ctx.outputs.sqlPreview);
    } catch {
      // 表の表示で採点や提出を止めない。
    }
  }
  let files: HashedFile[] = [];
  let protectedFiles: HashedFile[] = [];
  let imported: HashedFile[] = [];
  if (hasFilesStep && !options.signal?.aborted) {
    report({ type: "step-start", index: steps.length });
    const collected = await collectFiles(root, manifest, selected.problem);
    if (before && collected.step.status === "passed") {
      if (before.step.status !== "passed") collected.step = before.step;
      else if (
        JSON.stringify([before.files, before.protected, before.imported]) !==
        JSON.stringify([collected.files, collected.protected, collected.imported])
      ) {
        collected.step = {
          ...collected.step,
          status: "failed",
          summary: "確認中にファイルが変わりました。もう一度確かめてください",
        };
      }
    }
    const index = steps.length;
    steps.push(collected.step);
    report({ type: "step-finish", index, step: collected.step });
    files = collected.files;
    protectedFiles = collected.protected;
    imported = collected.imported;
  }

  return {
    schemaVersion: 1,
    taskId: manifest.id,
    runner: manifest.runner,
    outcome: decideOutcome(steps, { cancelled: options.signal?.aborted === true }),
    startedAt: startedAt.toISOString(),
    durationMs: Date.now() - startedAt.getTime(),
    platform,
    toolVersions: ctx.toolVersions,
    steps,
    files,
    protected: protectedFiles,
    manifestSha256: options.manifestSha256,
    ...(styleResults ? { style: styleResults } : {}),
    ...(ctx.outputs.ci ? { ci: ctx.outputs.ci } : {}),
    ...(options.problem ? { problemId: options.problem } : {}),
    ...(imported.length > 0 ? { importedFiles: imported } : {}),
  };
}

const STATE_GITIGNORE = `# STELLA の拡張が実行のたびに書き換えるファイル (task.json は配布物なので残す)
last-run.json
submission-notes.json
deps.json
browsers.json
tmp/
problem-runs/
`;

/**
 * 結果を `.stella/last-run.json` に残す。提出のときに読み直す。
 * 信頼していないフォルダーでも呼ばれるので、置かれていたリンクはたどらない (writeStateFile)。
 */
export async function saveRunResult(root: string, result: RunResult): Promise<void> {
  const body = `${JSON.stringify(result, null, 2)}\n`;
  if (result.problemId) await writeProblemRun(root, result.problemId, body);
  else await writeStateFile(root, "last-run.json", body);
  await writeStateFile(root, ".gitignore", STATE_GITIGNORE, { keepExisting: true });
}
