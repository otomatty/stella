import {
  link,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rename,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { normalizeForHash } from "@stella/shared/tasks/hash";
import { starterCodeHash } from "@stella/shared/tasks/starter-code";
import type { TaskBundle } from "@stella/shared/tasks/catalog";
import {
  installTask,
  protectedTaskFiles,
  releaseDeferredFiles,
  TaskInstallConflict,
  watchInstallationQueue,
} from "./task-distribution.js";
import { listFiles, matchEditableFiles, sha256Hex } from "./runner/files.js";
import { loadProblemFigures } from "./problem-figures.js";
import { problemFigurePath } from "@stella/shared/tasks/problem-figures";

vi.mock("node:fs/promises", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:fs/promises")>();
  return {
    ...actual,
    link: vi.fn(actual.link),
    writeFile: vi.fn(actual.writeFile),
    rename: vi.fn(actual.rename),
    rm: vi.fn(actual.rm),
  };
});
const dirs: string[] = [];
afterEach(async () => {
  vi.mocked(link).mockReset();
  vi.mocked(writeFile).mockReset();
  vi.mocked(rename).mockReset();
  vi.mocked(rm).mockReset();
  await Promise.all(dirs.splice(0).map((d) => rm(d, { recursive: true, force: true })));
});
const bundle: TaskBundle = {
  manifest: {
    schemaVersion: 1,
    problems: [{ id: "answer", title: "問題" }],
    id: "course/unit/q1",
    title: "課題",
    kind: "basic",
    runner: "node-test",
    submit: { files: ["index.js"] },
    protected: [],
    checks: { lint: false, format: false },
  },
  contentHash: "a".repeat(64),
  files: {
    "index.js": Buffer.from("starter").toString("base64"),
    "README.md": Buffer.from("課題文").toString("base64"),
    ".stella/task.json": Buffer.from("{}").toString("base64"),
  },
};
const receiptPath = ".stella/distribution.json";
const readReceipt = async (taskRoot: string) =>
  JSON.parse(await readFile(path.join(taskRoot, receiptPath), "utf8"));
const makeHashes = (files: TaskBundle["files"]) =>
  Object.fromEntries(
    Object.entries(files).map(([rel, encoded]) => [
      rel,
      sha256Hex(normalizeForHash(Buffer.from(encoded, "base64"))),
    ]),
  );
const nextBundle = (changes: Record<string, string>): TaskBundle => ({
  ...bundle,
  contentHash: "b".repeat(64),
  files: {
    ...bundle.files,
    ...Object.fromEntries(
      Object.entries(changes).map(([rel, data]) => [rel, Buffer.from(data).toString("base64")]),
    ),
  },
});
const retiredTest = "tests/old.test.ts";
const newTest = "tests/new.test.ts";
const retiredBackup = `.stella/previous/aaaaaaaaaaaa/${retiredTest}`;

function testRenameBundles() {
  const manifest = { ...bundle.manifest, protected: ["tests/**"] };
  const manifestFile = { ".stella/task.json": JSON.stringify(manifest) };
  return {
    old: {
      ...nextBundle({ ...manifestFile, [retiredTest]: "original test", "retired.js": "old file" }),
      contentHash: bundle.contentHash,
      manifest,
    },
    updated: { ...nextBundle({ ...manifestFile, [newTest]: "new test" }), manifest },
  };
}

