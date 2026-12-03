import { access, lstat, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setImmediate } from "node:timers/promises";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { prepareTaskDependencies } from "../../../../apps/vscode/src/runner/run-task.js";
import type { TaskManifest } from "../../../shared/src/tasks/manifest.js";
import {
  DependencyPool,
  dependencyPoolKey,
  runTaskChecks,
  taskCheckConcurrency,
} from "./task-check-pool.js";

function deferred<T>() {
  let resolve: (value: T) => void = () => undefined;
  let reject: (error: unknown) => void = () => undefined;
  const promise = new Promise<T>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

describe("runTaskChecks", () => {
  it("上限を守り、完了順が逆でも入力順に出力する", async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    const third = deferred<string>();
    let active = 0;
    let peak = 0;
    const run = vi.fn(async (item: ReturnType<typeof deferred<string>>) => {
      active++;
      peak = Math.max(peak, active);
      try {
        return await item.promise;
      } finally {
        active--;
      }
    });
    const output = vi.fn();
    const result = runTaskChecks([first, second, third], 2, run, output);
    expect(run).toHaveBeenCalledTimes(2);
    second.resolve("second");
    await setImmediate();
    expect(run).toHaveBeenCalledTimes(3);
    expect(output).not.toHaveBeenCalled();
    first.resolve("first");
    await setImmediate();
    expect(output.mock.calls).toEqual([["first"], ["second"]]);
    third.resolve("third");
    expect(await result).toEqual(["first", "second", "third"]);
    expect(output.mock.calls).toEqual([["first"], ["second"], ["third"]]);
    expect(peak).toBe(2);
  });

  it("失敗後は追加せず、実行中の片付けを待って直前までの行を出す", async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    const third = deferred<string>();
    const failure = new Error("second failed");
    const output = vi.fn();
    const run = vi.fn((item: ReturnType<typeof deferred<string>>) => item.promise);
    const result = runTaskChecks([first, second, third], 2, run, output);
    const rejected = expect(result).rejects.toBe(failure);
    let settled = false;
    void result.then(
      () => {
        settled = true;
      },
      () => {
        settled = true;
      },
    );
    second.reject(failure);
    await setImmediate();
    expect(run).toHaveBeenCalledTimes(2);
    expect(settled).toBe(false);
    expect(output).not.toHaveBeenCalled();
    first.resolve("first");
    await rejected;
    expect(output.mock.calls).toEqual([["first"]]);
    expect(run).toHaveBeenCalledTimes(2);
  });

  it("複数の失敗は発生順によらず入力順で最初の Error をそのまま投げる", async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    const third = deferred<string>();
    const failure = new Error("first failed");
    const output = vi.fn();
    const result = runTaskChecks([first, second, third], 3, (item) => item.promise, output);
    const rejected = expect(result).rejects.toBe(failure);
    second.reject(new Error("second failed"));
    third.resolve("third");
    await setImmediate();
    first.reject(failure);
    await rejected;
    expect(output).not.toHaveBeenCalled();
  });

  it("空の入力は実行しない", async () => {
    const run = vi.fn();
    expect(await runTaskChecks([], 2, run)).toEqual([]);
    expect(run).not.toHaveBeenCalled();
  });
});

describe("taskCheckConcurrency", () => {
  it("未指定は利用できる並列数、指定時は正の整数を返す", () => {
    expect(taskCheckConcurrency(undefined)).toBeGreaterThan(0);
    expect(taskCheckConcurrency("3")).toBe(3);
  });
  it.each(["", "0", "-1", "1.5", " 2", "2 ", "1e2", "NaN", "Infinity", "9007199254740992"])(
    "不正な値は止める: %s",
    (value) => expect(() => taskCheckConcurrency(value)).toThrow("TASK_CHECK_CONCURRENCY"),
  );
});

const manifest: TaskManifest = {
  schemaVersion: 1,
  id: "stage/unit/task",
  title: "課題",
  kind: "basic",
  runner: "ts-test",
  problems: [{ id: "task", title: "問題" }],
  submit: { files: ["src/*.ts"] },
  protected: [],
  checks: { lint: false, format: false },
};
const encoded = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64");
const files = {
  "package.json": encoded({ devDependencies: { vitest: "3.0.0" } }),
  "package-lock.json": encoded({ lockfileVersion: 3 }),
};

