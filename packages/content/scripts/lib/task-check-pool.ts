import { createHash } from "node:crypto";
import { rmSync } from "node:fs";
import { cp, mkdir, mkdtemp, stat, writeFile } from "node:fs/promises";
import { availableParallelism, tmpdir } from "node:os";
import { join } from "node:path";
import { buildPlan } from "../../../../apps/vscode/src/runner/plans.js";
import { prepareTaskDependencies } from "../../../../apps/vscode/src/runner/run-task.js";
import { depsStep } from "../../../../apps/vscode/src/runner/steps.js";
import type { TaskManifest } from "../../../shared/src/tasks/manifest.js";
import { removeTemporary } from "./task-run-check.js";

export function taskCheckConcurrency(value: string | undefined): number {
  if (value === undefined) return availableParallelism();
  const count = Number(value);
  if (!/^[0-9]+$/.test(value) || !Number.isSafeInteger(count) || count < 1)
    throw new Error("TASK_CHECK_CONCURRENCY は正の整数で指定する");
  return count;
}

type Result<T> = { ok: true; value: T } | { ok: false; error: unknown };

/** 失敗したら追加を止め、実行中の片付けを待ってから入力順で最初の失敗を投げる。 */
export async function runTaskChecks<T, R>(
  items: readonly T[],
  concurrency: number,
  run: (item: T) => Promise<R>,
  onResult: (value: R) => void = () => undefined,
): Promise<R[]> {
  if (!Number.isSafeInteger(concurrency) || concurrency < 1)
    throw new Error("同時実行数は正の整数で指定する");
  const pending = items.map((item, index) => ({ item, index }));
  const results: (Result<R> | undefined)[] = new Array(items.length);
  let next = 0;
  let emitted = 0;
  let stopped = false;
  const flush = () => {
    while (emitted < results.length) {
      const result = results[emitted];
      if (!result?.ok) break;
      onResult(result.value);
      emitted++;
    }
  };
  const worker = async () => {
    while (!stopped) {
      const entry = pending[next++];
      if (!entry) return;
      try {
        results[entry.index] = { ok: true, value: await run(entry.item) };
        if (!stopped) flush();
      } catch (error) {
        results[entry.index] = { ok: false, error };
        stopped = true;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
  flush();
  const values: R[] = [];
  for (const result of results) {
    if (!result) break;
    if (!result.ok) throw result.error;
    values.push(result.value);
  }
  return values;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** npm ci の入力が package.json と lockfile だけで決まる課題に限る。 */
export function dependencyPoolKey(
  manifest: TaskManifest,
  files: Record<string, string>,
): string | undefined {
  if (!buildPlan(manifest).includes(depsStep)) return undefined;
  const pkg = files["package.json"];
  const lock = files["package-lock.json"];
  if (
    pkg === undefined ||
    lock === undefined ||
    Object.keys(files).some((name) => name === ".npmrc" || name.endsWith("/.npmrc")) ||
    files["npm-shrinkwrap.json"] !== undefined
  )
    return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(pkg, "base64").toString("utf8"));
  } catch {
    return undefined;
  }
  if (!isRecord(parsed) || "workspaces" in parsed) return undefined;
  if (parsed.scripts !== undefined) {
    if (!isRecord(parsed.scripts)) return undefined;
    for (const hook of [
      "preinstall",
      "install",
      "postinstall",
      "prepare",
      "preprepare",
      "postprepare",
    ])
      if (hook in parsed.scripts) return undefined;
  }
  for (const field of [
    "dependencies",
    "devDependencies",
    "optionalDependencies",
    "peerDependencies",
  ]) {
    const dependencies = parsed[field];
    if (dependencies === undefined) continue;
    if (!isRecord(dependencies)) return undefined;
    if (
      Object.values(dependencies).some(
        (value) => typeof value !== "string" || /^(file:|link:|workspace:)/.test(value),
      )
    )
      return undefined;
  }
  return createHash("sha256")
    .update(Buffer.from(pkg, "base64"))
    .update("\0")
    .update(Buffer.from(lock, "base64"))
    .digest("hex");
}

type PrepareOptions = Parameters<typeof prepareTaskDependencies>[0];
type PoolContext = Pick<PrepareOptions, "manifest" | "env" | "sharedTools">;

/**
 * npm ci は lockfile どおりに入れる。除外条件の外では同じ組から同じ node_modules ができる。
 * 組ごとに拡張の prepareTaskDependencies を一度通し、課題ごとの実行は拡張で二回目以降に
 * 確認するときと同じ「準備済み」の道を通る。書き込みが混ざらないよう、リンク共有せず複製する。
 */
export class DependencyPool {
  private readonly entries = new Map<string, Promise<string | undefined>>();
  private readonly roots = new Set<string>();
  private readonly cleanup = () => {
    for (const root of this.roots) {
      try {
        rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
      } catch {
        // 消せないフォルダーがあっても、残りの片付けを続ける。
      }
    }
  };

  constructor(private readonly prepare = prepareTaskDependencies) {
    process.once("exit", this.cleanup);
  }

  async populate(root: string, files: Record<string, string>, context: PoolContext): Promise<void> {
    const key = dependencyPoolKey(context.manifest, files);
    if (key === undefined) return;
    let entry = this.entries.get(key);
    if (!entry) {
      entry = this.create(files, context);
      this.entries.set(key, entry);
    }
    const prepared = await entry;
    if (!prepared) return;
    await cp(join(prepared, "node_modules"), join(root, "node_modules"), {
      recursive: true,
      verbatimSymlinks: true,
    });
    await mkdir(join(root, ".stella"), { recursive: true });
    await cp(join(prepared, ".stella/deps.json"), join(root, ".stella/deps.json"));
  }

  private async create(files: Record<string, string>, context: PoolContext) {
    try {
      const root = await mkdtemp(join(tmpdir(), "stella-deps-pool-"));
      this.roots.add(root);
      for (const name of ["package.json", "package-lock.json"]) {
        const encoded = files[name];
        if (encoded === undefined) return undefined;
        await writeFile(join(root, name), Buffer.from(encoded, "base64"));
      }
      const steps = await this.prepare({ root, ...context });
      if (steps.some((step) => step.status === "error" || step.status === "failed"))
        return undefined;
      if (!(await stat(join(root, "node_modules"))).isDirectory()) return undefined;
      if (!(await stat(join(root, ".stella/deps.json"))).isFile()) return undefined;
      return root;
    } catch {
      // 失敗も覚える。課題自身の runTask に準備させ、従来のエラーを報告する。
      return undefined;
    }
  }

  async dispose(): Promise<void> {
    await Promise.all(this.entries.values());
    for (const root of this.roots) await removeTemporary(root);
    this.roots.clear();
    this.entries.clear();
    process.removeListener("exit", this.cleanup);
  }
}
