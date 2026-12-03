import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { parsePublicTaskBundle } from "../../shared/src/tasks/catalog.js";
import { mutantsFail, solutionPasses } from "../scripts/lib/task-run-check.js";
import { buildContentManifest } from "./manifest.js";

/** 見本の課題の解答例・誤答と評価項目を一時の教材で検査する。 */
const content = join(dirname(fileURLToPath(import.meta.url)), "..");
const sample = join(content, "src/__fixtures__/format2-sample");
const SAMPLE_TASK = "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page";
const MARKER = "TASK_PRIVATE_MARKER";
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "stella-task-fixture-"));
  roots.push(root);
  mkdirSync(join(root, "stages"));
  cpSync(sample, join(root, "stages/dev-env-basics"), {
    recursive: true,
  });
  for (const name of ["skills.json", "patterns.json", "environments", "sources"])
    cpSync(join(content, name), join(root, name), { recursive: true });
  return root;
}

const sampleDefinition = () =>
  JSON.parse(
    readFileSync(join(sample, "modules/m0-first-page/tasks/q01-first-page/task.json"), "utf8"),
  ) as Record<string, unknown>;

/** 見本の単元に課題を 1 問置く。`patch` で task.json を書き換える。 */
function addTask(
  root: string,
  name: string,
  heading: string,
  patch: Record<string, unknown> = {},
): string {
  const dir = join(root, SAMPLE_TASK, "..", name);
  const html = (text: string) =>
    `<!doctype html>\n<html lang="ja">\n<head><meta charset="utf-8"><title>課題</title></head>\n<body><h1>${text}</h1></body>\n</html>\n`;
  const files: Record<string, string> = {
    "README.md": `# 課題 ${name}\n\n\`index.html\` の見出しを「${heading}」に変えます。\n`,
    "hints.md": "",
    "starter/index.html": html("ここを変更します"),
    "tests/README.md": "# 手元の確認\n",
    "private/solution/index.html": html(heading),
    "private/explanation.md": `${MARKER} 解説\n`,
    "private/review.md": `${MARKER} 観点\n`,
    // 典型的な誤答 (見出しを変え忘れる)。
    "private/mutants/m01-unchanged/index.html": html("ここを変更します"),
  };
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), text);
  }
  const base = sampleDefinition();
  writeFileSync(
    join(dir, "task.json"),
    JSON.stringify({
      ...base,
      id: `dev-env-basics/m0-first-page/${name}`,
      title: `課題 ${name}`,
      support: { hintLevels: 0, solutionUnlock: "passed" },
      static: {
        checks: [
          { type: "html-document", path: "index.html" },
          { type: "element-text", path: "index.html", tag: "h1", text: heading, match: "exact" },
        ],
      },
      ...patch,
    }),
  );
  return dir;
}

