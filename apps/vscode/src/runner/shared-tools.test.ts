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
import { prepareSharedBun } from "./shared-tools.js";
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
