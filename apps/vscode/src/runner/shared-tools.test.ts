import { createHash } from "node:crypto";
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  realpath,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ProcessOutcome } from "./process.js";
import { prepareSharedBun, prepareSharedTsgolint } from "./shared-tools.js";
import type { StepContext } from "./steps.js";

const resources = fileURLToPath(new URL("../../resources/tools/bun/", import.meta.url));
const roots: string[] = [];
const npm = { file: "node", prefixArgs: ["/npm-cli.js"] };

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

async function setup(platform: NodeJS.Platform = "linux") {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "stella-shared-tools-")));
  roots.push(root);
  const lock = await readFile(path.join(resources, "package-lock.json"));
  const hash = createHash("sha256").update(lock).digest("hex");
  const storageDir = path.join(root, "storage");
  const versionDir = path.join(storageDir, "tools", "bun-1.4.4");
  const dest = path.join(versionDir, hash);
  const exec = vi.fn<StepContext["exec"]>();
  return {
    root,
    lock,
    hash,
    dest,
    versionDir,
    exec,
    paths: { storageDir, bunResourcesDir: resources },
    ctx: { platform, npm, exec, env: {} },
  };
}

function outcome(overrides: Partial<ProcessOutcome> = {}): ProcessOutcome {
  return {
    exitCode: 0,
    stdout: "",
    stderr: "",
    truncated: false,
    timedOut: false,
    aborted: false,
    durationMs: 0,
    ...overrides,
  };
}

const linux = "linux-x64/bin/bun";
const musl = "linux-x64-musl/bin/bun";

function bin(root: string, candidate: string): string {
  return path.join(root, "node_modules", "@oven", `bun-${candidate}`);
}

async function writeBin(root: string, candidate: string): Promise<void> {
  const file = bin(root, candidate);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, "");
}