describe("評価項目の直し方ガイド", () => {
  it.each(["見本の課題", "追加の課題"])("解答例の行を写した ok はエラーになる (%s)", (example) => {
    const root = fixture();
    const dir =
      example === "追加の課題"
        ? addTask(root, "q02-guide", "案内の見出し")
        : join(root, SAMPLE_TASK);
    const file = join(dir, "task.json");
    const raw = JSON.parse(readFileSync(file, "utf8"));
    const rubric = raw.review.rubric[0];
    const solutionFile = join(dir, "private/solution/index.html");
    // 一行で通常の照合に必要な字句数になるよう、見出しに属性を足す。
    const solution = readFileSync(solutionFile, "utf8").replace("<h1>", '<h1 class="page-title">');
    writeFileSync(solutionFile, solution);
    const copied = solution.split("\n").find((line) => line.includes("<h1 "));
    if (!copied) throw new Error("解答例に見出しの行がありません");

    rubric.guide = {
      title: "見出しを指定のタグで書く",
      problem: "見出しが段落になっています。",
      why: "見出しのタグは文書の構造を表します。",
      example: { context: "公園の案内ページ", ng: "<p>公園案内</p>", ok: copied },
    };
    writeFileSync(file, JSON.stringify(raw));
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      `review.rubric[${rubric.id}].guide.example.ok: 解答例と重なる記述があります`,
    );

    writeFileSync(join(dir, "tests/guide-example.md"), copied);
    expect(() => buildContentManifest(join(root, "stages"))).not.toThrow();
  });

  it("ガイドだけを足すと定義に入り、課題の内容ハッシュが変わる", () => {
    const root = fixture();
    const file = join(root, SAMPLE_TASK, "task.json");
    const raw = JSON.parse(readFileSync(file, "utf8"));
    const load = () => {
      const task = buildContentManifest(join(root, "stages")).tasks.find(
        (t) => t.definition.id === raw.id,
      );
      if (!task) throw new Error("見本の課題がありません");
      return task;
    };
    const before = load();
    expect(before.definition.review.rubric[0]).not.toHaveProperty("guide");
    const guide = {
      title: "見出しを指定のタグで書く",
      problem: "見出しが段落になっています。",
      why: "見出しのタグは文書の構造を表します。",
    };
    raw.review.rubric[0].guide = guide;
    writeFileSync(file, JSON.stringify(raw));

    const after = load();
    expect(after.definition.review.rubric[0].guide).toEqual(guide);
    expect(after.bundle.files).toEqual(before.bundle.files);
    expect(after.bundle.contentHash).not.toBe(before.bundle.contentHash);
  });
});

