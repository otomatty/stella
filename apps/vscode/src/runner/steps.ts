/**
 * runner の各手順。どの手順も、起動するコマンドと引数をここで固定する。
 * 課題の定義 (`.stella/task.json`) は runnerId と、lint・整形の有無、道具の組を選ぶ。
 */

import { createHash } from "node:crypto";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  DOTNET_ASSETS_FILE,
  DOTNET_LOCK_FILE,
  DOTNET_PROJECT_FILE,
  DOTNET_PROTECTED_FILES,
} from "@stella/shared/tasks/dotnet";
import {
  checkToolVersion,
  DEFAULT_DIAGNOSE_TOOLS,
  describeRequirement,
  ENVIRONMENT_TOOL_LABELS,
  ENVIRONMENT_TOOLS,
  type EnvironmentTool,
  formatVersion,
  type ToolRequirement,
} from "@stella/shared/tasks/environment";
import {
  type CiRunClaim,
  COMMIT_SHA,
  deployUrlProblem,
  runUrlProblem,
} from "@stella/shared/tasks/ci-run";
import {
  readProblemStaticChecks,
  TASK_STATE_DIR,
  type TaskManifest,
} from "@stella/shared/tasks/manifest";
import {
  isLintableFile,
  type LintFinding,
  type RunStepId,
  type RunStepResult,
  type TestCaseResult,
} from "@stella/shared/tasks/run-result";
import { type ProblemPaths, problemFiles } from "@stella/shared/tasks/problems";
import { RUNNERS } from "@stella/shared/tasks/runners";
import {
  asCliPath,
  isFileInRoot,
  LIMITS,
  listFiles,
  matchPatterns,
  readFileInRoot,
  writeStateFile,
} from "./files.js";
import {
  findInlineLintConfig,
  parseBunFormatList,
  parseEslintReport,
  parseMsbuildDiagnostics,
  parseOxlintReport,
  parsePlaywrightReport,
  parsePrettierList,
  parseTrxReport,
  parseTscDiagnostics,
  parseVitestReport,
  redactLocalPaths,
  summarizeLint,
} from "./parsers.js";
import type { ProcessOutcome, ProcessSpec } from "./process.js";
import { stripAnsi, tailLines } from "./process.js";
import {
  findExecutable,
  type NpmInvocation,
  resolveDotnet,
  resolvePackageBin,
  resolveTsgolint,
} from "./toolchain.js";
import { runStaticChecks } from "./static-checks.js";

export type StepOutcome = Omit<RunStepResult, "id" | "label" | "durationMs">;

export interface StepContext {
  root: string;
  manifest: TaskManifest;
  platform: NodeJS.Platform;
  /** 子プロセスに渡す環境変数 (childEnv 済み)。 */
  env: NodeJS.ProcessEnv;
  node: string | null;
  npm: NpmInvocation | null;
  dotnet: string | null;
  prepareBun?: () => Promise<string | null>;
  /** submit.files に当たったファイル (課題フォルダーからの相対パス)。 */
  submitFiles: readonly string[];
  /**
   * 指定した 1 問。ID は manifest の一覧と照合したものだけ。
   * 無い実行は課題全体 (content:check を含む)。
   */
  problem?: { id: string } & ProblemPaths;
  /** 道具の版を書き込む (環境診断が使う)。 */
  toolVersions: Partial<Record<EnvironmentTool, string>>;
  /** CI と公開の課題で、受講者が入力した実行・公開先の URL (拡張の入力欄から)。 */
  ci?: CiRunInput;
  /** 手順が結果に残すもの (CI の申告)。 */
  outputs: { ci?: CiRunClaim };
  exec: (spec: Omit<ProcessSpec, "env"> & { env?: NodeJS.ProcessEnv }) => Promise<ProcessOutcome>;
}

/** CI と公開の課題で、受講者が入力する 2 つの URL。 */
export interface CiRunInput {
  runUrl: string;
  deployUrl: string;
}

export interface StepDefinition {
  id: RunStepId;
  label: string;
  /**
   * この手順の前提になる手順。前提が要修正 (failed) で終わったら、この手順は実行せずに省略する
   * (C# のテストは、ビルドが通らないと古い dll か何も無いものを動かしてしまう)。
   */
  needs?: RunStepId[];
  run: (ctx: StepContext) => Promise<StepOutcome>;
}

export const TIMEOUTS = {
  deps: 10 * 60_000,
  browsers: 10 * 60_000,
  lint: 2 * 60_000,
  format: 60_000,
  typecheck: 3 * 60_000,
  test: 3 * 60_000,
  build: 5 * 60_000,
  e2e: 5 * 60_000,
  version: 15_000,
  git: 30_000,
} as const;

/** 型のエラーと C# のコンパイルエラーを結果に残す件数。 */
const COMPILE_FINDINGS = 50;

const NODE_MISSING =
  "Node.js が見つかりません。教材の手順で Node.js を入れてから、VS Code を再起動してください";

function stateFile(root: string, ...parts: string[]): string {
  return path.join(root, TASK_STATE_DIR, ...parts);
}

async function tmpFile(root: string, name: string): Promise<string> {
  const dir = stateFile(root, "tmp");
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, name);
  await rm(file, { force: true });
  return file;
}

async function readJson(file: string): Promise<unknown | undefined> {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    return undefined;
  }
}