describe("共有の bun", () => {
  it("同時の準備は npm ci を 1 回だけ実行し、確認済みの一時フォルダーを公開する", async () => {
    const { paths, ctx, exec, lock, hash, dest, versionDir } = await setup();
    let temporary = "";
    exec.mockImplementation(async ({ file, cwd, args }) => {
      if (file !== npm.file) return outcome({ stdout: "1.4.4\n" });
      temporary = cwd;
      expect(path.dirname(cwd)).toBe(versionDir);
      expect(path.basename(cwd)).toMatch(/^\.install-/);
      await expect(readdir(dest)).rejects.toMatchObject({ code: "ENOENT" });
      expect(await readFile(path.join(cwd, "package-lock.json"))).toEqual(lock);
      expect(await readFile(path.join(cwd, "package.json"))).toEqual(
        await readFile(path.join(resources, "package.json")),
      );
      expect(args).toEqual([
        "/npm-cli.js",
        "ci",
        "--ignore-scripts",
        "--no-audit",
        "--no-fund",
        "--loglevel=error",
      ]);
      await writeBin(cwd, linux);
      return outcome();
    });
    const first = prepareSharedBun(paths, ctx, "x64");
    expect(prepareSharedBun(paths, ctx, "x64")).toBe(first);
    expect(await first).toBe(bin(dest, linux));
    expect(exec.mock.calls.map(([spec]) => spec.file)).toEqual([npm.file, bin(temporary, linux)]);
    await expect(readdir(temporary)).rejects.toMatchObject({ code: "ENOENT" });
    expect(await readFile(path.join(dest, "lock.sha256"), "utf8")).toBe(hash);

    exec.mockClear();
    expect(await prepareSharedBun(paths, { ...ctx, npm: null }, "x64")).toBe(bin(dest, linux));
    expect(exec).toHaveBeenCalledExactlyOnceWith({
      file: bin(dest, linux),
      args: ["--version"],
      cwd: dest,
      timeoutMs: expect.any(Number),
    });
    expect(await readdir(versionDir)).toEqual([hash]);
  });

  it("別のウィンドウが先に公開した場合は、その準備済みの道具を使う", async () => {
    const { paths, ctx, exec, dest, versionDir, hash } = await setup();
    const winnerPaths = { ...paths, storageDir: `${paths.storageDir}${path.sep}.` };
    const winnerExec = vi.fn<StepContext["exec"]>().mockImplementation(async ({ file, cwd }) => {
      if (file === npm.file) await writeBin(cwd, linux);
      return outcome({ stdout: "1.4.4" });
    });
    exec.mockImplementation(async ({ file, cwd }) => {
      if (file === npm.file) {
        expect(await prepareSharedBun(winnerPaths, { ...ctx, exec: winnerExec }, "x64")).toBe(
          bin(dest, linux),
        );
        await writeBin(cwd, linux);
      }
      return outcome({ stdout: "1.4.4" });
    });
    expect(await prepareSharedBun(paths, ctx, "x64")).toBe(bin(dest, linux));
    expect(exec.mock.calls.at(-1)?.[0].file).toBe(bin(dest, linux));
    expect(await readdir(versionDir)).toEqual([hash]);
  });

  it.each([
    ["linux", "x64", "linux-x64/bin/bun"],
    ["linux", "arm64", "linux-aarch64/bin/bun"],
    ["darwin", "x64", "darwin-x64/bin/bun"],
    ["darwin", "arm64", "darwin-aarch64/bin/bun"],
    ["win32", "x64", "windows-x64/bin/bun.exe"],
    ["win32", "arm64", "windows-aarch64/bin/bun.exe"],
    ["freebsd", "arm64", "freebsd-aarch64/bin/bun"],
  ] as const)("%s %s では %s を選ぶ", async (platform, arch, candidate) => {
    const { paths, ctx, exec, dest } = await setup(platform);
    exec.mockImplementation(async ({ file, cwd }) => {
      if (file === npm.file) await writeBin(cwd, candidate);
      return outcome({ stdout: "1.4.4" });
    });
    expect(await prepareSharedBun(paths, ctx, arch)).toBe(bin(dest, candidate));
  });

  it("Linux では GNU 版を先に確認し、起動できないときは musl 版を使う", async () => {
    const { paths, ctx, exec, dest } = await setup();
    exec.mockImplementation(async ({ file, cwd }) => {
      if (file === npm.file) {
        await writeBin(cwd, linux);
        await writeBin(cwd, musl);
        return outcome();
      }
      return file === bin(cwd, linux)
        ? outcome({ exitCode: null, spawnError: "ENOENT" })
        : outcome({ stdout: "1.4.4" });
    });
    expect(await prepareSharedBun(paths, ctx, "x64")).toBe(bin(dest, musl));
    expect(exec.mock.calls.slice(1).map(([{ file, cwd }]) => path.relative(cwd, file))).toEqual([
      path.relative(dest, bin(dest, linux)),
      path.relative(dest, bin(dest, musl)),
    ]);
  });

  it("保存領域の外を指す実行ファイルの親フォルダーを拒む", async () => {
    const { paths, ctx, exec, root, dest, hash } = await setup();
    const oven = path.join(dest, "node_modules", "@oven");
    const outside = path.join(root, "outside");
    await writeBin(outside, linux);
    await mkdir(path.dirname(oven), { recursive: true });
    await writeFile(path.join(dest, "lock.sha256"), hash);
    await symlink(path.join(outside, "node_modules", "@oven"), oven, "junction");
    expect(await prepareSharedBun(paths, ctx, "x64")).toBeNull();
    expect(exec).not.toHaveBeenCalled();
  });

  it("印のハッシュが異なる道具は実行しない", async () => {
    const { paths, ctx, exec, dest } = await setup();
    await writeBin(dest, linux);
    await writeFile(path.join(dest, "lock.sha256"), "different");
    expect(await prepareSharedBun(paths, ctx, "x64")).toBeNull();
    expect(exec).not.toHaveBeenCalled();
  });

  it("npm の失敗や版の食い違いでは公開せず、再試行できる", async () => {
    const { paths, ctx, exec, dest, versionDir } = await setup();
    exec.mockResolvedValueOnce(outcome({ exitCode: 1 }));
    expect(await prepareSharedBun(paths, ctx, "x64")).toBeNull();
    expect(await readdir(versionDir)).toEqual([]);

    exec.mockImplementation(async ({ file, cwd }) => {
      if (file === npm.file) await writeBin(cwd, linux);
      return outcome({ stdout: "1.4.5" });
    });
    expect(await prepareSharedBun(paths, ctx, "x64")).toBeNull();
    expect(await readdir(versionDir)).toEqual([]);
    await expect(readdir(dest)).rejects.toMatchObject({ code: "ENOENT" });
  });
});

const tsgolintResources = fileURLToPath(
  new URL("../../resources/tools/tsgolint/", import.meta.url),
);
const tsgolintVersion = "7.0.2007";

async function setupTsgolint(platform: NodeJS.Platform = "linux") {
  const { root, paths, ctx, exec } = await setup(platform);
  const versionDir = path.join(paths.storageDir, "tools", `tsgolint-${tsgolintVersion}`);
  const lock = await readFile(path.join(tsgolintResources, "package-lock.json"));
  const hash = createHash("sha256").update(lock).digest("hex");
  const dest = path.join(versionDir, hash);
  return {
    root,
    paths: { storageDir: paths.storageDir, tsgolintResourcesDir: tsgolintResources },
    ctx,
    exec,
    hash,
    lock,
    dest,
    versionDir,
  };
}

function tsgolintBin(root: string, platform: string, arch: string): string {
  return path.join(
    root,
    "node_modules",
    "@oxlint-tsgolint",
    `${platform}-${arch}`,
    platform === "win32" ? "tsgolint.exe" : "tsgolint",
  );
}

