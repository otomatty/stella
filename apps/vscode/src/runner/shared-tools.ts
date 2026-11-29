import { createHash } from "node:crypto";
import {
  lstat,
  mkdir,
  mkdtemp,
  readFile,
  realpath,
  rename,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { readFileInRoot } from "./files.js";
import type { ProcessOutcome } from "./process.js";
import { type StepContext, TIMEOUTS } from "./steps.js";

export interface SharedToolsPaths {
  storageDir: string;
  bunResourcesDir: string;
}

type BunContext = Pick<StepContext, "env" | "exec" | "npm" | "platform">;

const MARKER = "lock.sha256";
const pending = new Map<string, Promise<string | null>>();

function missing(error: unknown): boolean {
  return (error as NodeJS.ErrnoException).code === "ENOENT";
}

function succeeded(out: ProcessOutcome): boolean {
  return out.exitCode === 0 && !out.aborted && !out.timedOut && !out.spawnError;
}

function bunCandidates(platform: NodeJS.Platform, arch: string): string[] {
  const cpu = arch === "arm64" ? "aarch64" : arch === "x64" ? "x64" : null;
  if (!cpu) return [];
  switch (platform) {
    case "linux":
      return [`linux-${cpu}/bin/bun`, `linux-${cpu}-musl/bin/bun`];
    case "win32":
      return [`windows-${cpu}/bin/bun.exe`];
    case "darwin":
    case "freebsd":
      return [`${platform}-${cpu}/bin/bun`];
    default:
      return [];
  }
}

async function insideDir(dir: string): Promise<string> {
  const resolved = await realpath(dir);
  if (resolved !== dir) throw new Error("整形の道具の保存先がリンクされています");
  return resolved;
}

async function bunFile(dir: string, source: string): Promise<string> {
  const file = await realpath(path.join(dir, source));
  const relative = path.relative(dir, file);
  if (
    !relative ||
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  )
    throw new Error("整形の道具が保存領域の外を指しています");
  if (!(await stat(file)).isFile()) throw new Error("整形の道具が通常のファイルではありません");
  return file;
}

async function findBun(
  dir: string,
  candidates: readonly string[],
  version: string,
  exec: BunContext["exec"],
): Promise<string | null> {
  for (const candidate of candidates) {
    const source = `node_modules/@oven/bun-${candidate}`;
    const file = await bunFile(dir, source).catch((error: unknown) => {
      if (missing(error)) return null;
      throw error;
    });
    if (!file) continue;
    const out = await exec({ file, args: ["--version"], cwd: dir, timeoutMs: TIMEOUTS.version });
    if (succeeded(out) && out.stdout.trim() === version) return file;
  }
  return null;
}

async function installBun(
  paths: SharedToolsPaths,
  ctx: BunContext,
  candidates: readonly string[],
): Promise<string | null> {
  const [pkg, lock] = await Promise.all([
    readFile(path.join(paths.bunResourcesDir, "package.json")),
    readFile(path.join(paths.bunResourcesDir, "package-lock.json")),
  ]);
  const version: unknown = JSON.parse(pkg.toString()).dependencies?.bun;
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return null;
  const hash = createHash("sha256").update(lock).digest("hex");

  await mkdir(paths.storageDir, { recursive: true });
  if (!(await lstat(paths.storageDir)).isDirectory()) return null;
  const storage = await realpath(paths.storageDir);
  const tools = path.join(storage, "tools");
  await mkdir(tools, { recursive: true });
  await insideDir(tools);
  const versionDir = path.join(tools, `bun-${version}`);
  await mkdir(versionDir, { recursive: true });
  await insideDir(versionDir);
  // ロックファイルごとに公開先を固定する。別の定義の準備や実行を妨げない。
  const dest = path.join(versionDir, hash);

  const installed = async (): Promise<string | null> => {
    await insideDir(dest);
    const marker = await readFileInRoot(dest, MARKER, hash.length);
    if (marker.toString() !== hash) return null;
    return findBun(dest, candidates, version, ctx.exec);
  };

  const exists = await insideDir(dest).then(
    () => true,
    (error: unknown) => {
      if (missing(error)) return false;
      throw error;
    },
  );
  if (exists) return installed();
  if (!ctx.npm) return null;

  const temporary = await mkdtemp(path.join(versionDir, ".install-"));
  try {
    await Promise.all([
      writeFile(path.join(temporary, "package.json"), pkg),
      writeFile(path.join(temporary, "package-lock.json"), lock),
    ]);
    const out = await ctx.exec({
      file: ctx.npm.file,
      args: [
        ...ctx.npm.prefixArgs,
        "ci",
        "--ignore-scripts",
        "--no-audit",
        "--no-fund",
        "--loglevel=error",
      ],
      cwd: temporary,
      env: { ...ctx.env, npm_config_global: "false", npm_config_include: "optional" },
      timeoutMs: TIMEOUTS.deps,
    });
    if (!succeeded(out)) return null;
    const source = await findBun(temporary, candidates, version, ctx.exec);
    if (!source) return null;
    await writeFile(path.join(temporary, MARKER), hash);

    try {
      await rename(temporary, dest);
    } catch (error) {
      // 別のウィンドウが先に公開したときは、そちらの準備済みの道具を使う。
      const winner = await installed().catch(() => null);
      if (winner) return winner;
      throw error;
    }
    return bunFile(dest, path.relative(temporary, source));
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

/** 同じ拡張ホストで進行中の準備を、課題を開く処理と整形の手順で共有する。 */
export function prepareSharedBun(
  paths: SharedToolsPaths,
  ctx: BunContext,
  arch: string = process.arch,
): Promise<string | null> {
  const candidates = bunCandidates(ctx.platform, arch);
  if (candidates.length === 0) return Promise.resolve(null);
  const key = JSON.stringify([paths.storageDir, paths.bunResourcesDir, ctx.platform, arch]);
  const active = pending.get(key);
  if (active) return active;
  const prepare = installBun(paths, ctx, candidates)
    .catch(() => null)
    .finally(() => pending.delete(key));
  pending.set(key, prepare);
  return prepare;
}