async function root() {
  const dir = await mkdtemp(path.join(tmpdir(), "stella-distribution-"));
  dirs.push(dir);
  return dir;
}
async function conflictOf(promise: Promise<unknown>): Promise<TaskInstallConflict> {
  const error = await promise.then(
    () => undefined,
    (e: unknown) => e,
  );
  expect(error).toBeInstanceOf(TaskInstallConflict);
  return error as TaskInstallConflict;
}
describe("課題の配布", () => {
  it("SQLを書いた後の版更新で図を追加・撤去でき、図は採点や提出に含めない", async () => {
    const training = await root();
    const png = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/qH1jAAAAEklEQVR4AWP8DwQMSICJAQ0AAH3oBACtexrhAAAAAElFTkSuQmCC",
      "base64",
    );
    const sha256 = sha256Hex(png);
    const rel = problemFigurePath(sha256);
    const figures = [{ offset: 0, alt: "顧客の一覧", sha256 }];
    const sql = "src/q01/answer.sql";
    const make = (letter: string, illustrated: boolean): TaskBundle => {
      const manifest: TaskBundle["manifest"] = {
        ...bundle.manifest,
        runner: "db",
        protected: ["tests/**"],
        submit: { files: ["src/*/answer.sql"] },
        problems: [
          {
            id: "q01",
            title: "顧客",
            folder: true,
            statement: "一覧を作る",
            ...(illustrated ? { figures } : {}),
          },
        ],
      };
      return {
        manifest,
        contentHash: letter.repeat(64),
        files: {
          [sql]: btoa("-- starter"),
          "tests/q01.test.ts": btoa("test"),
          ".stella/task.json": Buffer.from(JSON.stringify(manifest)).toString("base64"),
          ...(illustrated ? { [rel]: png.toString("base64") } : {}),
        },
      };
    };
    const dir = await installTask(training, make("a", false));
    await writeFile(path.join(dir, sql), "SELECT id FROM customers;");
    const illustrated = make("b", true);
    await installTask(training, illustrated);
    expect((await loadProblemFigures(dir, figures)).get(sha256)).toEqual(png);
    const files = await listFiles(dir);
    expect(matchEditableFiles(files, illustrated.manifest).files).toEqual([sql]);
    expect(protectedTaskFiles(illustrated.manifest, files).files).toEqual(["tests/q01.test.ts"]);
    await rm(path.join(dir, rel));
    await expect(installTask(training, illustrated)).resolves.toBe(dir);
    expect((await loadProblemFigures(dir, figures)).size).toBe(0);
    await writeFile(path.join(dir, rel), "broken");
    expect((await loadProblemFigures(dir, figures)).size).toBe(0);
    await installTask(training, make("c", false));
    expect(await readFile(path.join(dir, sql), "utf8")).toBe("SELECT id FROM customers;");
    await expect(readFile(path.join(dir, rel))).rejects.toMatchObject({ code: "ENOENT" });
    expect(await readFile(path.join(dir, ".stella/previous/bbbbbbbbbbbb", rel), "utf8")).toBe(
      "broken",
    );
  });

  it("図のハッシュに別のパスを書かれても、そのファイルを開かない", async () => {
    const dir = await root();
    const data = await loadProblemFigures(dir, [{ sha256: "../private", alt: "図", offset: 0 }]);
    expect(data.size).toBe(0);
  });
  it("フォルダー問題は空でも作り、名前変更・削除を更新後も残す", async () => {
    const training = await root();
    const manifest: TaskBundle["manifest"] = {
      ...bundle.manifest,
      runner: "static-preview",
      problems: [
        { id: "rename", title: "名前変更", folder: true },
        { id: "empty", title: "新規作成", folder: true },
      ],
      submit: { files: ["src/**"] },
      protected: ["tests/**"],
    };
    const files = {
      ".stella/task.json": Buffer.from(JSON.stringify(manifest)).toString("base64"),
      "src/rename/memo.txt": btoa("starter"),
      "src/rename/remove.txt": btoa("remove"),
      "tests/rename.checks.json": btoa("old"),
      "tests/empty.checks.json": btoa("old"),
    };
    const old = { ...bundle, manifest, files };
    const installed = await installTask(training, old);
    expect(await readdir(path.join(installed, "src/empty"))).toEqual([]);
    await rename(
      path.join(installed, "src/rename/memo.txt"),
      path.join(installed, "src/rename/plan.txt"),
    );
    await rm(path.join(installed, "src/rename/remove.txt"));
    await writeFile(path.join(installed, "src/empty/index.html"), "learner file");
    await expect(installTask(training, old)).resolves.toBe(installed);
    const updated = {
      ...old,
      contentHash: "b".repeat(64),
      files: { ...files, "tests/rename.checks.json": btoa("new") },
    };
    await expect(installTask(training, updated)).resolves.toBe(installed);
    expect(await readdir(path.join(installed, "src/rename"))).toEqual(["plan.txt"]);
    expect(await readFile(path.join(installed, "src/empty/index.html"), "utf8")).toBe(
      "learner file",
    );
    expect(await readFile(path.join(installed, "tests/rename.checks.json"), "utf8")).toBe("new");
    const conflict = await conflictOf(
      installTask(training, {
        ...updated,
        contentHash: "c".repeat(64),
        files: { ...updated.files, "src/rename/memo.txt": btoa("changed starter") },
      }),
    );
    expect(conflict.files).toContain("src/rename/memo.txt");
    expect(await readdir(path.join(installed, "src/rename"))).toEqual(["plan.txt"]);
  });

  it("同じ課題を開き直しても編集したファイルを上書きしない", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    expect(taskRoot).toBe(path.join(training, "course/unit/q1"));
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    expect(await installTask(training, bundle)).toBe(taskRoot);
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
  });
  it("同じ課題の配布は、前の処理が終わるまで始めない", async () => {
    const training = await root();
    await installTask(training, bundle);
    let releaseFirst: () => void = () => undefined;
    const releaseFirstGate = new Promise<void>((resolve) => {
      releaseFirst = resolve;
    });
    let enteredFirst = false;
    let secondStarted = false;
    const first = installTask(training, nextBundle({ "index.js": "second starter" }), {
      beforeUpdate: async () => {
        if (enteredFirst) return;
        enteredFirst = true;
        await releaseFirstGate;
      },
    });
    const started = Date.now();
    while (!enteredFirst) {
      if (Date.now() - started > 2000) throw new Error("配布が始まらない");
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
    const third: TaskBundle = {
      ...nextBundle({ "index.js": "third starter" }),
      contentHash: "c".repeat(64),
    };
    let queued: () => void = () => undefined;
    const queuedGate = new Promise<void>((resolve) => {
      queued = resolve;
    });
    const stopWatching = watchInstallationQueue((waiting) => {
      if (waiting) queued();
    });
    try {
      const second = installTask(training, third, {
        beforeUpdate: async () => {
          secondStarted = true;
        },
      });
      await Promise.race([
        queuedGate,
        new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error("待ち行列に入らない")), 2000);
        }),
      ]);
      expect(secondStarted).toBe(false);
      releaseFirst();
      await Promise.all([first, second]);
    } finally {
      releaseFirst();
      stopWatching();
    }
    expect(secondStarted).toBe(true);
    expect(await readFile(path.join(training, "course/unit/q1/index.js"), "utf8")).toBe(
      "third starter",
    );
  });
  it("教材が更新されたら、上書きせずに変わるファイルを示す", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    const updated = nextBundle({
      "README.md": "new readme",
      ".stella/task.json": '{"checks":{}}',
      "index.js": "new starter",
      "new.txt": "new file",
    });
    const conflict = await conflictOf(installTask(training, updated));
    expect(conflict.reason).toBe("updated");
    expect(conflict.target).toBe(taskRoot);
    expect(conflict.files).toEqual(["index.js"]);
    expect(conflict.message).toContain("教材が更新");
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("課題文");
    expect(await readFile(path.join(taskRoot, ".stella/task.json"), "utf8")).toBe("{}");
    expect(await readReceipt(taskRoot)).toMatchObject({ contentHash: bundle.contentHash });
    await expect(readFile(path.join(taskRoot, "new.txt"))).rejects.toMatchObject({
      code: "ENOENT",
    });
    expect((await readdir(path.join(taskRoot, ".stella"))).sort()).toEqual([
      "distribution.json",
      "task.json",
    ]);
  });
  it("雛形のコメントと空行と改行だけが変わった編集中のファイルは残す", async () => {
    const training = await root();
    const commented = "starter\r\n\r\n// note\r\n";
    const first = {
      ...bundle,
      files: { ...bundle.files, "index.js": Buffer.from(commented).toString("base64") },
    };
    const taskRoot = await installTask(training, first);
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    const updated = nextBundle({ "index.js": "starter\n" });
    const loadRevisionFiles = vi.fn(async () => ({
      files: makeHashes(first.files),
      codeHashes: { "index.js": await starterCodeHash(Buffer.from(commented)) },
    }));
    expect(await installTask(training, updated, { loadRevisionFiles })).toBe(taskRoot);
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
    expect(await readReceipt(taskRoot)).toEqual({
      taskId: bundle.manifest.id,
      contentHash: updated.contentHash,
      files: makeHashes(updated.files),
    });
  });
  it("HTML の問題は雛形の行コメントだけが変わった編集中のファイルを残す", async () => {
    const training = await root();
    const manifest: TaskBundle["manifest"] = {
      ...bundle.manifest,
      runner: "static-preview",
      problems: [{ id: "q1", title: "問1" }],
      submit: { files: ["src/q1.html"] },
      protected: ["tests/**"],
    };
    const oldHtml = "<!-- 問1 旧\n  説明 -->\n<h1>Title</h1>\n";
    const newHtml = "<!-- 問1 新 -->\n\n<h1>Title</h1>\n";
    const common = { ".stella/task.json": JSON.stringify(manifest), "tests/q1.checks.json": "{}" };
    const first = nextBundle({ ...common, "src/q1.html": oldHtml });
    const taskRoot = await installTask(training, {
      ...first,
      contentHash: bundle.contentHash,
      manifest,
    });
    await writeFile(path.join(taskRoot, "src/q1.html"), "<p>learner</p>");
    const updated = { ...nextBundle({ ...common, "src/q1.html": newHtml }), manifest };
    const loadRevisionFiles = vi.fn(async () => ({
      files: makeHashes(first.files),
      codeHashes: { "src/q1.html": await starterCodeHash(Buffer.from(oldHtml), "src/q1.html") },
    }));
    expect(await installTask(training, updated, { loadRevisionFiles })).toBe(taskRoot);
    expect(await readFile(path.join(taskRoot, "src/q1.html"), "utf8")).toBe("<p>learner</p>");
    expect((await readReceipt(taskRoot)).files).toEqual(makeHashes(updated.files));
  });
  it("新しい版で保護されたファイルはコメントだけの変更でも衝突する", async () => {
    const training = await root();
    const commented = "starter\r\n\r\n// note\r\n";
    const first = {
      ...bundle,
      files: { ...bundle.files, "index.js": Buffer.from(commented).toString("base64") },
    };
    const taskRoot = await installTask(training, first);
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    const updated: TaskBundle = {
      ...nextBundle({ "index.js": "starter\n" }),
      manifest: {
        ...bundle.manifest,
        submit: { files: ["**/*"] },
        protected: ["index.js"],
      },
    };
    const loadRevisionFiles = vi.fn(async () => ({
      files: makeHashes(first.files),
      codeHashes: { "index.js": await starterCodeHash(Buffer.from(commented)) },
    }));
    const conflict = await conflictOf(installTask(training, updated, { loadRevisionFiles }));
    expect(conflict.reason).toBe("updated");
    expect(conflict.files).toEqual(["index.js"]);
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
  });
  it("雛形のコードが変わった編集中のファイルは衝突のまま残す", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    const updated = nextBundle({ "index.js": "starter changed\n" });
    const loadRevisionFiles = vi.fn(async () => ({
      files: makeHashes(bundle.files),
      codeHashes: { "index.js": await starterCodeHash(Buffer.from("starter")) },
    }));
    const conflict = await conflictOf(installTask(training, updated, { loadRevisionFiles }));
    expect(conflict.reason).toBe("updated");
    expect(conflict.files).toEqual(["index.js"]);
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
  });
  it("雛形が同じなら編集したコードと配布から外れたファイルを残す", async () => {
    const training = await root();
    const old = {
      ...bundle,
      files: { ...bundle.files, "retired.txt": Buffer.from("old").toString("base64") },
    };
    const taskRoot = await installTask(training, old);
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    const updated = nextBundle({ "README.md": "new readme" });
    const onUpdated = vi.fn();
    expect(await installTask(training, updated, { onUpdated })).toBe(taskRoot);
    expect(onUpdated).toHaveBeenCalledWith(undefined);
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("new readme");
    expect(await readFile(path.join(taskRoot, "retired.txt"), "utf8")).toBe("old");
    expect(await readReceipt(taskRoot)).toEqual({
      taskId: bundle.manifest.id,
      contentHash: updated.contentHash,
      files: makeHashes(updated.files),
    });
  });
  it.each([false, true])(
    "雛形が変わったとき未編集または無いファイルを更新する (削除済み %s)",
    async (removed) => {
      const training = await root();
      const taskRoot = await installTask(training, bundle);
      if (removed) await rm(path.join(taskRoot, "index.js"));
      else await writeFile(path.join(taskRoot, "index.js"), "\ufeffstarter");
      await installTask(training, nextBundle({ "index.js": "new starter" }));
      expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("new starter");
    },
  );
  it("編集した保護ファイルと課題文を退避して更新する", async () => {
    const training = await root();
    const tests = "tests/index.test.js";
    const manifest = {
      ...bundle.manifest,
      submit: { files: ["**/*"] },
      protected: [tests, "README.md"],
    };
    const old = {
      ...bundle,
      manifest,
      files: {
        ...bundle.files,
        [tests]: Buffer.from("test").toString("base64"),
        ".stella/task.json": Buffer.from(JSON.stringify(manifest)).toString("base64"),
      },
    };
    const taskRoot = await installTask(training, old);
    await writeFile(path.join(taskRoot, "README.md"), "learner notes");
    await writeFile(path.join(taskRoot, tests), "learner tests");
    const updated = {
      ...nextBundle({
        "README.md": "new readme",
        [tests]: "new test",
        ".stella/task.json": JSON.stringify(manifest),
      }),
      manifest,
    };
    const onUpdated = vi.fn();
    await installTask(training, updated, { onUpdated });
    const backup = path.join(taskRoot, ".stella/previous", bundle.contentHash.slice(0, 12));
    expect(onUpdated).toHaveBeenCalledWith(backup);
    expect(await readFile(path.join(backup, "README.md"), "utf8")).toBe("learner notes");
    expect(await readFile(path.join(backup, tests), "utf8")).toBe("learner tests");
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("new readme");
    expect(await readFile(path.join(taskRoot, tests), "utf8")).toBe("new test");
    await expect(readFile(path.join(backup, ".stella/task.json"))).rejects.toMatchObject({
      code: "ENOENT",
    });
  });
  it.each(["original test", "learner test"])(
    "配布をやめた保護ファイルを退避し、照合対象を新しい配布物と一致させる (%s)",
    async (contents) => {
      const training = await root();
      const { old, updated } = testRenameBundles();
      const taskRoot = await installTask(training, old);
      await writeFile(path.join(taskRoot, retiredTest), contents);
      const backup = path.join(taskRoot, retiredBackup);
      if (contents === "learner test") {
        await mkdir(path.dirname(backup), { recursive: true });
        await writeFile(backup, "earlier backup");
      }

      await installTask(training, updated);

      await expect(readFile(path.join(taskRoot, retiredTest))).rejects.toMatchObject({
        code: "ENOENT",
      });
      const suffix =
        contents === "learner test" ? `.${sha256Hex(Buffer.from(contents)).slice(0, 12)}` : "";
      expect(await readFile(backup + suffix, "utf8")).toBe(contents);
      if (suffix) expect(await readFile(backup, "utf8")).toBe("earlier backup");
      expect(await readFile(path.join(taskRoot, "retired.js"), "utf8")).toBe("old file");
      const listed = await listFiles(taskRoot);
      expect(protectedTaskFiles(updated.manifest, listed)).toEqual({
        files: [newTest],
        unmatched: [],
        references: [],
      });
      expect(matchEditableFiles(listed, updated.manifest).files).toEqual(["index.js"]);
      expect(await readReceipt(taskRoot)).toMatchObject({
        contentHash: updated.contentHash,
        files: makeHashes(updated.files),
      });
    },
  );

  it.each([false, true])(
    "設定の置き換えで旧版の保護ファイルを退避し、両版の編集対象を残す (更新再開 %s)",
    async (resume) => {
      const training = await root();
      const oldManifest = {
        ...bundle.manifest,
        submit: { files: ["index.js", "old-edit.js"] },
        protected: ["eslint.config.js", "new-edit.js"],
      };
      const old = {
        ...nextBundle({
          ".stella/task.json": JSON.stringify(oldManifest),
          "eslint.config.js": "export default [];",
          "old-edit.js": "old starter",
          "new-edit.js": "old config",
        }),
        contentHash: bundle.contentHash,
        manifest: oldManifest,
      };
      const manifest = {
        ...bundle.manifest,
        submit: { files: ["index.js", "new-edit.js"] },
        protected: [".oxlintrc.json", "old-edit.js"],
      };
      const updated = {
        ...nextBundle({ ".stella/task.json": JSON.stringify(manifest), ".oxlintrc.json": "{}" }),
        manifest,
      };
      const taskRoot = await installTask(training, old);
      await writeFile(path.join(taskRoot, "old-edit.js"), "learner code");

      if (resume) {
        const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
        vi.mocked(rename).mockImplementation(async (source, target) => {
          if (
            target === path.join(taskRoot, receiptPath) &&
            path.basename(String(source)) !== "updating-receipt"
          )
            throw new Error("interrupted");
          await actual.rename(source, target);
        });
        await expect(installTask(training, updated)).rejects.toThrow("interrupted");
        expect(await readFile(path.join(taskRoot, ".stella/task.json"), "utf8")).toBe(
          JSON.stringify(manifest),
        );
        expect(await readReceipt(taskRoot)).toMatchObject({ updatingTo: updated.contentHash });
        vi.mocked(rename).mockReset();
      }

      await expect(installTask(training, updated)).resolves.toBe(taskRoot);
      await expect(readFile(path.join(taskRoot, "eslint.config.js"))).rejects.toMatchObject({
        code: "ENOENT",
      });
      const backup = path.join(taskRoot, ".stella/previous/aaaaaaaaaaaa");
      expect(await readdir(backup)).toEqual(["eslint.config.js"]);
      expect(await readFile(path.join(backup, "eslint.config.js"), "utf8")).toBe(
        "export default [];",
      );
      expect(await readFile(path.join(taskRoot, ".oxlintrc.json"), "utf8")).toBe("{}");
      expect(await readFile(path.join(taskRoot, "old-edit.js"), "utf8")).toBe("learner code");
      expect(await readFile(path.join(taskRoot, "new-edit.js"), "utf8")).toBe("old config");
      expect(await readReceipt(taskRoot)).not.toHaveProperty("updatingTo");
    },
  );

  it("旧版の設定を照合できないときは新版の保護ファイルだけを退避する", async () => {
    const training = await root();
    const { old, updated } = testRenameBundles();
    const manifest = { ...old.manifest, protected: ["retired.js"] };
    const taskRoot = await installTask(training, {
      ...old,
      manifest,
      files: {
        ...old.files,
        ".stella/task.json": Buffer.from(JSON.stringify(manifest)).toString("base64"),
      },
    });
    await rm(path.join(taskRoot, ".stella/task.json"));

    await expect(installTask(training, updated)).resolves.toBe(taskRoot);
    await expect(readFile(path.join(taskRoot, retiredTest))).rejects.toMatchObject({
      code: "ENOENT",
    });
    expect(await readFile(path.join(taskRoot, retiredBackup), "utf8")).toBe("original test");
    expect(await readFile(path.join(taskRoot, "retired.js"), "utf8")).toBe("old file");
  });

  it.each([false, true])(
    "退避途中で止まっても再試行できる (元ファイル削除済み %s)",
    async (removed) => {
      const training = await root();
      const { old, updated } = testRenameBundles();
      const taskRoot = await installTask(training, old);
      const retired = path.join(taskRoot, retiredTest);
      const backup = path.join(taskRoot, retiredBackup);
      const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
      vi.mocked(rm).mockImplementation(async (target, options) => {
        if (target !== retired || removed) await actual.rm(target, options);
        if (target === retired) throw new Error("interrupted");
      });

      await expect(installTask(training, updated)).rejects.toThrow("interrupted");
      expect(await readFile(backup, "utf8")).toBe("original test");
      expect(await readReceipt(taskRoot)).toMatchObject({
        contentHash: old.contentHash,
        updatingTo: updated.contentHash,
      });
      vi.mocked(rm).mockReset();

      await expect(installTask(training, updated)).resolves.toBe(taskRoot);
      await expect(readFile(retired)).rejects.toMatchObject({ code: "ENOENT" });
      expect(await readdir(path.dirname(backup))).toEqual(["old.test.ts"]);
      expect(await readFile(backup, "utf8")).toBe("original test");
      expect(await readFile(path.join(taskRoot, newTest), "utf8")).toBe("new test");
      expect(await readReceipt(taskRoot)).not.toHaveProperty("updatingTo");
    },
  );

  it("判定後に保存された退避対象を公開前に検出する", async () => {
    const training = await root();
    const { old, updated } = testRenameBundles();
    const taskRoot = await installTask(training, old);
    const retired = path.join(taskRoot, retiredTest);
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(writeFile).mockImplementationOnce(async (...args) => {
      await actual.writeFile(...args);
      await actual.writeFile(retired, "saved after planning");
    });

    const conflict = await conflictOf(installTask(training, updated));
    expect(conflict.files).toEqual([retiredTest]);
    expect(await readFile(retired, "utf8")).toBe("saved after planning");
    await expect(readFile(path.join(taskRoot, retiredBackup))).rejects.toMatchObject({
      code: "ENOENT",
    });
    await expect(readFile(path.join(taskRoot, newTest))).rejects.toMatchObject({ code: "ENOENT" });
    expect(await readReceipt(taskRoot)).not.toHaveProperty("updatingTo");
  });

  it.each([0, 1, 2, 3, 4, 5])(
    "%s ファイルの公開後に中断しても同じ更新を完了できる",
    async (stop) => {
      const training = await root();
      const manifest = { ...bundle.manifest, submit: { files: ["index.js", "other.js"] } };
      const before = {
        ...bundle,
        manifest,
        files: {
          ...bundle.files,
          "other.js": Buffer.from("old starter").toString("base64"),
          ".stella/task.json": Buffer.from(JSON.stringify(manifest)).toString("base64"),
        },
      };
      const taskRoot = await installTask(training, before);
      await writeFile(path.join(taskRoot, "index.js"), "learner code");
      await writeFile(path.join(taskRoot, "README.md"), "learner notes");

      const nextManifest = { ...manifest, title: "新しい課題" };
      const updated = {
        ...nextBundle({
          "README.md": "new readme",
          "other.js": "new starter",
          "new.txt": "new",
          ".stella/task.json": JSON.stringify(nextManifest),
        }),
        manifest: nextManifest,
      };
      const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
      let completed = 0;
      function stopIfNeeded() {
        if (completed === stop) throw new Error("interrupted");
        completed++;
      }
      vi.mocked(rename).mockImplementation(async (source, target) => {
        if (path.basename(String(source)) !== "updating-receipt") stopIfNeeded();
        await actual.rename(source, target);
      });
      vi.mocked(link).mockImplementation(async (...args) => {
        stopIfNeeded();
        await actual.link(...args);
      });

      await expect(installTask(training, updated)).rejects.toThrow("interrupted");
      expect(await readReceipt(taskRoot)).toMatchObject({
        contentHash: before.contentHash,
        updatingTo: updated.contentHash,
        files: makeHashes(before.files),
      });
      vi.mocked(rename).mockReset();
      vi.mocked(link).mockReset();

      await expect(installTask(training, updated)).resolves.toBe(taskRoot);
      expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
      expect(await readFile(path.join(taskRoot, "other.js"), "utf8")).toBe("new starter");
      expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("new readme");
      expect(await readFile(path.join(taskRoot, "new.txt"), "utf8")).toBe("new");
      expect(
        await readFile(path.join(taskRoot, ".stella/previous/aaaaaaaaaaaa/README.md"), "utf8"),
      ).toBe("learner notes");
      expect(await readReceipt(taskRoot)).toMatchObject({
        contentHash: updated.contentHash,
        files: makeHashes(updated.files),
      });
    },
  );

  it("以前の更新の控えが残っていても、読まずに更新できる", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const oldJournal = path.join(taskRoot, ".stella/.distribution-update");
    await mkdir(oldJournal);
    await writeFile(path.join(oldJournal, "plan.json"), "invalid json");
    const updated = nextBundle({ "README.md": "new readme" });

    await expect(installTask(training, updated)).resolves.toBe(taskRoot);
    expect(await readFile(path.join(oldJournal, "plan.json"), "utf8")).toBe("invalid json");
    expect((await readReceipt(taskRoot)).contentHash).toBe(updated.contentHash);
  });

  it("古いバージョンの編集対象が保護対象に変わっても、編集済みなら書く前に止める", async () => {
    const training = await root();
    const taskRoot = await installTask(training, {
      ...bundle,
      files: {
        ...bundle.files,
        ".stella/task.json": Buffer.from(JSON.stringify(bundle.manifest)).toString("base64"),
      },
    });
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    const manifest = { ...bundle.manifest, protected: ["index.js"] };
    const updated = {
      ...nextBundle({
        "README.md": "new readme",
        "index.js": "new starter",
        ".stella/task.json": JSON.stringify(manifest),
      }),
      manifest,
    };

    const conflict = await conflictOf(installTask(training, updated));
    expect(conflict.files).toEqual(["index.js"]);
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("課題文");
    expect((await readReceipt(taskRoot)).contentHash).toBe(bundle.contentHash);
  });

  it("古い設定が書き換えられていたら、保護対象に移った編集済みファイルを更新しない", async () => {
    const training = await root();
    const old = nextBundle({ ".stella/task.json": JSON.stringify(bundle.manifest) });
    old.contentHash = bundle.contentHash;
    const taskRoot = await installTask(training, old);
    const manifestPath = path.join(taskRoot, ".stella/task.json");
    const changedManifest = JSON.stringify({ ...bundle.manifest, title: "learner title" });
    await writeFile(manifestPath, changedManifest);
    await writeFile(path.join(taskRoot, "index.js"), "learner code");
    const manifest = { ...bundle.manifest, protected: ["index.js"] };
    const updated = {
      ...nextBundle({
        ".stella/task.json": JSON.stringify(manifest),
        "index.js": "new starter",
        "README.md": "new readme",
      }),
      manifest,
    };

    const conflict = await conflictOf(installTask(training, updated));
    expect(conflict.reason).toBe("updated");
    expect(conflict.files).toEqual(["index.js", ".stella/task.json"]);
    expect(await readFile(manifestPath, "utf8")).toBe(changedManifest);
    expect(await readFile(path.join(taskRoot, "index.js"), "utf8")).toBe("learner code");
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("課題文");
    expect(await readReceipt(taskRoot)).not.toHaveProperty("updatingTo");
  });

  it("新規ファイルの一時データが残っても、一覧に出さずに更新を再試行できる", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const updated = nextBundle({ "src/new.txt": "new" });
    vi.mocked(link).mockImplementationOnce(async (source) => {
      expect(path.dirname(path.dirname(String(source)))).toBe(path.join(taskRoot, ".stella"));
      expect(await readFile(source, "utf8")).toBe("new");
      const leftover = path.join(taskRoot, ".stella/.distribution-staging-interrupted");
      await mkdir(leftover);
      await writeFile(path.join(leftover, "file"), "previous temporary content");
      throw new Error("interrupted before publication");
    });

    await expect(installTask(training, updated)).rejects.toThrow("interrupted before publication");
    await expect(readFile(path.join(taskRoot, "src/new.txt"))).rejects.toMatchObject({
      code: "ENOENT",
    });
    expect(await readdir(path.join(taskRoot, "src"))).toEqual([]);
    const listed = await listFiles(taskRoot);
    expect(listed).toEqual(["README.md", "index.js"]);
    expect(
      matchEditableFiles(listed, { ...bundle.manifest, submit: { files: ["**/*"] } }).files,
    ).toEqual(listed);

    await expect(installTask(training, updated)).resolves.toBe(taskRoot);
    expect(await readFile(path.join(taskRoot, "src/new.txt"), "utf8")).toBe("new");
    expect(await readdir(path.join(taskRoot, "src"))).toEqual(["new.txt"]);
  });

  it("別の内容の写しがあれば、元の写しを残して別名で退避する", async () => {
    const training = await root();
    const old = nextBundle({ ".stella/task.json": JSON.stringify(bundle.manifest) });
    old.contentHash = bundle.contentHash;
    const taskRoot = await installTask(training, old);
    const backup = path.join(taskRoot, ".stella/previous/aaaaaaaaaaaa");
    const notes = "learner's current notes";
    await mkdir(backup, { recursive: true });
    await writeFile(path.join(backup, "README.md"), "earlier notes");
    await writeFile(path.join(taskRoot, "README.md"), notes);
    const updated = {
      ...nextBundle({ "README.md": "new readme" }),
      files: { ...old.files, "README.md": Buffer.from("new readme").toString("base64") },
    };

    await expect(installTask(training, updated)).resolves.toBe(taskRoot);
    expect(await readFile(path.join(backup, "README.md"), "utf8")).toBe("earlier notes");
    const suffix = sha256Hex(Buffer.from(notes)).slice(0, 12);
    expect(await readFile(path.join(backup, `README.md.${suffix}`), "utf8")).toBe(notes);
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("new readme");
  });

  it("ハードリンクが使えないフォルダーでも既存ファイルの更新と新規ファイルの追加ができる", async () => {
    vi.mocked(link).mockRejectedValue(
      Object.assign(new Error("hard link unsupported"), { code: "EPERM" }),
    );
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const updated = nextBundle({ "README.md": "new readme", "new.txt": "new" });

    await expect(installTask(training, updated)).resolves.toBe(taskRoot);
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("new readme");
    expect(await readFile(path.join(taskRoot, "new.txt"), "utf8")).toBe("new");
    expect((await readReceipt(taskRoot)).contentHash).toBe(updated.contentHash);
    expect(link).toHaveBeenCalledWith(expect.any(String), path.join(taskRoot, "new.txt"));
  });

  it("検査後に保存されたコードを置き換えず、配布の更新を止める", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const code = path.join(taskRoot, "index.js");
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(writeFile).mockImplementationOnce(async (...args) => {
      await actual.writeFile(...args);
      await actual.writeFile(code, "learner saved during update");
    });

    const updated = nextBundle({ "index.js": "new starter", "README.md": "new readme" });
    const { "README.md": readme, ...files } = updated.files;
    const conflict = await conflictOf(
      installTask(training, { ...updated, files: { "README.md": readme, ...files } }),
    );
    expect(conflict.files).toEqual(["index.js"]);
    expect(await readFile(code, "utf8")).toBe("learner saved during update");
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("課題文");
    expect((await readReceipt(taskRoot)).contentHash).toBe(bundle.contentHash);
    expect(await readdir(path.join(taskRoot, ".stella"))).not.toContain(".distribution-update");
  });

  it("公開中の保存も、そのファイルを置き換える直前に検出する", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const code = path.join(taskRoot, "index.js");
    const readmePath = path.join(taskRoot, "README.md");
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(rename).mockImplementation(async (source, target) => {
      await actual.rename(source, target);
      if (target === readmePath) await actual.writeFile(code, "learner saved after first file");
    });
    const updated = nextBundle({ "index.js": "new starter", "README.md": "new readme" });
    const { "README.md": readme, ...files } = updated.files;
    const conflict = await conflictOf(
      installTask(training, { ...updated, files: { "README.md": readme, ...files } }),
    );
    expect(conflict.files).toEqual(["index.js"]);
    expect(await readFile(code, "utf8")).toBe("learner saved after first file");
    expect(await readFile(readmePath, "utf8")).toBe("new readme");
    expect((await readReceipt(taskRoot)).contentHash).toBe(bundle.contentHash);
  });

  it("配布記録を更新できなくても、新規ファイルに保存された内容を残す", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const added = path.join(taskRoot, "new.txt");
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(rename).mockImplementation(async (source, target) => {
      if (
        target === path.join(taskRoot, receiptPath) &&
        path.basename(String(source)) !== "updating-receipt"
      ) {
        await actual.writeFile(added, "learner saved before receipt");
        throw new Error("receipt publish failed");
      }
      await actual.rename(source, target);
    });

    await expect(installTask(training, nextBundle({ "new.txt": "new" }))).rejects.toThrow(
      "receipt publish failed",
    );
    expect(await readFile(added, "utf8")).toBe("learner saved before receipt");
    expect((await readReceipt(taskRoot)).contentHash).toBe(bundle.contentHash);
  });

  it.each([false, true])(
    "更新中に保存すると同じバージョンへの再試行だけで編集を引き継ぐ (更新先が変更 %s)",
    async (changedTarget) => {
      const training = await root();
      const taskRoot = await installTask(training, bundle);
      const code = path.join(taskRoot, "index.js");
      const readme = path.join(taskRoot, "README.md");
      const receipt = path.join(taskRoot, receiptPath);
      const updated = nextBundle({ "index.js": "new starter", "README.md": "new readme" });
      const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
      vi.mocked(rename).mockImplementation(async (source, target) => {
        if (target === receipt && path.basename(String(source)) !== "updating-receipt") {
          expect(await actual.readFile(code, "utf8")).toBe("new starter");
          expect(await actual.readFile(readme, "utf8")).toBe("new readme");
          await actual.writeFile(code, "learner saved after replacement");
          throw new Error("receipt publish failed");
        }
        await actual.rename(source, target);
      });

      await expect(installTask(training, updated)).rejects.toThrow("receipt publish failed");
      const pending = {
        taskId: bundle.manifest.id,
        contentHash: bundle.contentHash,
        files: makeHashes(bundle.files),
        updatingTo: updated.contentHash,
      };
      expect(await readReceipt(taskRoot)).toEqual(pending);
      vi.mocked(rename).mockReset();

      if (changedTarget) {
        const newer = {
          ...nextBundle({ "index.js": "another starter", "README.md": "another readme" }),
          contentHash: "c".repeat(64),
        };
        const conflict = await conflictOf(installTask(training, newer));
        expect(conflict.reason).toBe("updated");
        expect(conflict.files).toEqual(["index.js", "README.md"]);
        expect(await readReceipt(taskRoot)).toEqual(pending);
      } else {
        await expect(installTask(training, updated)).resolves.toBe(taskRoot);
        expect(await readReceipt(taskRoot)).toEqual({
          taskId: bundle.manifest.id,
          contentHash: updated.contentHash,
          files: makeHashes(updated.files),
        });
      }
      expect(await readFile(code, "utf8")).toBe("learner saved after replacement");
      expect(await readFile(readme, "utf8")).toBe("new readme");
    },
  );

  it("設定の公開後に中断しても、古い編集対象だったコードを残せる", async () => {
    const training = await root();
    const old = {
      ...nextBundle({ ".stella/task.json": JSON.stringify(bundle.manifest) }),
      contentHash: bundle.contentHash,
    };
    const taskRoot = await installTask(training, old);
    const code = path.join(taskRoot, "index.js");
    await writeFile(code, "learner code");
    const manifest = { ...bundle.manifest, protected: ["index.js"] };
    const updated = {
      ...nextBundle({ ".stella/task.json": JSON.stringify(manifest) }),
      manifest,
    };
    const receipt = path.join(taskRoot, receiptPath);
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(rename).mockImplementation(async (source, target) => {
      if (target === receipt && path.basename(String(source)) !== "updating-receipt")
        throw new Error("receipt publish failed");
      await actual.rename(source, target);
    });

    await expect(installTask(training, updated)).rejects.toThrow("receipt publish failed");
    expect(await readReceipt(taskRoot)).toMatchObject({
      updatingTo: updated.contentHash,
      updatingEditable: ["index.js"],
    });
    expect(await readFile(path.join(taskRoot, ".stella/task.json"), "utf8")).toBe(
      JSON.stringify(manifest),
    );
    vi.mocked(rename).mockReset();

    await expect(installTask(training, updated)).resolves.toBe(taskRoot);
    expect(await readFile(code, "utf8")).toBe("learner code");
    expect(await readReceipt(taskRoot)).toEqual({
      taskId: manifest.id,
      contentHash: updated.contentHash,
      files: makeHashes(updated.files),
    });
  });

  it.each(["replace", "retire"])("公開直前に未保存になった対象を変更しない (%s)", async (kind) => {
    const training = await root();
    const { old, updated } = testRenameBundles();
    const original = kind === "retire" ? old : bundle;
    const taskRoot = await installTask(training, original);
    const changed = kind === "retire" ? updated : nextBundle({ "index.js": "new starter" });
    const file = kind === "retire" ? retiredTest : "index.js";
    let dirty = false;
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(rename).mockImplementation(async (source, target) => {
      await actual.rename(source, target);
      if (path.basename(String(source)) === "updating-receipt") dirty = true;
    });
    const beforeUpdate = vi.fn(async () => expect(dirty).toBe(false));
    const conflict = await conflictOf(
      installTask(training, changed, {
        beforeUpdate,
        beforeReplace: async (root, rel) => {
          if (rel === file && dirty) throw new TaskInstallConflict("unsaved", root, [rel]);
        },
      }),
    );

    expect(beforeUpdate).toHaveBeenCalled();
    expect(conflict).toMatchObject({ reason: "unsaved", files: [file] });
    expect(await readFile(path.join(taskRoot, file), "utf8")).toBe(
      kind === "retire" ? "original test" : "starter",
    );
    expect(await readReceipt(taskRoot)).toMatchObject({
      contentHash: original.contentHash,
      updatingTo: changed.contentHash,
    });
  });

  it.each(["replace", "retire"])(
    "未保存の確認中に保存された内容を公開直前の照合で保持する (%s)",
    async (kind) => {
      const training = await root();
      const { old, updated } = testRenameBundles();
      const original = kind === "retire" ? old : bundle;
      const taskRoot = await installTask(training, original);
      const changed = kind === "retire" ? updated : nextBundle({ "index.js": "new starter" });
      const file = kind === "retire" ? retiredTest : "index.js";
      const contents = "saved during the guard";

      const conflict = await conflictOf(
        installTask(training, changed, {
          beforeReplace: async (root, rel) => {
            if (rel === file) await writeFile(path.join(root, rel), contents);
          },
        }),
      );

      expect(conflict).toMatchObject({ reason: "occupied", files: [file] });
      expect(await readFile(path.join(taskRoot, file), "utf8")).toBe(contents);
      expect(await readReceipt(taskRoot)).toMatchObject({
        contentHash: original.contentHash,
        updatingTo: changed.contentHash,
      });
    },
  );

  it("新規公開の直前に同じファイルができても上書きせずに続ける", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const added = path.join(taskRoot, "new.txt");
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(link).mockImplementationOnce(async (source, target) => {
      await actual.writeFile(added, "new");
      await actual.link(source, target);
    });
    const updated = nextBundle({ "new.txt": "new" });

    await expect(installTask(training, updated)).resolves.toBe(taskRoot);
    expect(await readFile(added, "utf8")).toBe("new");
    expect((await readReceipt(taskRoot)).contentHash).toBe(updated.contentHash);
  });

  it("ハードリンクが使えず、確認前に別の内容が置かれたら衝突として保持する", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const added = path.join(taskRoot, "new.txt");
    vi.mocked(link).mockImplementationOnce(async () => {
      await writeFile(added, "learner file");
      throw Object.assign(new Error("hard link unsupported"), { code: "ENOTSUP" });
    });

    const updated = nextBundle({ "new.txt": "distributed file" });
    const conflict = await conflictOf(installTask(training, updated));
    expect(conflict).toMatchObject({ reason: "occupied", files: ["new.txt"] });
    expect(rename).not.toHaveBeenCalledWith(expect.anything(), added);
    expect(await readFile(added, "utf8")).toBe("learner file");
    expect(await readReceipt(taskRoot)).toMatchObject({
      contentHash: bundle.contentHash,
      updatingTo: updated.contentHash,
    });
  });

  it("前のハッシュが取得できないときは更新しない", async () => {
    const training = await root();
    const taskRoot = await installTask(training, bundle);
    const old = { taskId: bundle.manifest.id, contentHash: bundle.contentHash };
    await writeFile(path.join(taskRoot, receiptPath), JSON.stringify(old));
    const loadRevisionFiles = vi.fn().mockRejectedValue(new Error("404"));
    const conflict = await conflictOf(
      installTask(training, nextBundle({ "README.md": "new readme" }), { loadRevisionFiles }),
    );
    expect(loadRevisionFiles).toHaveBeenCalledWith(old.taskId, old.contentHash);
    expect(conflict.reason).toBe("updated");
    expect(await readReceipt(taskRoot)).toEqual(old);
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("課題文");
  });
  it("学習フォルダーから課題フォルダーの途中がリンクなら、控えたファイルを書かない", async () => {
    const training = await root();
    const outside = await root();
    const taskDir = path.join(outside, "unit", "q1");
    await mkdir(path.join(taskDir, ".stella"), { recursive: true });
    await symlink(outside, path.join(training, "course"));
    await writeFile(
      path.join(taskDir, ".stella", "distribution.json"),
      JSON.stringify({
        taskId: bundle.manifest.id,
        contentHash: bundle.contentHash,
        deferred: { "index.js": null },
      }),
    );
    const taskRoot = path.join(training, "course", "unit", "q1");
    await expect(releaseDeferredFiles(training, taskRoot, bundle)).rejects.toThrow(
      "通常のフォルダーが必要です",
    );
    await expect(readFile(path.join(taskDir, "index.js"))).rejects.toMatchObject({
      code: "ENOENT",
    });
    expect(await readFile(path.join(taskDir, ".stella", "distribution.json"), "utf8")).toContain(
      "deferred",
    );
  });
  it("配布先が既存のリンクなら書き込まない", async () => {
    const training = await root();
    const elsewhere = await root();
    await symlink(elsewhere, path.join(training, "course"));
    await expect(installTask(training, bundle)).rejects.toThrow("通常のフォルダー");
    expect(await readdir(elsewhere)).toEqual([]);
  });
  it("学習フォルダー自体はリンクでもよく、返すパスは学習フォルダーの表記にそろえる", async () => {
    const real = await root();
    const holder = await root();
    const training = path.join(holder, "web-training");
    await symlink(real, training);
    const taskRoot = await installTask(training, bundle);
    expect(taskRoot).toBe(path.join(training, "course/unit/q1"));
    expect(await readFile(path.join(real, "course/unit/q1/README.md"), "utf8")).toBe("課題文");
  });
  it("配布記録が無い課題フォルダーでは、同じ名前のファイルを上書きせず衝突を示す", async () => {
    const training = await root();
    const installed = await installTask(training, bundle);
    await writeFile(path.join(installed, "index.js"), "learner code");
    await rm(path.join(installed, ".stella/distribution.json"));
    const conflict = await conflictOf(installTask(training, bundle));
    expect(conflict.reason).toBe("occupied");
    expect(conflict.target).toBe(installed);
    expect(conflict.files.sort()).toEqual([".stella/task.json", "README.md", "index.js"]);
    expect(conflict.message).toContain("衝突");
    expect(await readFile(path.join(installed, "index.js"), "utf8")).toBe("learner code");
  });
  it("途中がファイルで塞がれていても、そのパスを衝突として示す", async () => {
    const training = await root();
    const target = path.join(training, "course/unit/q1");
    await mkdir(target, { recursive: true });
    await writeFile(path.join(target, ".stella"), "not a folder");
    const conflict = await conflictOf(installTask(training, bundle));
    expect(conflict.files).toEqual([".stella"]);
  });
  it("配布記録の親がリンクなら記録を読まずに止める", async () => {
    const training = await root();
    const elsewhere = await root();
    const installed = await installTask(training, bundle);
    await rm(path.join(installed, ".stella"), { recursive: true });
    await writeFile(
      path.join(elsewhere, "distribution.json"),
      JSON.stringify({ taskId: bundle.manifest.id, contentHash: bundle.contentHash }),
    );
    await symlink(elsewhere, path.join(installed, ".stella"));
    await expect(installTask(training, bundle)).rejects.toThrow("通常のフォルダー");
  });
  it.each(["README.md", ".stella/task.json"])(
    "%s が欠けていたら不足として示し、学習者の編集を保持する",
    async (file) => {
      const training = await root();
      const installed = await installTask(training, bundle);
      await writeFile(path.join(installed, "index.js"), "learner code");
      await rm(path.join(installed, file));
      const conflict = await conflictOf(installTask(training, bundle));
      expect(conflict.reason).toBe("damaged");
      expect(conflict.files).toEqual([file]);
      expect(await readFile(path.join(installed, "index.js"), "utf8")).toBe("learner code");
    },
  );
  it("配布中の書き込み失敗は未完成の課題を残さず、再試行できる", async () => {
    const training = await root();
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(writeFile)
      .mockImplementationOnce(actual.writeFile)
      .mockRejectedValueOnce(new Error("disk full"));
    await expect(installTask(training, bundle)).rejects.toThrow("disk full");
    expect(await readdir(path.join(training, "course/unit"))).toEqual([]);
    const installed = await installTask(training, bundle);
    expect(await readFile(path.join(installed, "README.md"), "utf8")).toBe("課題文");
  });
  it("公開直前の失敗でも未完成の課題を残さず、再試行できる", async () => {
    const training = await root();
    vi.mocked(rename).mockRejectedValueOnce(new Error("publish failed"));
    await expect(installTask(training, bundle)).rejects.toThrow("publish failed");
    expect(await readdir(path.join(training, "course/unit"))).toEqual([]);
    const installed = await installTask(training, bundle);
    expect(await readFile(path.join(installed, "index.js"), "utf8")).toBe("starter");
  });
  it("空のフォルダーにも、同じ名前の無い学習者のファイルの横にも配り、そのファイルは残す", async () => {
    const training = await root();
    const target = path.join(training, "course/unit/q1");
    await mkdir(target, { recursive: true });
    expect(await installTask(training, bundle)).toBe(target);
    await rm(target, { recursive: true });
    await mkdir(target);
    await writeFile(path.join(target, "notes.txt"), "learner notes");
    expect(await installTask(training, bundle)).toBe(target);
    expect(await readFile(path.join(target, "notes.txt"), "utf8")).toBe("learner notes");
    expect(await readFile(path.join(target, "index.js"), "utf8")).toBe("starter");
    expect(
      JSON.parse(await readFile(path.join(target, ".stella/distribution.json"), "utf8")),
    ).toEqual({
      taskId: bundle.manifest.id,
      contentHash: bundle.contentHash,
      files: makeHashes(bundle.files),
    });
  });
  it("学習者のファイルの横に配る途中で失敗したら、自分が作ったものだけを片付ける", async () => {
    const training = await root();
    const target = path.join(training, "course/unit/q1");
    await mkdir(target, { recursive: true });
    await writeFile(path.join(target, "notes.txt"), "learner notes");
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(writeFile)
      .mockImplementationOnce(actual.writeFile)
      .mockImplementationOnce(actual.writeFile)
      .mockRejectedValueOnce(new Error("disk full"));
    await expect(installTask(training, bundle)).rejects.toThrow("disk full");
    expect(await readdir(target)).toEqual(["notes.txt"]);
  });
  it("再オープン時に配布ファイルが外へのリンクなら不足として示す", async () => {
    const training = await root();
    const elsewhere = await root();
    const installed = await installTask(training, bundle);
    await writeFile(path.join(elsewhere, "README.md"), "outside");
    await rm(path.join(installed, "README.md"));
    await symlink(path.join(elsewhere, "README.md"), path.join(installed, "README.md"));
    const conflict = await conflictOf(installTask(training, bundle));
    expect(conflict.reason).toBe("damaged");
    expect(conflict.files).toEqual(["README.md"]);
  });
  it("再オープン時に配布ファイルが課題フォルダーの中へのリンクでも不足として示す", async () => {
    const training = await root();
    const withTests: TaskBundle = {
      ...bundle,
      files: { ...bundle.files, "tests/a.test.js": Buffer.from("test").toString("base64") },
    };
    const installed = await installTask(training, withTests);
    await writeFile(path.join(installed, "notes.txt"), "learner notes");
    await rm(path.join(installed, "README.md"));
    await symlink(path.join(installed, "notes.txt"), path.join(installed, "README.md"));
    // 途中のフォルダーがリンクでも同じ (中身が同じでも配布物とはみなさない)。
    await rename(path.join(installed, "tests"), path.join(installed, "my-tests"));
    await symlink(path.join(installed, "my-tests"), path.join(installed, "tests"));
    const conflict = await conflictOf(installTask(training, withTests));
    expect(conflict.reason).toBe("damaged");
    expect(conflict.files.sort()).toEqual(["README.md", "tests/a.test.js"]);
  });
  it("横に配る途中でフォルダーをリンクに差し替えられても、学習フォルダーの外に書かない", async () => {
    const training = await root();
    const elsewhere = await root();
    const target = path.join(training, "course/unit/q1");
    await mkdir(target, { recursive: true });
    await writeFile(path.join(target, "notes.txt"), "learner notes");
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    // 最初のファイル (index.js) を書いた直後、用意済みの .stella を外へのリンクに差し替える。
    vi.mocked(writeFile).mockImplementationOnce(async (...args) => {
      await actual.writeFile(...args);
      await actual.rename(path.join(target, ".stella"), path.join(target, ".stella-moved"));
      await symlink(elsewhere, path.join(target, ".stella"));
    });
    await expect(installTask(training, bundle)).rejects.toThrow("通常のフォルダー");
    expect(await readdir(elsewhere)).toEqual([]);
    expect(await readFile(path.join(target, "notes.txt"), "utf8")).toBe("learner notes");
    // 自分が書いたファイルは片付ける。
    expect((await readdir(target)).sort()).toEqual([".stella", ".stella-moved", "notes.txt"]);
  });
  it("初めての配布の途中で親フォルダーをリンクに差し替えられても、外に書かない", async () => {
    const training = await root();
    const elsewhere = await root();
    const unit = path.join(training, "course/unit");
    await mkdir(unit, { recursive: true });
    const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
    vi.mocked(writeFile).mockImplementationOnce(async (...args) => {
      await actual.writeFile(...args);
      await actual.rename(unit, path.join(training, "course/unit-moved"));
      await symlink(elsewhere, unit);
    });
    await expect(installTask(training, bundle)).rejects.toThrow("通常のフォルダー");
    expect(await readdir(elsewhere)).toEqual([]);
  });
  it.each([".stella/support.json", ".stella/distribution.json", "private/solution.js", "./x.js"])(
    "配布物に %s があれば配らない",
    async (rel) => {
      const training = await root();
      const files = { ...bundle.files, [rel]: Buffer.from("x").toString("base64") };
      await expect(installTask(training, { ...bundle, files })).rejects.toThrow();
      expect(await readdir(training)).toEqual([]);
    },
  );
});