async function writeTsgolint(root: string, platform: string, arch: string): Promise<void> {
  const file = tsgolintBin(root, platform, arch);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, "");
}

describe("共有の tsgolint", () => {
  it.each([
    ["linux", "x64"],
    ["linux", "arm64"],
    ["darwin", "x64"],
    ["darwin", "arm64"],
    ["win32", "x64"],
    ["win32", "arm64"],
  ] as const)("%s %s の実行ファイルを準備して共用する", async (platform, arch) => {
    const { paths, ctx, exec, hash, lock, dest, versionDir } = await setupTsgolint(platform);
    exec.mockImplementation(async ({ file, cwd, args }) => {
      expect(file).toBe(npm.file);
      expect(args.slice(0, 3)).toEqual(["/npm-cli.js", "ci", "--ignore-scripts"]);
      expect(path.dirname(cwd)).toBe(versionDir);
      await expect(readdir(dest)).rejects.toMatchObject({ code: "ENOENT" });
      expect(await readFile(path.join(cwd, "package-lock.json"))).toEqual(lock);
      await writeTsgolint(cwd, platform, arch);
      return outcome();
    });

    const first = prepareSharedTsgolint(paths, ctx, arch);
    expect(prepareSharedTsgolint(paths, ctx, arch)).toBe(first);
    expect(await first).toBe(tsgolintBin(dest, platform, arch));
    expect(await prepareSharedTsgolint(paths, { ...ctx, npm: null }, arch)).toBe(await first);
    expect(exec).toHaveBeenCalledTimes(1);
    expect(await readFile(path.join(dest, "lock.sha256"), "utf8")).toBe(hash);
    expect(await readdir(versionDir)).toEqual([hash]);
  });

  it("npm の失敗や実行ファイルが無い場合は公開せず、次に準備し直せる", async () => {
    const { paths, ctx, exec, versionDir, dest } = await setupTsgolint();
    exec.mockResolvedValueOnce(outcome({ exitCode: 1 })).mockResolvedValueOnce(outcome());
    await expect(prepareSharedTsgolint(paths, ctx, "x64")).rejects.toThrow("npm ci が失敗");
    await expect(prepareSharedTsgolint(paths, ctx, "x64")).rejects.toThrow("実行ファイル");
    expect(await readdir(versionDir)).toEqual([]);
    exec.mockImplementationOnce(async ({ cwd }) => {
      await writeTsgolint(cwd, "linux", "x64");
      return outcome();
    });
    expect(await prepareSharedTsgolint(paths, ctx, "x64")).toBe(tsgolintBin(dest, "linux", "x64"));
  });

  it("保存先と実行ファイルの親に置かれたリンクを拒む", async () => {
    const { root, paths, ctx, exec, dest, hash } = await setupTsgolint();
    const native = path.join(dest, "node_modules", "@oxlint-tsgolint");
    const outside = path.join(root, "outside");
    await writeTsgolint(outside, "linux", "x64");
    await mkdir(path.dirname(native), { recursive: true });
    await writeFile(path.join(dest, "lock.sha256"), hash);
    await symlink(path.join(outside, "node_modules", "@oxlint-tsgolint"), native, "junction");
    await expect(prepareSharedTsgolint(paths, ctx, "x64")).rejects.toThrow("外");

    const linkedStorage = path.join(root, "linked-storage");
    await symlink(paths.storageDir, linkedStorage, "junction");
    await expect(
      prepareSharedTsgolint({ ...paths, storageDir: linkedStorage }, ctx, "x64"),
    ).rejects.toThrow("通常のフォルダー");
    expect(exec).not.toHaveBeenCalled();
  });

  it("新しい版は別の場所に準備し、旧版もそのまま使える", async () => {
    const { root, paths, ctx, exec, dest } = await setupTsgolint();
    exec.mockImplementation(async ({ cwd }) => {
      await writeTsgolint(cwd, "linux", "x64");
      return outcome();
    });
    const before = await prepareSharedTsgolint(paths, ctx, "x64");
    expect(before).toBe(tsgolintBin(dest, "linux", "x64"));

    const nextResources = path.join(root, "next");
    await mkdir(nextResources);
    for (const file of ["package.json", "package-lock.json"]) {
      const json = await readFile(path.join(tsgolintResources, file), "utf8");
      await writeFile(path.join(nextResources, file), json.replaceAll(tsgolintVersion, "7.0.2008"));
    }
    const next = await prepareSharedTsgolint(
      { ...paths, tsgolintResourcesDir: nextResources },
      ctx,
      "x64",
    );
    expect(next).toContain(`${path.sep}tsgolint-7.0.2008${path.sep}`);
    expect(await prepareSharedTsgolint(paths, ctx, "x64")).toBe(before);
    expect(exec).toHaveBeenCalledTimes(2);
  });
});