async function exists(file: string): Promise<boolean> {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

function errorOutcome(summary: string, out?: ProcessOutcome): StepOutcome {
  const log = out ? tailLines(`${out.stdout}\n${out.stderr}`) : "";
  return { status: "error", summary, ...(log ? { logTail: log } : {}) };
}

type LocalPaths = { root: string; home: string; platform: NodeJS.Platform };

/** 手順の結果に、課題フォルダーとホームの絶対パスを残さない。 */
function redactStepOutcome(outcome: StepOutcome, paths: LocalPaths): StepOutcome {
  const clean = (text: string) => redactLocalPaths(text, paths);
  return {
    ...outcome,
    summary: clean(outcome.summary),
    ...(outcome.logTail !== undefined ? { logTail: clean(outcome.logTail) } : {}),
    ...(outcome.tests
      ? {
          tests: outcome.tests.map((test) =>
            test.message === undefined ? test : { ...test, message: clean(test.message) },
          ),
        }
      : {}),
    ...(outcome.lint
      ? { lint: outcome.lint.map((finding) => ({ ...finding, message: clean(finding.message) })) }
      : {}),
  };
}

function localPaths(ctx: StepContext): LocalPaths {
  return { root: ctx.root, home: os.homedir(), platform: ctx.platform };
}

/** 時間切れ・中断・起動の失敗を手順の結果にする。どれでもなければ null。 */
function interrupted(
  out: ProcessOutcome,
  what: string,
  timeoutIs: "failed" | "error",
): StepOutcome | null {
  if (out.aborted) return { status: "error", summary: "中断しました" };
  if (out.spawnError) return errorOutcome(`${what}を起動できませんでした (${out.spawnError})`);
  if (out.timedOut) {
    return timeoutIs === "failed"
      ? {
          status: "failed",
          summary: `${what}が時間内に終わりませんでした。無限ループになっていないか確認してください`,
          logTail: tailLines(`${out.stdout}\n${out.stderr}`),
        }
      : errorOutcome(`${what}が時間内に終わりませんでした`, out);
  }
  return null;
}

async function packageBin(
  ctx: StepContext,
  packageName: string,
  binName: string | undefined,
  label: string,
): Promise<{ file: string; version: string } | StepOutcome> {
  if (!ctx.node) return { status: "error", summary: NODE_MISSING };
  const bin = await resolvePackageBin(ctx.root, packageName, binName);
  if (!bin) {
    return {
      status: "error",
      summary: `${label} が課題フォルダーに入っていません。依存パッケージの準備が終わっているか確認してください`,
    };
  }
  return bin;
}

function isOutcome(value: unknown): value is StepOutcome {
  return typeof value === "object" && value !== null && "status" in value;
}

// ---------------------------------------------------------------
// 依存パッケージ
// ---------------------------------------------------------------

/** runner の手順と checks が課題フォルダーの node_modules に求めるパッケージ。 */
export function requiredPackages(manifest: TaskManifest): string[] {
  const plan = RUNNERS[manifest.runner].plan;
  const packages: string[] = [];
  if (plan === "vitest" || plan === "typescript") packages.push("vitest");
  if (plan === "typescript") packages.push("typescript");
  if (plan === "playwright" || plan === "next") packages.push("@playwright/test");
  if (plan === "next") packages.push("next");
  const modern = manifest.toolchain === 2;
  if (plan === "typescript" && manifest.checks.lint) {
    packages.push(modern ? "oxlint-tsgolint" : "typescript-eslint");
  }
  if (manifest.checks.lint) packages.push(modern ? "oxlint" : "eslint");
  if (manifest.checks.format && !modern) packages.push("prettier");
  return packages;
}

/**
 * 準備に使うパッケージが実際に入っているか。node_modules が残っていても、中身を
 * 消すと指紋は変わらないので、印だけを信じると準備を省いたまま道具が見つからなくなる。
 */
async function packagesPresent(ctx: StepContext): Promise<boolean> {
  for (const name of requiredPackages(ctx.manifest)) {
    const manifest = path.join(ctx.root, "node_modules", ...name.split("/"), "package.json");
    if (!(await exists(manifest))) return false;
  }
  return exists(path.join(ctx.root, "node_modules"));
}

/** package.json・lockfile・Node.js の major 版が同じなら、準備をやり直さない。 */
async function depsFingerprint(
  ctx: StepContext,
  pkgFile: string,
  lockFile: string,
): Promise<string> {
  const nodeMajor = ctx.toolVersions.node?.match(/\d+/)?.[0] ?? "";
  const lock = (await exists(lockFile)) ? await readFile(lockFile) : "";
  return createHash("sha256")
    .update(await readFile(pkgFile))
    .update("\0")
    .update(lock)
    .update(`\0${nodeMajor}`)
    .digest("hex");
}

export const depsStep: StepDefinition = {
  id: "deps",
  label: "依存パッケージの準備",
  async run(ctx) {
    if (!ctx.node) return { status: "error", summary: NODE_MISSING };
    const pkgFile = path.join(ctx.root, "package.json");
    if (!(await exists(pkgFile))) {
      return {
        status: "error",
        summary: "package.json がありません。課題の配布ファイルが足りません",
      };
    }
    const lockFile = path.join(ctx.root, "package-lock.json");
    const hasLock = await exists(lockFile);
    const fingerprint = await depsFingerprint(ctx, pkgFile, lockFile);
    const marker = stateFile(ctx.root, "deps.json");
    const previous = (await readJson(marker)) as { fingerprint?: string } | undefined;
    if (previous?.fingerprint === fingerprint && (await packagesPresent(ctx))) {
      return { status: "skipped", summary: "準備済みです" };
    }
    if (!ctx.npm) {
      return { status: "error", summary: "npm が見つかりません。Node.js を入れ直してください" };
    }
    const out = await ctx.exec({
      file: ctx.npm.file,
      args: [
        ...ctx.npm.prefixArgs,
        hasLock ? "ci" : "install",
        "--no-audit",
        "--no-fund",
        "--loglevel=error",
      ],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.deps,
    });
    const stopped = interrupted(out, "依存パッケージの準備", "error");
    if (stopped) return stopped;
    if (out.exitCode !== 0) {
      return errorOutcome(
        "依存パッケージを準備できませんでした。ネットワークの接続を確認してください",
        out,
      );
    }
    // npm install は lockfile を作るので、準備のあとの状態で印を付ける
    // (付け直さないと、次の実行で lockfile ができたことを変更とみなしてやり直す)。
    const prepared = await depsFingerprint(ctx, pkgFile, lockFile);
    await writeStateFile(
      ctx.root,
      "deps.json",
      `${JSON.stringify({ fingerprint: prepared }, null, 2)}\n`,
    );
    return { status: "passed", summary: "依存パッケージを準備しました" };
  },
};

// ---------------------------------------------------------------
// lint・整形
// ---------------------------------------------------------------

/**
 * 問題つきの課題を、問題を指定せずに実行している。受講者は 1 問ずつ確認するので、
 * この実行は content:check だけが使う。提出 50 件の上限はここには当てない。
 */
function wholeProblemRun(ctx: StepContext): boolean {
  return ctx.problem === undefined && (ctx.manifest.problems?.length ?? 0) > 0;
}

/**
 * Windows の .cmd は引数が約 8191 文字を超えると起動できない。Node で直接起動していても、
 * 受け取った文字列はコマンドにせず、長くなったらファイル一覧の代わりに `src` を渡す。
 */
const COMMAND_LINE_BUDGET = 7000;

function argsFit(args: readonly string[]): boolean {
  let length = 0;
  for (const arg of args) length += arg.length + 1;
  return length <= COMMAND_LINE_BUDGET;
}

/** lint・整形に渡すパス。問題の全体実行で引数が長すぎるときは src フォルダー。 */
function toolPaths(ctx: StepContext, files: readonly string[]): string[] {
  const args = files.map(asCliPath);
  if (
    wholeProblemRun(ctx) &&
    !argsFit(args) &&
    files.every((file) => file === "src" || file.startsWith("src/"))
  ) {
    return ["./src"];
  }
  return args;
}

/**
 * 提出の上限を超えていれば、道具に渡さず省略する。上限超えは最後の「提出するファイルの
 * 確認」が要修正として報告する。何百ものパスを渡すと Windows ではコマンドラインの長さを
 * 超えて起動できず、直し方の分からない環境のエラーになってしまう。
 * 問題つきの課題の全体実行には当てない (wholeProblemRun)。
 */
function tooManySubmitFiles(ctx: StepContext): StepOutcome | null {
  if (wholeProblemRun(ctx)) return null;
  if (ctx.submitFiles.length <= LIMITS.submitFiles) return null;
  return {
    status: "skipped",
    summary: `提出するファイルが多すぎるため省略しました (${LIMITS.submitFiles} 件まで)`,
  };
}

/** 問題の指定があるときは、その問題のソースだけを lint・整形する。 */
function lintTargets(ctx: StepContext): readonly string[] {
  return ctx.problem && !ctx.problem.folder ? [ctx.problem.source] : ctx.submitFiles;
}

export const lintStep: StepDefinition = {
  id: "lint",
  label: "lint (ESLint)",
  async run(ctx) {
    const targets = lintTargets(ctx);
    if (!ctx.problem) {
      const tooMany = tooManySubmitFiles(ctx);
      if (tooMany) return tooMany;
    }
    const bin = await packageBin(ctx, "eslint", "eslint", "ESLint");
    if (isOutcome(bin)) return bin;
    const files = targets.filter(isLintableFile);
    if (files.length === 0)
      return { status: "skipped", summary: "lint の対象になるファイルがありません" };
    const output = await tmpFile(ctx.root, "eslint.json");
    const out = await ctx.exec({
      file: ctx.node as string,
      args: [bin.file, "--format", "json", "--output-file", output, ...toolPaths(ctx, files)],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.lint,
    });
    const stopped = interrupted(out, "ESLint", "error");
    if (stopped) return stopped;
    if (out.exitCode !== 0 && out.exitCode !== 1) {
      return errorOutcome("ESLint を実行できませんでした (設定ファイルを確認してください)", out);
    }
    const parsed = parseEslintReport(await readJson(output), ctx.root);
    return parsed ?? errorOutcome("ESLint の結果を読めませんでした", out);
  },
};

async function runOxlint(ctx: StepContext): Promise<StepOutcome> {
  if (!ctx.problem) {
    const tooMany = tooManySubmitFiles(ctx);
    if (tooMany) return tooMany;
  }
  if (!(await isFileInRoot(ctx.root, ".oxlintrc.json"))) {
    return errorOutcome(".oxlintrc.json がありません。課題の配布ファイルが足りません");
  }
  const files = lintTargets(ctx).filter(isLintableFile);
  if (files.length === 0) {
    return { status: "skipped", summary: "lint の対象になるファイルがありません" };
  }
  const bin = await packageBin(ctx, "oxlint", "oxlint", "oxlint");
  if (isOutcome(bin)) return bin;
  const typeAware = RUNNERS[ctx.manifest.runner].plan === "typescript";
  const tsgolint = typeAware ? await resolveTsgolint(ctx.root, ctx.platform) : null;
  if (typeAware && !tsgolint) {
    return errorOutcome(
      "oxlint-tsgolint の実行ファイルがありません。依存パッケージの準備が終わっているか確認してください",
    );
  }

  const inline: LintFinding[] = [];
  for (const file of files) {
    try {
      const content = await readFileInRoot(ctx.root, file, LIMITS.fileBytes);
      for (const finding of findInlineLintConfig(content.toString("utf8"), file)) {
        inline.push(finding);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return errorOutcome(`lint の対象ファイルを読めませんでした (${file}): ${message}`);
    }
  }
  // 課題全体の program を作ると問題数に比例して遅くなるため、型を使う lint も問題の範囲に絞る。
  const project = typeAware ? await writeProblemTsconfig(ctx) : null;
  const out = await ctx.exec({
    file: ctx.node as string,
    args: [
      bin.file,
      "-c",
      ".oxlintrc.json",
      "-f",
      "json",
      ...(typeAware ? ["--type-aware"] : []),
      ...(project ? ["--tsconfig", project] : []),
      ...toolPaths(ctx, files),
    ],
    ...(tsgolint ? { env: { ...ctx.env, OXLINT_TSGOLINT_PATH: tsgolint } } : {}),
    cwd: ctx.root,
    timeoutMs: TIMEOUTS.lint,
  });
  const stopped = interrupted(out, "oxlint", "error");
  if (stopped) return stopped;
  if (out.exitCode !== 0 && out.exitCode !== 1) {
    return errorOutcome("oxlint を実行できませんでした (設定ファイルを確認してください)", out);
  }
  const lint = parseOxlintReport(out.stdout, ctx.root);
  if (lint === null) return errorOutcome("oxlint の結果を読めませんでした", out);
  return summarizeLint(lint.concat(inline));
}

export const oxlintStep: StepDefinition = {
  id: "lint",
  label: "lint (oxlint)",
  async run(ctx) {
    return redactStepOutcome(await runOxlint(ctx), localPaths(ctx));
  },
};

function formatOutcome(
  out: ProcessOutcome,
  tool: "Prettier" | "bun fmt",
  root: string,
): StepOutcome {
  const stopped = interrupted(out, tool, "error");
  if (stopped) return stopped;
  if (out.exitCode === 0) return { status: "passed", summary: "整形済みです" };
  if (out.exitCode === 1) {
    const files =
      tool === "Prettier" ? parsePrettierList(out.stdout) : parseBunFormatList(out.stdout, root);
    return {
      status: "failed",
      summary: `整形が必要なファイルが ${files.length} 件あります。保存時の整形か「ドキュメントのフォーマット」で直してください`,
      files,
    };
  }
  const syntaxError =
    tool === "Prettier"
      ? /SyntaxError/.test(out.stderr)
      : out.exitCode === 2 && /^error: .+\r?\n[ \t]+at .+:\d+:\d+\s*$/m.test(stripAnsi(out.stderr));
  if (syntaxError) {
    return {
      status: "failed",
      summary: "構文の誤りがあるため、整形を確かめられませんでした。エラーの行を直してください",
      logTail: tailLines(out.stderr, 12),
    };
  }
  return errorOutcome(`${tool} を実行できませんでした`, out);
}

export const formatStep: StepDefinition = {
  id: "format",
  label: "整形 (Prettier)",
  async run(ctx) {
    const targets = lintTargets(ctx);
    if (!ctx.problem) {
      const tooMany = tooManySubmitFiles(ctx);
      if (tooMany) return tooMany;
    }
    const bin = await packageBin(ctx, "prettier", "prettier", "Prettier");
    if (isOutcome(bin)) return bin;
    if (targets.length === 0)
      return { status: "skipped", summary: "整形の対象になるファイルがありません" };
    const out = await ctx.exec({
      file: ctx.node as string,
      args: [bin.file, "--list-different", "--ignore-unknown", ...toolPaths(ctx, targets)],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.format,
    });
    return formatOutcome(out, "Prettier", ctx.root);
  },
};

const BUN_PREPARATION_ERROR =
  "整形の道具 (bun) を準備できませんでした。ネットワークの接続を確認してください";

export const bunPreparationStep: StepDefinition = {
  id: "format",
  label: "整形の道具 (bun) の準備",
  async run(ctx) {
    return (await ctx.prepareBun?.())
      ? { status: "passed", summary: "整形の道具 (bun) を用意しました" }
      : errorOutcome(BUN_PREPARATION_ERROR);
  },
};

export const bunFormatStep: StepDefinition = {
  id: "format",
  label: "整形 (bun fmt)",
  async run(ctx) {
    if (!ctx.problem) {
      const tooMany = tooManySubmitFiles(ctx);
      if (tooMany) return tooMany;
    }
    const bun = await ctx.prepareBun?.();
    if (!bun) return errorOutcome(BUN_PREPARATION_ERROR);
    const targets = lintTargets(ctx);
    if (targets.length === 0)
      return { status: "skipped", summary: "整形の対象になるファイルがありません" };
    const out = await ctx.exec({
      file: bun,
      args: [
        "fmt",
        "--list-different",
        "--ignore-unknown",
        "--no-script",
        ...toolPaths(ctx, targets),
      ],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.format,
    });
    return redactStepOutcome(formatOutcome(out, "bun fmt", ctx.root), localPaths(ctx));
  },
};

// ---------------------------------------------------------------
// 型の確認
// ---------------------------------------------------------------

/**
 * `tsc --noEmit` の終了コードと出力から手順の結果を決める。
 * 型のエラーは要修正にし、位置の無い設定の誤りは環境の問題にする。
 */
export function tscOutcome(
  out: ProcessOutcome,
  root: string,
  platform: NodeJS.Platform,
  home: string,
): StepOutcome {
  const paths = { root, home, platform };
  if (out.exitCode === 0) {
    return redactStepOutcome({ status: "passed", summary: "型の確認が通りました" }, paths);
  }
  const diagnostics = parseTscDiagnostics(`${out.stdout}\n${out.stderr}`, root, platform);
  if (diagnostics.length > 0) {
    return redactStepOutcome(
      {
        status: "failed",
        summary: `型のエラーが ${diagnostics.length} 件あります。エラーの行を直して保存してください`,
        lint: diagnostics.slice(0, COMPILE_FINDINGS),
      },
      paths,
    );
  }
  return redactStepOutcome(
    errorOutcome("型の確認を実行できませんでした (tsconfig.json を確認してください)", out),
    paths,
  );
}

async function writeProblemTsconfig(ctx: StepContext): Promise<string | null> {
  if (!ctx.problem) return null;
  const configFile = await tmpFile(ctx.root, "tsconfig.problem.json");
  const up = (rel: string) => `../../${rel}`;
  await writeFile(
    configFile,
    `${JSON.stringify(
      {
        extends: up("tsconfig.json"),
        // extends は親の include を残す。files と足されて別の問題まで検査されるので、空で上書きする。
        include: ctx.problem.folder ? [up(`${ctx.problem.source}/**/*`)] : [],
        ...(ctx.problem.folder ? { exclude: [] } : {}),
        files: ctx.problem.folder
          ? [up(ctx.problem.test)]
          : [up(ctx.problem.source), up(ctx.problem.test)],
      },
      null,
      2,
    )}\n`,
  );
  return `${TASK_STATE_DIR}/tmp/tsconfig.problem.json`;
}

export const tscStep: StepDefinition = {
  id: "typecheck",
  label: "型の確認 (TypeScript)",
  async run(ctx) {
    const bin = await packageBin(ctx, "typescript", "tsc", "TypeScript");
    if (isOutcome(bin)) return bin;
    const project = (await writeProblemTsconfig(ctx)) ?? "tsconfig.json";
    const out = await ctx.exec({
      file: ctx.node as string,
      args: [bin.file, "--noEmit", "-p", project, "--pretty", "false", "--locale", "ja"],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.typecheck,
    });
    const stopped = interrupted(out, "型の確認", "error");
    const paths = localPaths(ctx);
    if (stopped) return redactStepOutcome(stopped, paths);
    return tscOutcome(out, ctx.root, ctx.platform, paths.home);
  },
};

// ---------------------------------------------------------------
// テスト
// ---------------------------------------------------------------

export const vitestStep: StepDefinition = {
  id: "test",
  label: "テスト (Vitest)",
  async run(ctx) {
    const bin = await packageBin(ctx, "vitest", "vitest", "Vitest");
    if (isOutcome(bin)) return bin;
    const output = await tmpFile(ctx.root, "vitest.json");
    const args = [bin.file, "run"];
    if (ctx.problem) {
      args.push(asCliPath(ctx.problem.test));
      if (ctx.problem.folder) {
        args.push(asCliPath(`${ctx.problem.source}/`));
        // Vitest の位置引数は部分一致なので、入れ子の別問題を除外する。
        args.push(
          "--exclude",
          `src/!(${ctx.problem.id})/**`,
          "--exclude",
          `tests/!(${ctx.problem.test.slice("tests/".length)})`,
          "--exclude",
          "tests/*/**",
          "--exclude",
          "!(src|tests)/**",
        );
      }
    }
    args.push("--reporter=json", `--outputFile=${output}`);
    const out = await ctx.exec({
      file: ctx.node as string,
      args,
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.test,
    });
    const stopped = interrupted(out, "テスト", "failed");
    if (stopped) return stopped;
    const parsed = parseVitestReport(await readJson(output), ctx.root);
    if (!parsed) return errorOutcome("テストの結果を読めませんでした", out);
    const log = parsed.status === "passed" ? "" : tailLines(out.stderr);
    return log ? { ...parsed, logTail: log } : parsed;
  },
};

const BROWSER_MISSING = /Executable doesn't exist|Looks like Playwright .* browsers/i;

export const browsersStep: StepDefinition = {
  id: "browsers",
  label: "テスト用ブラウザの準備",
  async run(ctx) {
    const bin = await packageBin(ctx, "@playwright/test", "playwright", "Playwright");
    if (isOutcome(bin)) return bin;
    const marker = stateFile(ctx.root, "browsers.json");
    const previous = (await readJson(marker)) as { version?: string } | undefined;
    if (previous?.version === bin.version) return { status: "skipped", summary: "準備済みです" };
    const out = await ctx.exec({
      file: ctx.node as string,
      args: [bin.file, "install", "chromium"],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.browsers,
    });
    const stopped = interrupted(out, "ブラウザの準備", "error");
    if (stopped) return stopped;
    if (out.exitCode !== 0) {
      return errorOutcome(
        "テスト用ブラウザを準備できませんでした。ネットワークの接続を確認してください",
        out,
      );
    }
    await writeStateFile(
      ctx.root,
      "browsers.json",
      `${JSON.stringify({ version: bin.version }, null, 2)}\n`,
    );
    return { status: "passed", summary: "テスト用ブラウザを準備しました" };
  },
};

export const playwrightStep: StepDefinition = {
  id: "e2e",
  label: "ブラウザでの操作テスト (Playwright)",
  async run(ctx) {
    const bin = await packageBin(ctx, "@playwright/test", "playwright", "Playwright");
    if (isOutcome(bin)) return bin;
    const output = await tmpFile(ctx.root, "playwright.json");
    const out = await ctx.exec({
      file: ctx.node as string,
      args: [bin.file, "test", "--reporter=json"],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.e2e,
      env: { ...ctx.env, PLAYWRIGHT_JSON_OUTPUT_FILE: output },
    });
    const stopped = interrupted(out, "操作テスト", "failed");
    if (stopped) return stopped;
    if (BROWSER_MISSING.test(`${out.stdout}\n${out.stderr}`)) {
      // 次の実行でブラウザを入れ直す。
      await rm(stateFile(ctx.root, "browsers.json"), { force: true });
      return errorOutcome(
        "テスト用ブラウザが見つかりません。もう一度「課題を確認」を実行してください",
        out,
      );
    }
    const parsed = parsePlaywrightReport(await readJson(output), ctx.root);
    if (!parsed) return errorOutcome("操作テストの結果を読めませんでした", out);
    return parsed;
  },
};

export const nextBuildStep: StepDefinition = {
  id: "build",
  label: "ビルド (Next.js)",
  async run(ctx) {
    const bin = await packageBin(ctx, "next", "next", "Next.js");
    if (isOutcome(bin)) return bin;
    const out = await ctx.exec({
      file: ctx.node as string,
      args: [bin.file, "build"],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.build,
    });
    const stopped = interrupted(out, "ビルド", "error");
    if (stopped) return stopped;
    if (out.exitCode !== 0) {
      return {
        status: "failed",
        summary: "ビルドに失敗しました。ログの最後のエラーを確認してください",
        logTail: tailLines(`${out.stdout}\n${out.stderr}`, 40),
      };
    }
    return { status: "passed", summary: "ビルドできました" };
  },
};

// ---------------------------------------------------------------
// HTML の確認・環境診断・CI
// ---------------------------------------------------------------

export const staticStep: StepDefinition = {
  id: "static",
  label: "HTML の確認",
  async run(ctx) {
    const checks = ctx.problem ? [] : [...(ctx.manifest.static?.checks ?? [])];
    if (ctx.manifest.runner === "static-preview") {
      const problems = ctx.problem ? [ctx.problem] : (ctx.manifest.problems ?? []);
      for (const problem of problems) {
        const files = problemFiles(ctx.manifest.runner, problem.id, problem.folder);
        if (!files) throw new Error(`問題のファイル名が不正です: ${problem.id}`);
        const content = await readFileInRoot(ctx.root, files.test, LIMITS.protectedFileBytes);
        checks.push(...readProblemStaticChecks(content.toString("utf8"), files));
      }
    }
    const tests = await runStaticChecks(ctx.root, checks);
    const passed = tests.filter((t) => t.status === "passed").length;
    return {
      status: passed === tests.length ? "passed" : "failed",
      summary:
        passed === tests.length
          ? `${tests.length} 項目すべて確認できました`
          : `${tests.length} 項目中 ${passed} 項目を確認できました`,
      tests,
    };
  },
};

async function toolVersionOutput(ctx: StepContext, tool: EnvironmentTool): Promise<string | null> {
  let spec: Omit<ProcessSpec, "env"> | null = null;
  if (tool === "node" && ctx.node) {
    spec = { file: ctx.node, args: ["--version"], cwd: ctx.root, timeoutMs: TIMEOUTS.version };
  } else if (tool === "npm" && ctx.npm) {
    spec = {
      file: ctx.npm.file,
      args: [...ctx.npm.prefixArgs, "--version"],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.version,
    };
  } else if (tool === "git") {
    const git = await findExecutable("git", ctx.env, ctx.platform);
    if (git) spec = { file: git, args: ["--version"], cwd: ctx.root, timeoutMs: TIMEOUTS.version };
  } else if (tool === "dotnet") {
    const dotnet = ctx.dotnet ?? (await resolveDotnet(ctx.env, ctx.platform));
    if (dotnet) {
      spec = { file: dotnet, args: ["--version"], cwd: ctx.root, timeoutMs: TIMEOUTS.version };
    }
  }
  if (!spec) return null;
  const out = await ctx.exec(spec);
  if (out.exitCode !== 0) return null;
  return out.stdout.trim() || null;
}

const VERSION_PROBLEM: Readonly<Record<"too-old" | "too-new" | "unsupported", string>> = {
  "too-old": "バージョンが古いです",
  "too-new": "バージョンが新しすぎます",
  // Node.js 23 のように、範囲の中でも道具が対応していない版。
  unsupported: "このバージョンは使えません",
};

export const diagnoseStep: StepDefinition = {
  id: "diagnose",
  label: "開発環境の診断",
  async run(ctx) {
    const environment = ctx.manifest.environment;
    // 課題が要件を書いた道具だけを調べる。dev-env-basics では Node.js・npm を入れる単元
    // (06 U04) のあとに Git を入れる単元 (U05) が来るので、U04 の診断で Git が無いことを
    // 不合格にしない。要件が 1 つも無いとき (課題の外からの診断) は Node.js・npm・Git だけ。
    // dotnet を足すと、C# を使わない受講者の診断が落ちる。
    const listed = ENVIRONMENT_TOOLS.filter((tool) => environment?.[tool] !== undefined);
    const tools = listed.length > 0 ? listed : [...DEFAULT_DIAGNOSE_TOOLS];
    const tests: TestCaseResult[] = [];
    for (const tool of tools) {
      const requirement = environment?.[tool];
      const output = await toolVersionOutput(ctx, tool);
      if (output) ctx.toolVersions[tool] = output;
      const check = checkToolVersion(output, requirement);
      const need = describeRequirement(requirement);
      const found = check.version ? formatVersion(check.version) : "";
      let message: string | undefined;
      if (!check.ok) {
        message =
          check.reason === "missing"
            ? "見つかりません。教材の手順で入れてから、VS Code を再起動してください"
            : check.reason === "unparsable"
              ? "バージョンを読み取れませんでした"
              : `${VERSION_PROBLEM[check.reason]} (${found})。${need} が必要です`;
      }
      tests.push({
        name: `${ENVIRONMENT_TOOL_LABELS[tool]} ${found}${need ? ` (必要: ${need})` : ""}`.trim(),
        status: check.ok ? "passed" : "failed",
        ...(message ? { message } : {}),
      });
    }
    const passed = tests.filter((t) => t.status === "passed").length;
    return {
      status: passed === tests.length ? "passed" : "failed",
      summary:
        passed === tests.length
          ? "必要な道具がそろっています"
          : `${tests.length} 個中 ${tests.length - passed} 個の道具を確認してください`,
      tests,
    };
  },
};

const DOTNET_MISSING =
  ".NET SDK が見つかりません。教材の手順で .NET SDK を入れてから、VS Code を再起動してください";
const TRX_MAX_BYTES = 10 * 1024 * 1024;

/** 配布した .NET の設定と SDK の版が同じなら、NuGet の準備をやり直さない。 */
async function dotnetFingerprint(root: string, version: string): Promise<string> {
  const hash = createHash("sha256");
  for (const name of DOTNET_PROTECTED_FILES) {
    const file = path.join(root, name);
    hash.update((await exists(file)) ? await readFile(file) : "");
    hash.update("\0");
  }
  hash.update(version);
  return hash.digest("hex");
}

function dotnetVersionProblem(
  output: string,
  requirement: ToolRequirement | undefined,
): string | null {
  if (!requirement) return null;
  const check = checkToolVersion(output, requirement);
  if (check.ok) return null;
  if (check.reason === "unparsable" || check.reason === "missing") {
    return ".NET SDK のバージョンを読み取れませんでした";
  }
  const found = check.version ? formatVersion(check.version) : "";
  const need = describeRequirement(requirement);
  return `.NET SDK の${VERSION_PROBLEM[check.reason]} (${found})。${need} が必要です`;
}

export const dotnetRestoreStep: StepDefinition = {
  id: "deps",
  label: "依存パッケージの準備 (NuGet)",
  async run(ctx) {
    return redactStepOutcome(await runDotnetRestore(ctx), localPaths(ctx));
  },
};

async function runDotnetRestore(ctx: StepContext): Promise<StepOutcome> {
  const dotnet = ctx.dotnet;
  if (!dotnet) return { status: "error", summary: DOTNET_MISSING };
  const versionOut = await ctx.exec({
    file: dotnet,
    args: ["--version"],
    cwd: ctx.root,
    timeoutMs: TIMEOUTS.version,
  });
  if (versionOut.aborted) return { status: "error", summary: "中断しました" };
  const version = versionOut.stdout.trim();
  if (versionOut.spawnError || versionOut.exitCode !== 0 || version.length === 0) {
    return errorOutcome(".NET SDK を起動できませんでした", versionOut);
  }
  ctx.toolVersions.dotnet = version;
  const versionProblem = dotnetVersionProblem(version, ctx.manifest.environment?.dotnet);
  if (versionProblem) return { status: "error", summary: versionProblem };
  if (!(await exists(path.join(ctx.root, DOTNET_PROJECT_FILE)))) {
    return {
      status: "error",
      summary: "Task.csproj がありません。課題の配布ファイルが足りません",
    };
  }
  if (!(await exists(path.join(ctx.root, DOTNET_LOCK_FILE)))) {
    return {
      status: "error",
      summary: "packages.lock.json がありません。課題の配布ファイルが足りません",
    };
  }
  const fingerprint = await dotnetFingerprint(ctx.root, version);
  const marker = stateFile(ctx.root, "deps.json");
  const previous = (await readJson(marker)) as { fingerprint?: string } | undefined;
  if (
    previous?.fingerprint === fingerprint &&
    (await exists(path.join(ctx.root, DOTNET_ASSETS_FILE)))
  ) {
    return { status: "skipped", summary: "準備済みです" };
  }
  // 失敗した restore の印が残ると、壊れた project.assets.json のまま build に進む。
  await rm(marker, { force: true });
  const out = await ctx.exec({
    file: dotnet,
    args: [
      "restore",
      DOTNET_PROJECT_FILE,
      "--locked-mode",
      "--nologo",
      "--disable-build-servers",
      "-nodeReuse:false",
    ],
    cwd: ctx.root,
    timeoutMs: TIMEOUTS.deps,
  });
  const stopped = interrupted(out, "依存パッケージの準備", "error");
  if (stopped) return stopped;
  if (out.exitCode !== 0) {
    const log = `${out.stdout}\n${out.stderr}`;
    return errorOutcome(
      log.includes("NU1004")
        ? "packages.lock.json と Task.csproj の内容が食い違っています。配布したファイルを書き換えていないか確認してください"
        : "依存パッケージ (NuGet) を準備できませんでした。ネットワークの接続を確認してください",
      out,
    );
  }
  await writeStateFile(ctx.root, "deps.json", `${JSON.stringify({ fingerprint }, null, 2)}\n`);
  return { status: "passed", summary: "依存パッケージを準備しました" };
}

const NUGET_CACHE_ERROR = /error (?:NU\d{4}|NETSDK1004|NETSDK1064)/;
const NUGET_CACHE_SUMMARY =
  "依存パッケージの準備が終わっていないか、NuGet のキャッシュから消えています。もう一度「課題を確認する」を実行してください";

/**
 * `dotnet build` の終了コードと出力から手順の結果を決める。
 * `resetDeps` なら、次の確認で NuGet の準備をやり直す (`.stella/deps.json` を消す)。
 */
export function dotnetBuildOutcome(
  out: ProcessOutcome,
  root: string,
  platform: NodeJS.Platform,
  home: string,
): { outcome: StepOutcome; resetDeps: boolean } {
  const paths = { root, home, platform };
  const log = `${out.stdout}\n${out.stderr}`;
  if (out.exitCode === 0) {
    return {
      outcome: redactStepOutcome({ status: "passed", summary: "ビルドできました" }, paths),
      resetDeps: false,
    };
  }
  const compileErrors = parseMsbuildDiagnostics(log, root, platform).filter((finding) =>
    /^CS\d+$/.test(finding.ruleId ?? ""),
  );
  if (compileErrors.length > 0) {
    return {
      outcome: redactStepOutcome(
        {
          status: "failed",
          summary: `コンパイルエラーが ${compileErrors.length} 件あります。エラーの行を直して保存してください`,
          lint: compileErrors.slice(0, COMPILE_FINDINGS),
        },
        paths,
      ),
      resetDeps: false,
    };
  }
  if (NUGET_CACHE_ERROR.test(log)) {
    return {
      outcome: redactStepOutcome(errorOutcome(NUGET_CACHE_SUMMARY, out), paths),
      resetDeps: true,
    };
  }
  return {
    outcome: redactStepOutcome(errorOutcome("ビルドを実行できませんでした", out), paths),
    resetDeps: false,
  };
}

export const dotnetBuildStep: StepDefinition = {
  id: "build",
  label: "ビルド (C#)",
  async run(ctx) {
    const paths = localPaths(ctx);
    const dotnet = ctx.dotnet;
    if (!dotnet) return redactStepOutcome({ status: "error", summary: DOTNET_MISSING }, paths);
    const out = await ctx.exec({
      file: dotnet,
      args: [
        "build",
        DOTNET_PROJECT_FILE,
        "--no-restore",
        // 更新日時が古いファイルに置き換えると、出力が新しいと判断して CoreCompile を飛ばす。
        "--no-incremental",
        "--nologo",
        "--disable-build-servers",
        "-nodeReuse:false",
        "-p:UseSharedCompilation=false",
        "-consoleLoggerParameters:NoSummary",
        ...(ctx.problem ? [`-p:StellaProblem=${ctx.problem.id}`] : []),
      ],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.build,
    });
    const stopped = interrupted(out, "ビルド", "error");
    if (stopped) return redactStepOutcome(stopped, paths);
    const decided = dotnetBuildOutcome(out, ctx.root, ctx.platform, paths.home);
    if (decided.resetDeps) await rm(stateFile(ctx.root, "deps.json"), { force: true });
    return decided.outcome;
  },
};

/** テストのホストが落ちた行だけ。テスト名に "Stack overflow" とあっても当てない。 */
function isHostStackOverflow(output: string): boolean {
  return output.split(/\r?\n/).some((line) => {
    const trimmed = line.trim();
    return /^stack overflow\.?$/i.test(trimmed) || /:\s*stack overflow\.?\s*$/i.test(trimmed);
  });
}

/**
 * `dotnet test` の終了コードと TRX から手順の結果を決める。
 * `tests` が null のときは、TRX が無い、または読めない。
 * `redact` があるときは、要約・ログ・失敗メッセージの絶対パスを外す。
 */
export function dotnetTestOutcome(
  out: ProcessOutcome,
  tests: TestCaseResult[] | null,
  redact?: LocalPaths,
): StepOutcome {
  const finish = (outcome: StepOutcome) => (redact ? redactStepOutcome(outcome, redact) : outcome);
  const output = `${out.stdout}\n${out.stderr}`;
  const readTests = tests && tests.length > 0 ? { tests } : {};
  // 終了コード 0 で通ったテストの名前や出力に、たまたまこの文字がある場合は合格のままにする。
  if (out.exitCode !== 0 && isHostStackOverflow(output)) {
    return finish({
      status: "failed",
      summary:
        "テストの実行中にスタックオーバーフローで止まりました。メソッドが自分自身を呼び続けていないか (終わりの条件があるか) 確認してください",
      logTail: tailLines(output, 20),
      ...readTests,
    });
  }
  if (tests === null) return finish(errorOutcome("テストの結果を読めませんでした", out));
  if (out.exitCode !== 0 && !tests.some((test) => test.status === "failed")) {
    return finish({
      status: "failed",
      summary: "テストの実行が途中で止まりました。出力の最後を確認してください",
      logTail: tailLines(output, 20),
      ...readTests,
    });
  }
  if (out.exitCode === 0 && tests.length === 0) {
    return finish({ status: "error", summary: "テストが見つかりませんでした" });
  }
  const passed = tests.filter((test) => test.status === "passed").length;
  if (out.exitCode === 0 && tests.length > 0 && passed === tests.length) {
    return finish({ status: "passed", summary: `${tests.length} 件すべて通りました`, tests });
  }
  const counted = tests.filter((test) => test.status !== "skipped").length;
  return finish({
    status: "failed",
    summary: `${counted} 件中 ${passed} 件が通りました`,
    tests,
  });
}

export const dotnetTestStep: StepDefinition = {
  id: "test",
  label: "テスト (xUnit)",
  needs: ["build"],
  async run(ctx) {
    const paths = localPaths(ctx);
    const dotnet = ctx.dotnet;
    if (!dotnet) return redactStepOutcome({ status: "error", summary: DOTNET_MISSING }, paths);
    const resultsDir = path.resolve(stateFile(ctx.root, "tmp", "dotnet-test"));
    await rm(resultsDir, { recursive: true, force: true });
    await mkdir(resultsDir, { recursive: true });
    const out = await ctx.exec({
      file: dotnet,
      args: [
        "test",
        DOTNET_PROJECT_FILE,
        "--no-build",
        "--no-restore",
        "--nologo",
        "--disable-build-servers",
        "--logger",
        "trx;LogFileName=results.trx",
        "--results-directory",
        resultsDir,
        ...(ctx.problem ? [`-p:StellaProblem=${ctx.problem.id}`] : []),
      ],
      cwd: ctx.root,
      timeoutMs: TIMEOUTS.test,
    });
    const stopped = interrupted(out, "テスト", "failed");
    if (stopped) return redactStepOutcome(stopped, paths);
    const trxPath = path.join(resultsDir, "results.trx");
    let tests: TestCaseResult[] | null = null;
    try {
      const info = await stat(trxPath);
      if (info.size <= TRX_MAX_BYTES) {
        tests = parseTrxReport(await readFile(trxPath, "utf8"), paths);
      }
    } catch {
      tests = null;
    }
    return dotnetTestOutcome(out, tests, paths);
  },
};

const GIT_MISSING =
  "Git が見つかりません。教材の手順で Git を入れてから、VS Code を再起動してください";

/** `git status --porcelain=v1 -z` の出力から、変更のあるファイル (リポジトリの一番上からのパス)。 */
export function parsePorcelainZ(output: string): Set<string> {
  const changed = new Set<string>();
  const entries = output.split("\0");
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i] ?? "";
    if (entry.length < 4) continue;
    changed.add(entry.slice(3));
    // 名前の変更・複製は、次の項目に元の名前が続く。
    if (entry[0] === "R" || entry[0] === "C") {
      const original = entries[++i];
      if (original) changed.add(original);
    }
  }
  return changed;
}

