/**
 * 教材の課題を、拡張と同じ固定ランナーで手元で実行して確かめる (`content:check`)。
 *
 * - 解答例: 配布ファイル (または固定した開始点) に解答例を重ねると合格する。
 * - 典型的な誤答 (`private/mutants/`、#39): 解答例にさらに誤答を重ねると、テストで落ちる
 *   (環境の問題で止まるのではなく、受講者のコードの検査として「不合格」になる)。
 */

import { execFile } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { LEARNING_FOLDER_GITIGNORE } from "../../../shared/src/tasks/learning-folder.js";
import type { TaskManifest } from "../../../shared/src/tasks/manifest.js";
import type { RunResult } from "../../../shared/src/tasks/run-result.js";
import { parseGitMutant, type TaskSeed } from "../../src/task-content.js";
import { runTask } from "../../../../apps/vscode/src/runner/run-task.js";
import type { DependencyPool } from "./task-check-pool.js";

export const BUN_RESOURCES_DIR = fileURLToPath(
  new URL("../../../../apps/vscode/resources/tools/bun/", import.meta.url),
);
let toolStorage: string | undefined;

/** 一時的な使用中は待ち、消せなくても検査の結果は変えない。 */
export async function removeTemporary(path: string, remove = rm): Promise<void> {
  try {
    await remove(path, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch (error) {
    const code =
      typeof error === "object" && error !== null && "code" in error ? error.code : "UNKNOWN";
    console.warn(`一時フォルダーを消せませんでした (検査の結果には影響しない): ${path} (${code})`);
  }
}

function sharedToolsForCheck() {
  if (!toolStorage) {
    const dir = mkdtempSync(join(tmpdir(), "stella-content-tools-"));
    process.once("exit", () => {
      try {
        rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
      } catch {
        // 終了時の片付けで検査の結果を変えない。
      }
    });
    toolStorage = dir;
  }
  return { storageDir: toolStorage, bunResourcesDir: BUN_RESOURCES_DIR };
}

/**
 * 課題ではなく検査の環境 (依存の取得・コンテナー) の問題で確かめられなかった。AI の下書きの検査では
 * 下書きの誤りとして直させず、まとまりごと止める (直しの依頼に費用をかけない)。
 */
export class CheckEnvironmentError extends Error {}

/** 配布ファイルに解答例を重ねた一式。 */
function withSolution(task: TaskSeed, distributed: Record<string, string>) {
  const files = { ...distributed };
  for (const [key, value] of Object.entries(task.privateFiles)) {
    if (key.startsWith("solution/")) files[key.slice("solution/".length)] = value;
  }
  for (const path of task.solutionRemoves ?? []) delete files[path];
  return files;
}

/**
 * 実行のしかた。`run` を渡すと、一式 (相対パス → base64) の実行をそれに任せる (AI の下書きは
 * コンテナーの中で動かす。`sandbox-check.ts`)。`env` を渡すと、手元の子プロセスにはその環境変数だけを渡す。
 */
export interface RunCheckOptions {
  env?: NodeJS.ProcessEnv;
  run?: (manifest: TaskManifest, files: Record<string, string>) => Promise<RunResult>;
  /** 手元の検査だけで依存を使い回す。run を渡したときは使わない。 */
  deps?: Pick<DependencyPool, "populate">;
}

/**
 * ツールの実行に要る環境変数 (実行ファイルの場所・ホーム・一時フォルダー・プロキシと証明書・
 * ロケール) だけを残す。API キーなどの秘密は渡さない。AI が書いた下書きのテストや解答例を、
 * 人が読む前に手元で動かすときに使う。認証情報 (`user:pass@`) を含むプロキシの値も渡さない
 * (その環境では依存の取得が通らないので、認証の要らないプロキシで実行する)。
 */
export function scrubbedEnv(base: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  const keep = new Set([
    "PATH",
    "PATHEXT",
    "SYSTEMROOT",
    "COMSPEC",
    "WINDIR",
    "HOME",
    "USERPROFILE",
    "APPDATA",
    "LOCALAPPDATA",
    "TEMP",
    "TMP",
    "TMPDIR",
    "XDG_CACHE_HOME",
    "NPM_CONFIG_CACHE",
    "LANG",
    "LC_ALL",
    "TZ",
    "HTTP_PROXY",
    "HTTPS_PROXY",
    "NO_PROXY",
    "NODE_EXTRA_CA_CERTS",
    "SSL_CERT_FILE",
    "PLAYWRIGHT_BROWSERS_PATH",
    "PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD",
  ]);
  // Windows は名前の大文字小文字を区別しない (Path・SystemRoot など) ので、大文字で比べる。
  return Object.fromEntries(
    Object.entries(base).filter(
      ([name, value]) =>
        keep.has(name.toUpperCase()) &&
        !(name.toUpperCase().endsWith("_PROXY") && hasCredentials(value)),
    ),
  );
}

/** URL に利用者名かパスワードが入っているか。URL として読めない値も渡さない側に倒す。 */
function hasCredentials(value: string | undefined): boolean {
  if (!value) return false;
  try {
    const url = new URL(value.includes("://") ? value : `http://${value}`);
    return url.username !== "" || url.password !== "";
  } catch {
    return value.includes("@");
  }
}

/** 一式を一時フォルダーに書き出し、固定ランナーで実行する。 */
async function runFiles(
  task: TaskSeed,
  files: Record<string, string>,
  options: RunCheckOptions = {},
  mutant: GitMutant = {},
): Promise<RunResult> {
  if (options.run) return options.run(task.bundle.manifest, files);
  const temporary = await mkdtemp(join(tmpdir(), "stella-solution-"));
  try {
    const isGit = task.bundle.manifest.runner === "git-record";
    const learning = join(temporary, "web-training");
    const parts = task.definition.id.split("/");
    if (isGit && (parts.length !== 3 || parts.some((p) => !/^[a-z0-9][a-z0-9._-]*$/.test(p))))
      throw new Error(
        `git-record: 課題 ID はステージ/単元/課題の形が必要です: ${task.definition.id}`,
      );
    const root = isGit ? join(learning, ...parts) : temporary;
    await mkdir(root, { recursive: true });
    for (const [key, value] of Object.entries(files)) {
      await mkdir(dirname(join(root, key)), { recursive: true });
      await writeFile(join(root, key), Buffer.from(value, "base64"));
    }
    const env = isGit ? gitCheckEnv(options.env ?? process.env) : options.env;
    if (isGit) await prepareGit(task, learning, root, env as NodeJS.ProcessEnv, mutant);
    const context = {
      manifest: task.bundle.manifest,
      ...(task.bundle.manifest.toolchain === 2 && task.bundle.manifest.checks.format
        ? { sharedTools: sharedToolsForCheck() }
        : {}),
      ...(env ? { env } : {}),
    };
    await options.deps?.populate(root, files, context);
    return await runTask({
      root,
      manifestSha256: "",
      ...context,
    });
  } finally {
    await removeTemporary(temporary);
  }
}

type GitMutant = ReturnType<typeof parseGitMutant>;

/** Git の宛先や設定の注入も引き継がず、準備と runner の両方で同じ環境を使う。 */
function gitCheckEnv(base: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  return {
    ...Object.fromEntries(
      Object.entries(base).filter(([key]) => !key.toUpperCase().startsWith("GIT_")),
    ),
    GIT_CONFIG_GLOBAL: process.platform === "win32" ? "NUL" : "/dev/null",
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_AUTHOR_NAME: "STELLA Check",
    GIT_AUTHOR_EMAIL: "check@example.invalid",
    GIT_COMMITTER_NAME: "STELLA Check",
    GIT_COMMITTER_EMAIL: "check@example.invalid",
  };
}

async function prepareGit(
  task: TaskSeed,
  learning: string,
  root: string,
  env: NodeJS.ProcessEnv,
  mutant: GitMutant,
): Promise<void> {
  const exec = promisify(execFile);
  const git = (args: string[]) =>
    exec("git", ["-c", "core.hooksPath=", "-c", "commit.gpgSign=false", ...args], {
      cwd: learning,
      env,
      timeout: 30_000,
    });
  // 空のテンプレートを指定し、システムのテンプレートにある hooks も持ち込まない。
  await git(["init", "--template=", "--quiet"]);
  if (!mutant.skipIdentity) {
    await git(["config", "--local", "user.name", "STELLA Check"]);
    await git(["config", "--local", "user.email", "check@example.invalid"]);
  }
  if (!mutant.skipGitignore)
    await writeFile(join(learning, ".gitignore"), LEARNING_FOLDER_GITIGNORE);
  if (mutant.skipCommit) return;
  const count = Math.max(
    1,
    ...(task.bundle.manifest.git?.checks ?? []).map((c) => (c.type === "commit-count" ? c.min : 1)),
  );
  for (let n = 1; n <= count; n++) {
    if (n > 1) await writeFile(join(root, `.stella-check-${n}`), "check\n");
    await git(["add", "-A"]);
    await git(["commit", "-m", "check", "--quiet"]);
  }
}

function gitMutant(files: Record<string, string>): GitMutant {
  const encoded = files[".stella-mutant.json"];
  if (encoded === undefined) return {};
  return parseGitMutant(JSON.parse(Buffer.from(encoded, "base64").toString("utf8")));
}

function checkDiagnose(task: TaskSeed): void {
  const manifest = task.bundle.manifest;
  // readEnvironment が environments/ の実在と要件の形を検証してから、この版付き ID を写す。
  const id = task.definition.environment;
  if (manifest.submit.files.length !== 0)
    throw new Error(`${task.definition.id}: env-diagnose の submit.files は空にしてください`);
  if (
    !id ||
    !manifest.environment?.id?.startsWith(`${id}@`) ||
    ![manifest.environment.node, manifest.environment.npm, manifest.environment.git].some(Boolean)
  )
    throw new Error(
      `${task.definition.id}: env-diagnose は environments/ の node / npm / git の要件が必要です`,
    );
  if (Object.keys(task.mutants ?? {}).length)
    throw new Error(`${task.definition.id}: env-diagnose に誤答は置けません`);
}

const stepsOf = (result: Awaited<ReturnType<typeof runFiles>>) =>
  result.steps.map((s) => `${s.label}: ${s.summary}`).join("\n");

/** 配布ファイルに解答例を重ね、拡張と同じ固定ランナーで合格するか確かめる。 */
export async function solutionPasses(
  task: TaskSeed,
  distributed: Record<string, string>,
  label: string,
  options: RunCheckOptions = {},
): Promise<void> {
  if (task.bundle.manifest.runner === "env-diagnose") {
    checkDiagnose(task);
    return;
  }
  const files = withSolution(task, distributed);
  // CI と公開の課題は受講者の GitHub Actions で動くので、手元ではワークフローのファイルが
  // そろうことだけを確かめる (拡張の手順は実行の URL とコミットを控えるだけ。07 §5.5)。
  if (task.bundle.manifest.runner === "ci-deploy") {
    const workflow = task.bundle.manifest.ci?.workflow;
    if (!workflow || !(workflow in files))
      throw new Error(
        `${task.definition.id}: ${label}に解答例を重ねても、ワークフロー ${workflow ?? "(指定なし)"} がありません`,
      );
    return;
  }
  const result = await runFiles(task, files, options);
  if (result.outcome !== "passed")
    throw new Error(
      `${task.definition.id}: ${label}に解答例を重ねても手元の検査に通りません\n${stepsOf(result)}`,
    );
}

/**
 * 典型的な誤答 (`private/mutants/<名前>/`) を解答例に重ね、どれも手元の検査で落ちることを確かめる。
 * 確かめた誤答の数を返す。合格してしまう誤答は、テストがその誤りを見逃している。環境の問題で
 * 止まった (`error`) 誤答も、テストで落ちたとは言えないので通さない。
 */
export async function mutantsFail(task: TaskSeed, options: RunCheckOptions = {}): Promise<number> {
  if (task.bundle.manifest.runner === "env-diagnose") {
    checkDiagnose(task);
    return 0;
  }
  const mutants = Object.entries(task.mutants ?? {});
  for (const [name, mutant] of mutants) {
    const files = { ...withSolution(task, task.bundle.files), ...mutant };
    for (const path of task.mutantRemoves?.[name] ?? []) delete files[path];
    const setup = task.bundle.manifest.runner === "git-record" ? gitMutant(mutant) : {};
    if (task.bundle.manifest.runner === "git-record") delete files[".stella-mutant.json"];
    const result = await runFiles(task, files, options, setup);
    if (result.outcome !== "failed")
      throw new Error(
        `${task.definition.id}: 誤答 ${name} を解答例に重ねても、手元の検査で落ちません (${result.outcome})。テストか検査を足してください\n${stepsOf(result)}`,
      );
  }
  return mutants.length;
}
