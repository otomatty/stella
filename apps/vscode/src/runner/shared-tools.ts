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
import { readFileInRoot, resolveFileInRoot } from "./files.js";
import type { ProcessOutcome } from "./process.js";
import { type StepContext, TIMEOUTS } from "./steps.js";

export interface SharedToolsPaths {
  storageDir: string;
  bunResourcesDir: string;
}

type InstallContext = Pick<StepContext, "env" | "exec" | "npm" | "platform">;

const MARKER = "lock.sha256";
const pendingBun = new Map<string, Promise<string | null>>();
const pendingTsgolint = new Map<string, Promise<string>>();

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
  if (resolved !== dir) throw new Error("道具の保存先がリンクされています");
  return resolved;
}

async function executableFile(dir: string, source: string): Promise<string> {
  const file = await realpath(path.join(dir, source));
  const relative = path.relative(dir, file);
  if (
    !relative ||
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  )
    throw new Error("道具が保存領域の外を指しています");
  if (!(await stat(file)).isFile()) throw new Error("道具が通常のファイルではありません");
  return file;
}

async function findBun(
  dir: string,
  candidates: readonly string[],
  version: string,
  exec: InstallContext["exec"],
): Promise<string | null> {
  for (const candidate of candidates) {
    const source = `node_modules/@oven/bun-${candidate}`;
    const file = await executableFile(dir, source).catch((error: unknown) => {
      if (missing(error)) return null;
      throw error;
    });
    if (!file) continue;
    const out = await exec({ file, args: ["--version"], cwd: dir, timeoutMs: TIMEOUTS.version });
    if (succeeded(out) && out.stdout.trim() === version) return file;
  }
  return null;
}

async function installSharedTool(
  storageDir: string,
  resourcesDir: string,
  name: string,
  dependency: string,
  ctx: InstallContext,
  findBinary: (dir: string, version: string) => Promise<string | null>,
): Promise<string> {
  const [pkg, lock] = await Promise.all([
    readFile(path.join(resourcesDir, "package.json")),
    readFile(path.join(resourcesDir, "package-lock.json")),
  ]);
  const version: unknown = JSON.parse(pkg.toString()).dependencies?.[dependency];
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version))
    throw new Error("配布された道具のバージョンを確認できません");
  const hash = createHash("sha256").update(lock).digest("hex");

  await mkdir(storageDir, { recursive: true });
  if (!(await lstat(storageDir)).isDirectory())
    throw new Error("拡張の保存先が通常のフォルダーではありません");
  const storage = await realpath(storageDir);
  const tools = path.join(storage, "tools");
  await mkdir(tools, { recursive: true });
  await insideDir(tools);
  const versionDir = path.join(tools, `${name}-${version}`);
  await mkdir(versionDir, { recursive: true });
  await insideDir(versionDir);
  // ロックファイルごとに公開先を固定する。別の定義の準備や実行を妨げない。
  const dest = path.join(versionDir, hash);

  const requireBinary = async (dir: string): Promise<string> => {
    const binary = await findBinary(dir, version);
    if (!binary) throw new Error("道具の実行ファイルを確認できません");
    return binary;
  };
  const installed = async (): Promise<string> => {
    await insideDir(dest);
    const marker = await readFileInRoot(dest, MARKER, hash.length);
    if (marker.toString() !== hash) throw new Error("保存済みの道具の版を確認できません");
    return requireBinary(dest);
  };

  const exists = await insideDir(dest).then(
    () => true,
    (error: unknown) => {
      if (missing(error)) return false;
      throw error;
    },
  );
  if (exists) return installed();
  if (!ctx.npm) throw new Error("npm が見つかりません。Node.js のインストールを確認してください");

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
    if (!succeeded(out)) {
      if (out.timedOut) throw new Error("npm ci が時間内に終わりませんでした");
      if (out.spawnError) throw new Error(`npm を起動できませんでした (${out.spawnError})`);
      throw new Error(`npm ci が失敗しました (終了コード ${out.exitCode ?? "不明"})`);
    }
    const source = await requireBinary(temporary);
    await writeFile(path.join(temporary, MARKER), hash);

    try {
      await rename(temporary, dest);
    } catch (error) {
      // 別のウィンドウが先に公開したときは、そちらの準備済みの道具を使う。
      const winner = await installed().catch(() => null);
      if (winner) return winner;
      throw error;
    }
    await insideDir(dest);
    return executableFile(dest, path.relative(temporary, source));
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

function sharePreparation<T>(
  pending: Map<string, Promise<T>>,
  key: string,
  prepare: () => Promise<T>,
): Promise<T> {
  const active = pending.get(key);
  if (active) return active;
  const result = prepare().finally(() => pending.delete(key));
  pending.set(key, result);
  return result;
}

/** 同じ拡張ホストで進行中の準備を、課題を開く処理と整形の手順で共有する。 */
export function prepareSharedBun(
  paths: SharedToolsPaths,
  ctx: InstallContext,
  arch: string = process.arch,
): Promise<string | null> {
  const candidates = bunCandidates(ctx.platform, arch);
  if (candidates.length === 0) return Promise.resolve(null);
  const key = JSON.stringify([paths.storageDir, paths.bunResourcesDir, ctx.platform, arch]);
  return sharePreparation(pendingBun, key, () =>
    installSharedTool(paths.storageDir, paths.bunResourcesDir, "bun", "bun", ctx, (dir, version) =>
      findBun(dir, candidates, version, ctx.exec),
    ).catch(() => null),
  );
}

export function prepareSharedTsgolint(
  paths: { storageDir: string; tsgolintResourcesDir: string },
  ctx: InstallContext,
  arch: string = process.arch,
): Promise<string> {
  const { platform } = ctx;
  if (!["darwin", "linux", "win32"].includes(platform) || (arch !== "arm64" && arch !== "x64"))
    return Promise.reject(new Error("この OS と CPU の組み合わせに対応していません"));

  const { storageDir, tsgolintResourcesDir } = paths;
  const key = JSON.stringify([storageDir, tsgolintResourcesDir, platform, arch]);
  const binary = platform === "win32" ? "tsgolint.exe" : "tsgolint";
  const source = `node_modules/@oxlint-tsgolint/${platform}-${arch}/${binary}`;
  return sharePreparation(pendingTsgolint, key, () =>
    installSharedTool(
      storageDir,
      tsgolintResourcesDir,
      "tsgolint",
      "oxlint-tsgolint",
      ctx,
      async (dir) => {
        try {
          const file = await resolveFileInRoot(dir, source);
          if ((await realpath(file)) !== file)
            throw new Error("tsgolint の実行ファイルのパスにリンクが含まれています");
          return file;
        } catch (error) {
          if (missing(error)) return null;
          throw error;
        }
      },
    ),
  );
}