describe("問題つきの課題の配布", () => {
  const manifest = {
    ...bundle.manifest,
    problemSteps: true as const,
    problems: [
      { id: "q01", title: "問1" },
      { id: "q02", title: "問2" },
    ],
    submit: { files: ["src/**/*.ts"] },
    protected: ["package.json", "tests/**"],
  };
  const withProblems = {
    ...bundle,
    manifest,
    files: Object.fromEntries(
      Object.entries({
        ...Object.fromEntries(
          Object.entries(bundle.files).map(([name, encoded]) => [
            name,
            Buffer.from(encoded, "base64").toString(),
          ]),
        ),
        "package.json": "{}",
        "src/q01.ts": "starter 1",
        "tests/q01.test.ts": "test 1",
        "src/q02.ts": "starter 2",
        "tests/q02.test.ts": "test 2",
        ".stella/task.json": JSON.stringify(manifest),
      }).map(([name, contents]) => [name, Buffer.from(contents).toString("base64")]),
    ),
  };

  it("最初に全問のファイルを書き、配布記録に deferred を残さない", async () => {
    const taskRoot = await installTask(await root(), withProblems);
    expect(await readdir(path.join(taskRoot, "src"))).toEqual(["q01.ts", "q02.ts"]);
    expect(await readdir(path.join(taskRoot, "tests"))).toEqual(["q01.test.ts", "q02.test.ts"]);
    const record = await readReceipt(taskRoot);
    expect(record.deferred).toBeUndefined();
    expect(record.files).toEqual(makeHashes(withProblems.files));
  });

  it("古い deferred の記録は、次に開くと全ファイルを書き出して記録から外す", async () => {
    const training = await root();
    const taskRoot = await installTask(training, withProblems);
    await writeFile(path.join(taskRoot, "src/q01.ts"), "learner answer");
    await rm(path.join(taskRoot, "src/q02.ts"));
    await rm(path.join(taskRoot, "tests/q02.test.ts"));
    const record = await readReceipt(taskRoot);
    const files = { ...record.files };
    delete files["src/q02.ts"];
    delete files["tests/q02.test.ts"];
    await writeFile(
      path.join(taskRoot, receiptPath),
      JSON.stringify({
        ...record,
        files,
        deferred: { "src/q02.ts": null, "tests/q02.test.ts": null },
      }),
    );

    expect(await installTask(training, withProblems)).toBe(taskRoot);

    expect(await readFile(path.join(taskRoot, "src/q01.ts"), "utf8")).toBe("learner answer");
    expect(await readFile(path.join(taskRoot, "src/q02.ts"), "utf8")).toBe("starter 2");
    expect(await readFile(path.join(taskRoot, "tests/q02.test.ts"), "utf8")).toBe("test 2");
    const migrated = await readReceipt(taskRoot);
    expect(migrated.deferred).toBeUndefined();
    expect(migrated.files).toEqual(makeHashes(withProblems.files));
  });

  it("files の無い古い記録はハッシュを作らず、次の更新は版の照合に戻る", async () => {
    const training = await root();
    const taskRoot = await installTask(training, withProblems);
    await writeFile(path.join(taskRoot, "src/q01.ts"), "learner answer");
    const record = await readReceipt(taskRoot);
    await rm(path.join(taskRoot, "README.md"));
    await rm(path.join(taskRoot, ".stella/task.json"));
    const { files: recordedFiles, ...withoutFiles } = record;
    await writeFile(
      path.join(taskRoot, receiptPath),
      JSON.stringify({
        ...withoutFiles,
        deferred: { "README.md": null, ".stella/task.json": null },
      }),
    );

    expect(await installTask(training, withProblems)).toBe(taskRoot);
    const migrated = await readReceipt(taskRoot);
    expect(migrated.deferred).toBeUndefined();
    expect(migrated.files).toBeUndefined();
    expect(await readFile(path.join(taskRoot, "src/q01.ts"), "utf8")).toBe("learner answer");
    expect(await readFile(path.join(taskRoot, "README.md"), "utf8")).toBe("課題文");

    const updatedManifest = { ...manifest, title: "更新した課題" };
    const updated = {
      ...withProblems,
      contentHash: "c".repeat(64),
      manifest: updatedManifest,
      files: {
        ...withProblems.files,
        ".stella/task.json": Buffer.from(JSON.stringify(updatedManifest)).toString("base64"),
      },
    };
    const loadRevisionFiles = vi.fn(async () => recordedFiles);
    await expect(installTask(training, updated, { loadRevisionFiles })).resolves.toBe(taskRoot);
    expect(loadRevisionFiles).toHaveBeenCalledWith(manifest.id, withProblems.contentHash);
    expect(await readFile(path.join(taskRoot, "src/q01.ts"), "utf8")).toBe("learner answer");
  });
});
