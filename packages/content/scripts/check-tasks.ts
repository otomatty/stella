/**
 * 課題の解答例と誤答を検査する。引数なしで全件を調べる。
 * --stage <slug> は指定ステージ、--changed [<基準>] は差分のあるステージを調べる。
 * TASK_CHECK_NO_CACHE=1 はキャッシュの読み書きと削除を止める。
 * TASK_CHECK_CONCURRENCY=<数> は同時実行数を正の整数で指定する。
 * キャッシュは .task-check-cache/ に置く。
 * 絞り込みのない全件の検査が通ったときだけ、使わなかった鍵を消す。
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildContentManifest } from "../src/manifest.js";
import { parsePublicTaskBundle } from "../../shared/src/tasks/catalog.js";
import {
  directoryFingerprint,
  taskCheckCacheInput,
  taskCheckCacheKey,
} from "./lib/task-check-cache.js";
import { chapterPractice, courseProgressionIssues } from "./lib/devlab-progression.js";
import { sqlProgressionIssues } from "./lib/sql-progression.js";
import { taskCheckChangedStages } from "./lib/task-check-changed.js";
import { DependencyPool, runTaskChecks, taskCheckConcurrency } from "./lib/task-check-pool.js";
import { BUN_RESOURCES_DIR, mutantsFail, solutionPasses } from "./lib/task-run-check.js";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const args = process.argv.slice(2);
let stage: string | undefined;
let changed = false;
let base: string | undefined;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--stage") {
    stage = args[++i];
    if (!stage || stage.startsWith("--")) throw new Error("--stage にステージの slug が必要です");
  } else if (args[i] === "--changed") {
    changed = true;
    const next = args[i + 1];
    if (next !== undefined && next !== "--stage" && next !== "--changed") {
      if (next.startsWith("-")) throw new Error("--changed の基準は - で始めない");
      base = next;
      i++;
    }
  } else {
    throw new Error(`不明な引数です: ${args[i]}`);
  }
}
if (stage && changed) throw new Error("--stage と --changed は同時に指定できない");
const concurrency = taskCheckConcurrency(process.env.TASK_CHECK_CONCURRENCY);

/** Git の出力は NUL で区切り、空白や引用符を含むパスもそのまま扱う。 */
function changedStages(): Set<string> | undefined {
  const git = (argv: string[]) =>
    execFileSync("git", argv, {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  let reference = base;
  if (reference === undefined) {
    try {
      git(["rev-parse", "--verify", "--quiet", "origin/main^{commit}"]);
      reference = "origin/main";
    } catch {
      reference = "main";
    }
  }
  const mergeBase = git(["merge-base", "HEAD", reference]).trim();
  const paths = [
    ...git(["diff", "--name-only", "-z", mergeBase, "--"]).split("\0"),
    ...git(["ls-files", "--others", "--exclude-standard", "-z"]).split("\0"),
  ].filter(Boolean);
  const stages = taskCheckChangedStages(paths);
  if (stages === undefined) {
    console.log("検査の道具や共通の入力に変更があるため、全ステージの課題を検査する");
  }
  return stages;
}

const changedStageIds = changed ? changedStages() : undefined;

const { tasks, codingRules } = buildContentManifest();
// 前のQの変更も後続に影響する。実行結果のキャッシュや --changed より先に全章を突き合わせる。
const progression = courseProgressionIssues(chapterPractice(tasks));
if (progression.length)
  throw new Error(["開発ラボGの演習を見直してください", ...progression].join("\n"));
const sqlIssues = await sqlProgressionIssues(tasks);
if (sqlIssues.length) throw new Error(["SQL実践の演習を見直してください", ...sqlIssues].join("\n"));
// コーディング規則の正本 (07 §6.4.1)。課題が指す規則の存在・範囲・導入済みかは
// buildContentManifest が確かめる。正本そのものが無いことはここで止める。
if (!codingRules.some((rule) => rule.scope === "common"))
  throw new Error("packages/content/coding-rules.md (共通のコーディング規則) がありません");
console.log(
  `コーディング規則: 共通 ${codingRules.filter((r) => r.scope === "common").length} 件・ステージ ${
    codingRules.filter((r) => r.scope !== "common").length
  } 件`,
);
const selected = tasks.filter(
  (task) =>
    (!stage || task.stageId === stage) && (!changedStageIds || changedStageIds.has(task.stageId)),
);
if (stage && selected.length === 0) throw new Error(`ステージの課題がありません: ${stage}`);
if (changed && selected.length === 0) {
  console.log("変更したステージに課題はありません");
  process.exit(0);
}

const noCache = process.env.TASK_CHECK_NO_CACHE === "1";
const cacheDir = join(repoRoot, ".task-check-cache");
let nodeVersion = "";
try {
  nodeVersion = execFileSync("node", ["--version"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
} catch {
  // PATH に Node.js が無いときは、課題の実行が従来のエラーを報告する。
}
const toolFingerprint = createHash("sha256")
  .update(
    directoryFingerprint([
      { root: join(repoRoot, "apps/vscode/src/runner"), base: repoRoot },
      { root: BUN_RESOURCES_DIR, base: repoRoot },
      { root: join(repoRoot, "packages/content/templates/runners"), base: repoRoot },
      { root: join(repoRoot, "packages/shared/src/tasks"), base: repoRoot },
      { root: join(repoRoot, "packages/shared/src/tasks/style-syntax.ts"), base: repoRoot },
      { root: join(repoRoot, "packages/content/scripts/lib/task-run-check.ts"), base: repoRoot },
      { root: join(repoRoot, "packages/content/scripts/lib/task-check-pool.ts"), base: repoRoot },
    ]),
  )
  .update("\0")
  .update(nodeVersion)
  .digest("hex");

for (const task of selected) {
  // 公開境界は毎回見る。キャッシュが飛ばすのは解答例と誤答の実行だけ。
  parsePublicTaskBundle(task.bundle);
}
const cacheKeys = new Set<string>();
const deps = new DependencyPool();
try {
  await runTaskChecks(
    selected,
    concurrency,
    async (task) => {
      const cacheKey = taskCheckCacheKey(taskCheckCacheInput(task, toolFingerprint));
      cacheKeys.add(cacheKey);
      const cacheFile = join(cacheDir, cacheKey);
      const label = `課題: ${task.definition.id}`;
      if (!noCache && existsSync(cacheFile)) {
        return `${label} — キャッシュ (解答例と誤答の実行を飛ばしました)`;
      }
      await solutionPasses(task, task.bundle.files, "配布ファイル", { deps });
      // 固定した開始点からも解答例が通ることを確かめる。
      // 典型的な誤答 がテストで落ちること。
      const mutants = await mutantsFail(task, { deps });
      if (!noCache) {
        mkdirSync(cacheDir, { recursive: true });
        writeFileSync(cacheFile, "");
      }
      return `${label} — 解答例合格・private の配布なし${mutants > 0 ? `・誤答 ${mutants} 件が不合格` : ""}`;
    },
    (line) => console.log(line),
  );
} finally {
  await deps.dispose();
}
// 絞り込みのない全件成功時だけ、今回使わなかった古い鍵を消す。
if (!stage && !changed && !noCache && existsSync(cacheDir)) {
  for (const entry of readdirSync(cacheDir, { withFileTypes: true })) {
    if (entry.isFile() && !cacheKeys.has(entry.name)) unlinkSync(join(cacheDir, entry.name));
  }
}
console.log(`${stage ? `${stage} の` : ""}新形式の課題: ${selected.length} 件`);