/**
 * CI と公開 (`ci-deploy`)。テストは受講者の GitHub Actions で動くので、手元では次だけをする (07 §5.5)。
 * 1. 入力された実行の URL と公開先の URL の形を確かめる (GitHub には問い合わせない)。
 * 2. 課題フォルダーがリポジトリの一番上で、提出・配布のファイルとワークフローがすべてコミット
 *    済みであることを確かめ、手元のコミット (`git rev-parse HEAD`) を控える。
 *    提出するファイルが、CI が実行したコミットの中身と同じであるようにするため。
 * Git は固定の引数で起動し、入力された文字列やファイル名を引数に入れない。
 */
export const ciStep: StepDefinition = {
  id: "test",
  label: "CI の実行と公開先",
  async run(ctx) {
    const input = ctx.ci;
    if (!input) {
      return {
        status: "error",
        summary:
          "実行の URL と公開先の URL が入力されていません。もう一度「課題を確認する」を実行してください",
      };
    }
    const problems = [runUrlProblem(input.runUrl), deployUrlProblem(input.deployUrl)].filter(
      (p): p is string => p !== null,
    );
    if (problems.length > 0) return { status: "failed", summary: problems.join("。") };
    const workflow = ctx.manifest.ci?.workflow;
    if (!workflow) {
      return { status: "error", summary: "課題の定義に、確かめるワークフローがありません" };
    }
    // URL は形を確かめたので、コミットが読めなくても控える (講師への相談で講師が開ける)。
    const claim: CiRunClaim = { runUrl: input.runUrl, deployUrl: input.deployUrl };
    ctx.outputs.ci = claim;

    const git = await findExecutable("git", ctx.env, ctx.platform);
    if (!git) return { status: "error", summary: GIT_MISSING };
    const env = { ...ctx.env, GIT_TERMINAL_PROMPT: "0", GIT_OPTIONAL_LOCKS: "0", LC_ALL: "C" };
    const runGit = (args: string[]) =>
      ctx.exec({ file: git, args, cwd: ctx.root, timeoutMs: TIMEOUTS.git, env });

    const top = await runGit(["rev-parse", "--show-prefix"]);
    const topStopped = interrupted(top, "Git", "error");
    if (topStopped) return topStopped;
    if (top.exitCode !== 0) {
      if (/not a git repository/i.test(top.stderr)) {
        return {
          status: "failed",
          summary:
            "課題フォルダーが Git のリポジトリになっていません。教材の手順でリポジトリを作り、コミットして GitHub に push してください",
        };
      }
      return errorOutcome("Git でリポジトリを確かめられませんでした", top);
    }
    if (top.stdout.trim() !== "") {
      return {
        status: "failed",
        summary:
          "課題フォルダーを Git のリポジトリの一番上にしてください。GitHub Actions はリポジトリの一番上の .github/workflows/ だけを読みます",
      };
    }

    const head = await runGit(["rev-parse", "--verify", "--quiet", "HEAD"]);
    const headStopped = interrupted(head, "Git", "error");
    if (headStopped) return headStopped;
    if (head.exitCode !== 0) {
      return {
        status: "failed",
        summary:
          "まだコミットがありません。コミットして GitHub に push し、Actions の実行が通ってから確認してください",
      };
    }
    const commit = head.stdout.trim().toLowerCase();
    if (!COMMIT_SHA.test(commit)) return errorOutcome("手元のコミットを読み取れませんでした", head);
    claim.commit = commit;

    // 確かめるファイル: 提出・配布のファイルと、課題が指定したワークフロー。
    let listed: string[];
    try {
      listed = await listFiles(ctx.root);
    } catch {
      return { status: "error", summary: "課題フォルダーを読めませんでした" };
    }
    if (!listed.includes(workflow)) {
      return {
        status: "failed",
        summary: `ワークフローのファイル (${workflow}) が課題フォルダーにありません`,
        files: [workflow],
      };
    }
    const targets = [
      ...new Set([
        ...ctx.submitFiles,
        ...matchPatterns(listed, ctx.manifest.protected).files,
        workflow,
      ]),
    ];

    // fsmonitor の設定はコマンドを起動しうるので、この確認では使わない。
    const status = await runGit([
      "-c",
      "core.fsmonitor=false",
      "status",
      "--porcelain=v1",
      "-z",
      "--untracked-files=no",
      "--ignore-submodules=all",
    ]);
    const statusStopped = interrupted(status, "Git", "error");
    if (statusStopped) return statusStopped;
    if (status.exitCode !== 0 || status.truncated) {
      return errorOutcome("Git で変更の有無を確かめられませんでした", status);
    }
    const tracked = await runGit(["ls-files", "-z"]);
    const trackedStopped = interrupted(tracked, "Git", "error");
    if (trackedStopped) return trackedStopped;
    if (tracked.exitCode !== 0 || tracked.truncated) {
      return errorOutcome(
        "Git でコミット済みのファイルを確かめられませんでした (node_modules などをコミットしていないか確認してください)",
        tracked,
      );
    }
    const changed = parsePorcelainZ(status.stdout);
    const committed = new Set(tracked.stdout.split("\0").filter(Boolean));
    const uncommitted = targets.filter((f) => changed.has(f) || !committed.has(f)).sort();
    if (uncommitted.length > 0) {
      return {
        status: "failed",
        summary: `コミットしていないファイルが ${uncommitted.length} 件あります。コミットして push し、その実行が通ってから、新しい実行の URL でもう一度確認してください`,
        files: uncommitted,
      };
    }
    return {
      status: "passed",
      summary: `コミット ${commit.slice(0, 7)} と実行・公開先の URL を控えました。提出すると、LMS が GitHub で実行の結果を確かめます`,
    };
  },
};