describe("通常課題の解答例・誤答・パターン", () => {
  const gitPatch = {
    runner: "git-record",
    git: { checks: [{ type: "committed", paths: ["index.html"] }] },
  };
  const writeMarker = (dir: string, rel: string, value: string) => {
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), value);
  };

  it("解答例の削除指定を素材から分け、公開 bundle と解答表示用素材に含めない", async () => {
    const root = fixture();
    const dir = join(root, SAMPLE_TASK);
    const control = '{ "remove": ["memo.txt"] }\n';
    writeMarker(dir, "starter/memo.txt", "引き継ぎメモ\n");
    writeMarker(dir, "private/solution/.stella-solution.json", control);
    const taskFile = join(dir, "task.json");
    const definition = JSON.parse(readFileSync(taskFile, "utf8"));
    definition.static.checks.push({ type: "file-absent", path: "memo.txt" });
    writeFileSync(taskFile, JSON.stringify(definition));
    const task = buildContentManifest(join(root, "stages")).tasks.find(
      (t) => t.definition.id === definition.id,
    );
    if (!task) throw new Error("見本の課題がありません");
    expect(task.solutionRemoves).toEqual(["memo.txt"]);
    for (const value of [
      task.bundle.files,
      parsePublicTaskBundle(task.bundle),
      task.privateFiles,
    ]) {
      expect(JSON.stringify(value)).not.toContain(".stella-solution.json");
      expect(JSON.stringify(value)).not.toContain(Buffer.from(control).toString("base64"));
    }
    // ヒント・解答 API と AI レビューは、この privateFiles の solution/ だけを素材にする。
    expect(Object.keys(task.privateFiles).filter((key) => key.startsWith("solution/"))).toEqual([
      "solution/index.html",
    ]);
    await expect(solutionPasses(task, task.bundle.files, "配布ファイル")).resolves.toBeUndefined();
  });

  it("誤答の削除だけの指定も読み、解答に重ねたあとに適用する", async () => {
    const root = fixture();
    const dir = addTask(root, "q02-remove", "削除");
    writeMarker(
      dir,
      "private/mutants/m02-remove/.stella-solution.json",
      '{"remove":["index.html"]}',
    );
    const task = buildContentManifest(join(root, "stages")).tasks.find((t) => t.directory === dir);
    if (!task) throw new Error("課題がありません");
    expect(task.mutants?.["m02-remove"]).toEqual({});
    expect(task.mutantRemoves).toEqual({ "m02-remove": ["index.html"] });
    expect(JSON.stringify(task.bundle)).not.toContain(".stella-solution.json");
    expect(JSON.stringify(task.privateFiles)).not.toContain(".stella-solution.json");
    expect(await mutantsFail(task)).toBe(2);
  });

  it.each([
    ".stella-solution.json",
    "private/.stella-solution.json",
    "starter/.stella-solution.json",
    "tests/.stella-solution.json",
    "private/solution/nested/.stella-solution.json",
    "private/mutants/m02-control/nested/.stella-solution.json",
  ])("解答例・誤答の直下以外の削除指定を拒む: %s", (rel) => {
    const root = fixture();
    const dir = addTask(root, "q02-remove", "削除");
    writeMarker(dir, rel, '{"remove":["index.html"]}');
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(/解答例・誤答の直下/);
  });

  it.each([
    "null",
    "[]",
    "true",
    '"text"',
    "{",
    "{}",
    '{"remove":[]}',
    '{"remove":"index.html"}',
    '{"remove":[null]}',
    '{"remove":[""]}',
    '{"remove":[" "]}',
    '{"remove":["../index.html"]}',
    '{"remove":["nested/../index.html"]}',
    '{"remove":["/index.html"]}',
    '{"remove":["C:/index.html"]}',
    '{"remove":["."]}',
    '{"remove":["./index.html"]}',
    '{"remove":["*.html"]}',
    '{"remove":["index.html"],"unknown":true}',
    JSON.stringify({ remove: ["nested\\index.html"] }),
  ])("解答例・誤答の不正な削除指定を読み込み時に拒む: %s", (value) => {
    for (const rel of ["private/solution", "private/mutants/m02-control"]) {
      const root = fixture();
      const dir = addTask(root, "q02-remove", "削除");
      writeMarker(dir, `${rel}/.stella-solution.json`, value);
      expect(() => buildContentManifest(join(root, "stages"))).toThrow();
    }
  });

  it.each(["tests/README.md", "README.md", ".stella/task.json", ".git/config"])(
    "削除指定でもテスト・管理情報を壊せない: %s",
    (path) => {
      for (const rel of ["private/solution", "private/mutants/m02-control"]) {
        const root = fixture();
        const dir = addTask(root, "q02-remove", "削除");
        writeMarker(dir, `${rel}/.stella-solution.json`, JSON.stringify({ remove: [path] }));
        expect(() => buildContentManifest(join(root, "stages"))).toThrow(/protected.*管理ファイル/);
      }
    },
  );

  it("誤答では存在しないファイルの削除指定も拒む", () => {
    const root = fixture();
    const dir = addTask(root, "q02-remove", "削除");
    writeMarker(
      dir,
      "private/mutants/m02-control/.stella-solution.json",
      '{"remove":["other.html"]}',
    );
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      /starter・解答例にあるファイルだけ/,
    );
  });

  it.each([
    {},
    { skipCommit: true, skipGitignore: false, skipIdentity: false },
    { skipCommit: false, skipGitignore: true, skipIdentity: true },
  ])("git-record の誤答直下の制御ファイルを読み、公開しない: %j", (config) => {
    const root = fixture();
    const dir = addTask(root, "q02-git", "Git", gitPatch);
    const rel = "private/mutants/m02-control/.stella-mutant.json";
    const encoded = Buffer.from(JSON.stringify(config)).toString("base64");
    writeMarker(dir, rel, JSON.stringify(config));
    const task = buildContentManifest(join(root, "stages")).tasks.find((t) => t.directory === dir);
    expect(task).toBeDefined();
    if (!task) throw new Error("課題がありません");
    expect(task.mutants?.["m02-control"]).toEqual({ ".stella-mutant.json": encoded });
    expect(JSON.stringify(task.bundle)).not.toContain(".stella-mutant.json");
    expect(JSON.stringify(parsePublicTaskBundle(task.bundle))).not.toContain(".stella-mutant.json");
    expect(JSON.stringify(task.privateFiles)).not.toContain(".stella-mutant.json");
  });

  it("ほかの runner では starter に同名ファイルがあっても拒む", () => {
    const root = fixture();
    const dir = addTask(root, "q02-static", "静的");
    writeMarker(dir, "private/mutants/m02-control/.stella-mutant.json", "{}");
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(/git-record.*直下/);
    writeMarker(dir, "starter/.stella-mutant.json", "{}");
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(/git-record.*直下/);
  });

  it.each([
    ".stella-mutant.json",
    "private/.stella-mutant.json",
    "starter/.stella-mutant.json",
    "tests/.stella-mutant.json",
    "private/solution/.stella-mutant.json",
    "private/mutants/m02-control/nested/.stella-mutant.json",
  ])("git-record でも誤答直下以外では拒む: %s", (rel) => {
    const root = fixture();
    const dir = addTask(root, "q02-git", "Git", gitPatch);
    writeMarker(dir, rel, "{}");
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(/git-record.*直下/);
  });

  it.each([
    "null",
    "[]",
    "true",
    "1",
    '"text"',
    "{",
    '{"unknown":true}',
    '{"skipCommit":1}',
    '{"skipIdentity":"true"}',
    '{"skipGitignore":null}',
    '{"skipCommit":{}}',
    '{"skipIdentity":[]}',
  ])("読み込み時に不正な制御ファイルを拒む: %s", (value) => {
    const root = fixture();
    const dir = addTask(root, "q02-git", "Git", gitPatch);
    writeMarker(dir, "private/mutants/m02-control/.stella-mutant.json", value);
    expect(() => buildContentManifest(join(root, "stages"))).toThrow();
  });

  it("台帳にないパターンを通常課題に指定すると落とす", () => {
    const root = fixture();
    addTask(root, "q02-unknown-pattern", "パターンの確認", { pattern: "unknown-pattern" });
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(/未知のパターン/);
  });

  it("パターンの台帳の重複を落とす", () => {
    const root = fixture();
    const patterns = JSON.parse(readFileSync(join(root, "patterns.json"), "utf8")) as unknown[];
    writeFileSync(join(root, "patterns.json"), JSON.stringify([...patterns, ...patterns]));
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(/重複/);
  });

  it("誤答には受講者が書き換えるファイルだけを置ける", () => {
    for (const [rel, message] of [
      ["tests/README.md", /protected/],
      ["other.html", /starter・解答例にあるファイルだけ/],
    ] as const) {
      const root = fixture();
      const dir = addTask(root, "q02-bad", "誤答の誤り");
      mkdirSync(dirname(join(dir, "private/mutants/m02", rel)), { recursive: true });
      writeFileSync(join(dir, "private/mutants/m02", rel), "x");
      expect(() => buildContentManifest(join(root, "stages"))).toThrow(message);
    }
    // 誤答は配布一式にも非公開の素材 (D1) にも入れない。
    const root = fixture();
    const dir = addTask(root, "q02-ok", "誤答あり");
    const task = buildContentManifest(join(root, "stages")).tasks.find((t) => t.directory === dir);
    expect(Object.keys(task?.mutants ?? {})).toEqual(["m01-unchanged"]);
    expect(Object.keys(task?.privateFiles ?? {}).some((k) => k.includes("mutants"))).toBe(false);
    expect(Object.keys(task?.bundle.files ?? {}).some((k) => k.includes("mutants"))).toBe(false);
  });

  it("誤答は解答例に重ねて手元の検査で落ちることを確かめ、通ってしまう誤答を落とす", async () => {
    const root = fixture();
    const dir = addTask(root, "q02-check", "確かめる");
    const load = () =>
      buildContentManifest(join(root, "stages")).tasks.find((t) => t.directory === dir);
    const task = load();
    if (!task) throw new Error("課題がありません");
    expect(await mutantsFail(task)).toBe(1);
    // 解答例と同じ見出しの「誤答」はテストで落ちない (テストがその誤りを見逃している)。
    cpSync(
      join(dir, "private/solution/index.html"),
      join(dir, "private/mutants/m02-same/index.html"),
      { recursive: true },
    );
    const weak = load();
    if (!weak) throw new Error("課題がありません");
    await expect(mutantsFail(weak)).rejects.toThrow(/誤答 m02-same .*落ちません/);
  });
});