describe("dependencyPoolKey", () => {
  it("実際に置く package.json と lockfile のバイト列だけで決める", () => {
    const key = dependencyPoolKey(manifest, files);
    expect(key).toMatch(/^[a-f0-9]{64}$/);
    expect(
      dependencyPoolKey({ ...manifest, runner: "node-test" }, { ...files, "src/a.ts": "YQ==" }),
    ).toBe(key);
    expect(dependencyPoolKey(manifest, { ...files, "package.json": encoded({}) })).not.toBe(key);
    expect(
      dependencyPoolKey(manifest, {
        ...files,
        "package-lock.json": encoded({ lockfileVersion: 2 }),
      }),
    ).not.toBe(key);
  });

  it.each(["package.json", "package-lock.json"])("%s が無ければ使い回さない", (name) => {
    const missing: Record<string, string> = { ...files };
    delete missing[name];
    expect(dependencyPoolKey(manifest, missing)).toBeUndefined();
  });
  it.each([".npmrc", "config/.npmrc", "npm-shrinkwrap.json"])("%s があれば使い回さない", (name) => {
    expect(dependencyPoolKey(manifest, { ...files, [name]: encoded({}) })).toBeUndefined();
  });
  it.each(["preinstall", "install", "postinstall", "prepare", "preprepare", "postprepare"])(
    "%s があれば使い回さない",
    (hook) => {
      expect(
        dependencyPoolKey(manifest, {
          ...files,
          "package.json": encoded({ scripts: { [hook]: "node setup.js" } }),
        }),
      ).toBeUndefined();
    },
  );
  it.each(["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"])(
    "%s のローカル依存は使い回さない",
    (field) => {
      for (const value of ["file:./local", "link:./local", "workspace:*"]) {
        expect(
          dependencyPoolKey(manifest, {
            ...files,
            "package.json": encoded({ [field]: { local: value } }),
          }),
        ).toBeUndefined();
      }
    },
  );
  it.each<[string, unknown]>([
    ["null", null],
    ["配列", []],
    ["workspaces", { workspaces: [] }],
    ["不正な scripts", { scripts: [] }],
    ["不正な依存", { dependencies: { lib: 1 } }],
  ])("%s の package.json は使い回さない", (_name, pkg) => {
    expect(dependencyPoolKey(manifest, { ...files, "package.json": encoded(pkg) })).toBeUndefined();
  });
  it("JSON を読めなければ使い回さない", () => {
    expect(dependencyPoolKey(manifest, { ...files, "package.json": "eA==" })).toBeUndefined();
  });
  it.each(["static-preview", "git-record", "env-diagnose", "ci-deploy"] as const)(
    "%s は npm の準備を使わない",
    (runner) => {
      expect(dependencyPoolKey({ ...manifest, runner }, files)).toBeUndefined();
    },
  );
  it("ts-test の依存は lockfile がなければ使い回さない", () => {
    const { "package-lock.json": _lock, ...withoutLock } = files;
    expect(dependencyPoolKey({ ...manifest, runner: "ts-test" }, withoutLock)).toBeUndefined();
  });
});

describe("DependencyPool", () => {
  const roots: string[] = [];
  const pools: DependencyPool[] = [];
  const destination = async () => {
    const root = await mkdtemp(join(tmpdir(), "stella-pool-test-"));
    roots.push(root);
    return root;
  };
  const poolWith = (prepare: typeof prepareTaskDependencies) => {
    const pool = new DependencyPool(prepare);
    pools.push(pool);
    return pool;
  };
  afterEach(async () => {
    for (const pool of pools.splice(0)) await pool.dispose();
    for (const root of roots.splice(0)) await rm(root, { recursive: true, force: true });
  });

  it("同じ鍵は同じ準備を待ち、独立した複製と同じ印を使う", async () => {
    const env = { PATH: "test-path" };
    const sharedTools = { storageDir: "storage", bunResourcesDir: "resources" };
    const initialFiles: string[][] = [];
    const prepare = vi.fn<typeof prepareTaskDependencies>(async (options) => {
      const source = options.root;
      initialFiles.push((await readdir(source)).sort());
      await mkdir(join(source, "node_modules"));
      await mkdir(join(source, ".stella"));
      await writeFile(join(source, "node_modules/probe"), "original");
      await writeFile(join(source, ".stella/deps.json"), "marker");
      return [{ id: "deps", label: "依存", status: "passed", summary: "準備完了", durationMs: 0 }];
    });
    const pool = poolWith(prepare);
    const first = await destination();
    const second = await destination();
    const context = { manifest, env, sharedTools };
    await Promise.all([
      pool.populate(first, files, context),
      pool.populate(second, files, context),
    ]);
    expect(prepare).toHaveBeenCalledTimes(1);
    expect(initialFiles).toEqual([["package-lock.json", "package.json"]]);
    const prepared = prepare.mock.calls[0]?.[0];
    if (!prepared) throw new Error("準備が呼ばれていない");
    expect(prepared).toMatchObject({ manifest, env, sharedTools });
    const source = prepared.root;
    expect((await lstat(join(first, "node_modules"))).isSymbolicLink()).toBe(false);
    expect(await readFile(join(first, ".stella/deps.json"), "utf8")).toBe("marker");
    expect(await readFile(join(second, ".stella/deps.json"), "utf8")).toBe("marker");
    await writeFile(join(first, "node_modules/probe"), "changed");
    expect(await readFile(join(second, "node_modules/probe"), "utf8")).toBe("original");
    expect(await readFile(join(source, "node_modules/probe"), "utf8")).toBe("original");
    await pool.populate(
      first,
      { ...files, "package-lock.json": encoded({ other: true }) },
      context,
    );
    expect(prepare).toHaveBeenCalledTimes(2);
    const sources = prepare.mock.calls.map(([options]) => options.root);
    await pool.dispose();
    for (const root of sources) await expect(access(root)).rejects.toThrow();
  });

  it.each(["failed", "error", "throw"] as const)(
    "準備の %s を覚え、課題ごとの準備に戻す",
    async (status) => {
      const prepare = vi.fn<typeof prepareTaskDependencies>(async () => {
        if (status === "throw") throw new Error("準備の失敗");
        return [{ id: "deps", label: "依存", status, summary: "準備の失敗", durationMs: 0 }];
      });
      const pool = poolWith(prepare);
      const first = await destination();
      const second = await destination();
      await Promise.all([
        pool.populate(first, files, { manifest }),
        pool.populate(second, files, { manifest }),
      ]);
      await pool.populate(first, files, { manifest });
      expect(prepare).toHaveBeenCalledTimes(1);
      expect(await readdir(first)).toEqual([]);
      expect(await readdir(second)).toEqual([]);
    },
  );

  it("対象外の課題では準備を呼ばない", async () => {
    const prepare = vi.fn<typeof prepareTaskDependencies>();
    const pool = poolWith(prepare);
    await pool.populate(await destination(), { ...files, ".npmrc": "YQ==" }, { manifest });
    expect(prepare).not.toHaveBeenCalled();
  });
});