/** 学習フォルダーの記録を、固定の Git 引数だけで確かめる。 */
export const gitRecordStep: StepDefinition = {
  id: "git",
  label: "Git の記録の確認",
  async run(ctx) {
    const checks = ctx.manifest.git?.checks;
    if (!checks?.length)
      return { status: "error", summary: "課題の定義に git.checks がありません" };
    const git = await findExecutable("git", ctx.env, ctx.platform);
    if (!git) return { status: "error", summary: GIT_MISSING };
    const env = { ...ctx.env, GIT_TERMINAL_PROMPT: "0", GIT_OPTIONAL_LOCKS: "0", LC_ALL: "C" };
    const runGit = (args: string[]) =>
      ctx.exec({
        file: git,
        args,
        cwd: ctx.root,
        timeoutMs: TIMEOUTS.git,
        env,
      });
    const tests: TestCaseResult[] = [];
    for (const check of checks) {
      let problem: string | undefined;
      let name: string;
      // 出力の中断・上限超過・起動の失敗は、学習者の記録の不備と区別する。
      const run = async (args: string[]) => {
        const out = await runGit(args);
        const stopped = interrupted(out, "Git", "error");
        if (stopped) throw stopped;
        if (out.truncated)
          throw {
            status: "error",
            summary: "Git の結果が大きすぎます。記録するファイルを教材の手順で見直してください",
          } satisfies StepOutcome;
        return out;
      };
      try {
        switch (check.type) {
          case "learning-folder-root": {
            name = "学習フォルダーが Git のリポジトリの一番上になっている";
            const out = await run(["rev-parse", "--show-prefix"]);
            if (out.exitCode !== 0)
              problem =
                "学習フォルダーが Git のリポジトリになっていません。教材の手順で学習フォルダーに git init してください";
            else if (out.stdout.trim().split("/").filter(Boolean).length !== 3)
              problem =
                "git init した場所を確かめ、課題フォルダーから 3 つ上の学習フォルダーをリポジトリの一番上にしてください";
            break;
          }
          case "local-identity": {
            name = "学習リポジトリに名前とメールを設定している";
            const user = await run(["config", "--local", "--get", "user.name"]);
            const email = await run(["config", "--local", "--get", "user.email"]);
            if (
              user.exitCode !== 0 ||
              email.exitCode !== 0 ||
              !user.stdout.trim() ||
              !email.stdout.trim()
            )
              problem =
                "教材の手順で、学習フォルダーの Git に名前とメールをローカル設定してください";
            break;
          }
          case "committed": {
            name = "課題のファイルをコミットしている";
            const prefix = await run(["rev-parse", "--show-prefix"]);
            const head = await run(["rev-parse", "--verify", "--quiet", "HEAD"]);
            if (prefix.exitCode !== 0 || head.exitCode !== 0) {
              problem =
                "まだコミットがありません。教材の手順で課題のファイルをコミットしてください";
              break;
            }
            const status = await run([
              "-c",
              "core.fsmonitor=false",
              "status",
              "--porcelain=v1",
              "-z",
              "--untracked-files=no",
              "--ignore-submodules=all",
            ]);
            const tracked = await run(["ls-files", "-z"]);
            if (status.exitCode !== 0 || tracked.exitCode !== 0)
              throw {
                status: "error",
                summary: "Git の記録を読めません。学習フォルダーを開き直してください",
              } satisfies StepOutcome;
            const changed = parsePorcelainZ(status.stdout);
            const files = new Set(tracked.stdout.split("\0").filter(Boolean));
            if (
              check.paths.some((p) => {
                const relative = path.posix.normalize(p);
                return !files.has(relative) || changed.has(`${prefix.stdout.trim()}${relative}`);
              })
            )
              problem =
                "課題のファイルに記録していない変更があります。ファイルを保存してコミットしてください";
            break;
          }
          case "commit-count": {
            name = `課題の変更を ${check.min} 回以上コミットしている`;
            const out = await run(["rev-list", "--count", "HEAD", "--", "."]);
            if (out.exitCode !== 0)
              problem =
                "まだコミットがありません。教材の手順で課題のファイルをコミットしてください";
            else if (!/^\d+$/.test(out.stdout.trim()))
              throw {
                status: "error",
                summary: "コミットの回数を読めません。もう一度確認してください",
              } satisfies StepOutcome;
            else if (Number(out.stdout.trim()) === 0)
              problem = "まだコミットがありません。課題のファイルをコミットしてください";
            else if (Number(out.stdout.trim()) < check.min)
              problem = `課題の変更を ${check.min} 回以上に分けてコミットしてください`;
            break;
          }
          case "ignored": {
            name = `${check.path} が Git の記録から除かれている`;
            const out = await run(["check-ignore", "-q", "--no-index", "--", check.path]);
            if (out.exitCode !== 0)
              problem = `${check.path} を記録しないよう、教材の手順で .gitignore に設定してください`;
            break;
          }
        }
      } catch (outcome) {
        return outcome as StepOutcome;
      }
      tests.push({
        name: check.name ?? name,
        status: problem ? "failed" : "passed",
        ...(problem ? { message: problem } : {}),
      });
    }
    const passed = tests.filter((test) => test.status === "passed").length;
    return {
      status: passed === tests.length ? "passed" : "failed",
      summary: `${tests.length} 件中 ${passed} 件が通りました`,
      tests,
    };
  },
};
