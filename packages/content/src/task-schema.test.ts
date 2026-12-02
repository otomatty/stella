import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { problemFingerprints } from "../../shared/src/tasks/problems.js";
import { checkSourceReferences, unitContentHash } from "./check-source-references.js";
import { buildContentManifest } from "./manifest.js";
import { assertProblemFiles } from "./task-content.js";
import { parseTaskDefinition, toRuntimeManifest } from "./task-schema.js";

const content = join(dirname(fileURLToPath(import.meta.url)), "..");
const sample = join(content, "src/__fixtures__/format2-sample");
const taskFile = join(sample, "modules/m0-first-page/tasks/q01-first-page/task.json");
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function problemTask(overrides: Record<string, unknown> = {}) {
  return {
    id: "dev-env-basics/m0-first-page/q02-problems",
    title: "問題",
    kind: "basic",
    pattern: "html-page",
    skills: { uses: ["html-document"], assesses: ["preview-changes"] },
    runner: "http-mock",
    environment: "static-web-01",
    submit: { files: ["src/**/*.ts"], explanation: false, debuggingRecord: false },
    support: { hintLevels: 0, solutionUnlock: "passed" },
    sources: ["SRC-mdn-html-20261005"],
    estimatedMinutes: 10,
    protected: ["tests/**", "src/shared/**"],
    checks: { lint: false, format: false },
    problems: [
      { id: "q01-add-tax", title: "税込価格を返す" },
      { id: "q02-split-bill", title: "割り勘" },
    ],
    ...overrides,
  };
}

describe("課題の AI への相談", () => {
  it("support.aiChat: false を定義に残し、省略した課題には足さない", () => {
    const parsed = parseTaskDefinition(
      problemTask({ support: { ...problemTask().support, aiChat: false } }),
      {},
    );
    expect(parsed.support.aiChat).toBe(false);
    expect(parseTaskDefinition(problemTask(), {}).support).not.toHaveProperty("aiChat");
  });

  it.each([true, null, 0, "false", {}, []].map((aiChat) => ({ aiChat })))(
    "support.aiChat の $aiChat は受け付けない",
    ({ aiChat }) => {
      expect(() =>
        parseTaskDefinition(problemTask({ support: { ...problemTask().support, aiChat } }), {}),
      ).toThrow("support.aiChat: 無効にする課題にだけ false と書いてください");
    },
  );
});

describe("問題つきの課題の定義", () => {
  it.each([null, 123, ["ヒント"]])("文字列でない hint (%j) を拒む", (hint) => {
    const [first, second] = problemTask().problems;
    expect(() =>
      parseTaskDefinition(problemTask({ problems: [{ ...first, hint }, second] }), {}),
    ).toThrow(/problems\[0\]\.hint/);
  });

  it("課題と問題で手がかりを書け、実行用 manifest からは外す", () => {
    const refs = ["1-2-3", "1-2-4", "other:1-2-3", "other:m2-l1-t1"];
    const problems = problemTask().problems.map((problem) => ({ ...problem, refs }));
    const parsed = parseTaskDefinition(problemTask({ refs, problems }), {});
    expect(parsed.refs).toEqual(refs);
    expect(parsed.problems).toEqual(problems);
    expect(toRuntimeManifest(parsed, {})).toEqual(
      toRuntimeManifest(parseTaskDefinition(problemTask(), {}), {}),
    );
  });

  it.each([
    { refs: null, value: "null" },
    { refs: [""], value: '""' },
    { refs: ["../lesson"], value: "../lesson" },
    { refs: ["u01-let-const/l2-loops"], value: "u01-let-const/l2-loops" },
    { refs: ["other:u01-let-const/l2-loops"], value: "other:u01-let-const/l2-loops" },
    { refs: ["other:bad:1-2-3"], value: "other:bad:1-2-3" },
    { refs: ["1-2-3", "1-2-3"], value: "1-2-3" },
    { refs: ["1-2-3", "dev-env-basics:1-2-3"], value: "dev-env-basics:1-2-3" },
  ])("不正な手がかり $value を課題 ID と値を示して拒む", ({ refs, value }) => {
    const parse = () => parseTaskDefinition(problemTask({ refs }), {});
    expect(parse).toThrow("dev-env-basics/m0-first-page/q02-problems の refs");
    expect(parse).toThrow(value);
  });

  it.each(["1-2-3", "dev-env-basics:1-2-3"])("after と同じ手がかり %s を拒む", (ref) => {
    const problems = problemTask().problems.map((problem) => ({
      ...problem,
      after: "1-2-3",
      refs: [ref],
    }));
    expect(() => parseTaskDefinition(problemTask({ problems }), {})).toThrow(
      `dev-env-basics/m0-first-page/q02-problems の問題 q01-add-tax の refs に after と同じレッスンは書けません: ${ref}`,
    );
  });

  it("review を省き、実行用の定義に problems だけを足す", () => {
    const parsed = parseTaskDefinition(problemTask(), {});
    expect(parsed.review).toEqual({ rubric: [], escalateWhen: [] });
    expect(parsed.problems).toEqual(problemTask().problems);
    const runtime = toRuntimeManifest(parsed, {});
    expect(runtime.problems).toEqual(parsed.problems);
    expect(runtime).not.toHaveProperty("review");
    const plain = parseTaskDefinition(JSON.parse(readFileSync(taskFile, "utf8")), {});
    expect(toRuntimeManifest(plain, {})).not.toHaveProperty("problems");
    expect(plain).not.toHaveProperty("problems");
  });

  it("全問の after を教材の定義に残し、配布には problemSteps だけを足す", () => {
    const problems = problemTask().problems.map((problem) => ({ ...problem, after: "1-1-7" }));
    const parsed = parseTaskDefinition(problemTask({ problems }), {});
    expect(parsed.problems).toEqual(problems);
    expect(toRuntimeManifest(parsed, {})).toMatchObject({
      problems: problemTask().problems,
      problemSteps: true,
    });
    expect(toRuntimeManifest(parsed, {}).problems).toEqual(problemTask().problems);
    expect(toRuntimeManifest(parseTaskDefinition(problemTask(), {}), {})).not.toHaveProperty(
      "problemSteps",
    );
    expect(() =>
      parseTaskDefinition(problemTask({ problems: [problems[0], problemTask().problems[1]] }), {}),
    ).toThrow("全問");
    expect(() =>
      parseTaskDefinition(problemTask({ problems: [{ ...problems[0], after: null }] }), {}),
    ).toThrow("after");
  });

  it("説明欄・修正記録・必須の評価項目を、問題つきの課題には求めない", () => {
    const support = { hintLevels: 0, solutionUnlock: "passed" };
    const submit = { files: ["src/**/*.ts"], explanation: false, debuggingRecord: false };
    expect(
      parseTaskDefinition(problemTask({ kind: "independent", support, submit }), {}).submit
        .explanation,
    ).toBe(false);
    expect(
      parseTaskDefinition(problemTask({ kind: "debug", support, submit }), {}).submit
        .debuggingRecord,
    ).toBe(false);
    expect(
      parseTaskDefinition(
        problemTask({
          review: { rubric: [], escalateWhen: [] },
        }),
        {},
      ).review,
    ).toEqual({ rubric: [], escalateWhen: [] });
  });

  it("問題の無い課題は review と説明欄を今までどおり求める", () => {
    const { problems: _problems, ...without } = problemTask();
    expect(() => parseTaskDefinition(without, {})).toThrow("review");
    expect(() =>
      parseTaskDefinition(
        problemTask({
          problems: undefined,
          kind: "independent",
          review: {
            rubric: [{ id: "done", criterion: "動く", required: true }],
            escalateWhen: [],
          },
        }),
        {},
      ),
    ).toThrow("説明欄");
    expect(() =>
      parseTaskDefinition(
        problemTask({
          problems: [{ id: "..", title: "外" }],
        }),
        {},
      ),
    ).toThrow("id");
    expect(() =>
      parseTaskDefinition(
        problemTask({ runner: "env-diagnose", problems: [{ id: "a", title: "題" }] }),
        {},
      ),
    ).toThrow("vitest");
  });
});

describe("問題つきの課題のファイル", () => {
  const unit = "stages/dev-env-basics/modules/m0-first-page/tasks/q02-problems";

  function place(files: Record<string, string>, task: Record<string, unknown> = problemTask()) {
    const root = mkdtempSync(join(tmpdir(), "stella-problem-task-"));
    roots.push(root);
    mkdirSync(join(root, "stages"));
    cpSync(sample, join(root, "stages/dev-env-basics"), {
      recursive: true,
    });
    const modules = join(root, "stages/dev-env-basics/modules");
    renameSync(join(modules, "u00-start"), join(modules, "a0-start"));
    const earlierReferences = join(modules, "a0-start/references.json");
    writeFileSync(
      earlierReferences,
      readFileSync(earlierReferences, "utf8").replace(
        "dev-env-basics/u00-start@",
        "dev-env-basics/a0-start@",
      ),
    );
    const earlierSlides = join(modules, "a0-start/l1-public/t1-public/slides.md");
    writeFileSync(
      earlierSlides,
      readFileSync(earlierSlides, "utf8").replace("id: sample-public-slides", "id: 01-1-3"),
    );
    for (const name of ["skills.json", "patterns.json", "environments", "sources"]) {
      cpSync(join(content, name), join(root, name), { recursive: true });
    }
    const lessonDir = join(root, "stages/dev-env-basics/modules/m0-first-page/l1-save-and-preview");
    mkdirSync(join(lessonDir, "t2-preview"));
    writeFileSync(
      join(lessonDir, "t2-preview/slides.md"),
      "---\nid: 0-1-2\ntitle: 表示を確認する\ntakeaway: 表示を確認する\nsourceRefs: []\n---\n# 表示\n",
    );
    const body: Record<string, string> = {
      "hints.md": "",
      "starter/src/q01-add-tax.ts": "export const tax = 1;\n",
      "starter/src/q02-split-bill.ts": "export const split = 1;\n",
      "starter/src/shared/util.ts": "export const shared = 1;\n",
      "tests/q01-add-tax.test.ts": "export {};\n",
      "tests/q02-split-bill.test.ts": "export {};\n",
      "private/solution/src/q01-add-tax.ts": "export const tax = 1;\n",
      "private/solution/src/q02-split-bill.ts": "export const split = 1;\n",
      "private/explanation.md": "解説\n",
      "private/review.md": "観点\n",
      "private/variants/.gitkeep": "",
      ...files,
    };
    body["task.json"] = JSON.stringify(task);
    for (const [rel, text] of Object.entries(body)) {
      const file = join(root, unit, rel);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, text);
    }
    return root;
  }

  it("HTML のテストの形式と対象を教材の検査で確かめる", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-html-problem-task-"));
    roots.push(root);
    const source = "src/q01.html";
    const test = "tests/q01.checks.json";
    const files = {
      [`starter/${source}`]: "<!-- 問1 見出しを書く -->\n",
      [`private/solution/${source}`]: "<h1>見出し</h1>\n",
      [test]: JSON.stringify([{ type: "element-text", path: source, tag: "h1", text: "見出し" }]),
    };
    for (const [rel, text] of Object.entries(files)) {
      const file = join(root, rel);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, text);
    }
    const definition = parseTaskDefinition(
      problemTask({
        runner: "static-preview",
        submit: { files: ["src/*.html"], explanation: false, debuggingRecord: false },
        protected: ["tests/**"],
        problems: [{ id: "q01", title: "見出しを書く" }],
      }),
      {},
    );
    expect(() => assertProblemFiles(root, definition)).not.toThrow();
    writeFileSync(join(root, test), files[test].replace(source, "src/q02.html"));
    expect(() => assertProblemFiles(root, definition)).toThrow(
      'tests/q01.checks.json[0].path は "src/q01.html"',
    );
  });

  it("問題のファイルと protected された共通ファイルを読む", () => {
    const root = place({});
    const manifest = buildContentManifest(join(root, "stages"));
    const added = manifest.tasks.find((task) => task.definition.id.endsWith("/q02-problems"));
    const plain = manifest.tasks.find((task) => task.definition.id.endsWith("/q01-first-page"));
    expect(added?.definition.problems).toHaveLength(2);
    expect(added?.definition.review).toEqual({ rubric: [], escalateWhen: [] });
    expect(added?.bundle.manifest.problems).toHaveLength(2);
    expect(added?.lessonId).toBe("task-m0-first-page-q02-problems");
    expect(manifest.stages[0].sections?.flatMap((section) => section.lessons)).toContainEqual(
      expect.objectContaining({ id: added?.lessonId }),
    );
    expect(plain?.bundle.contentHash).toBe(
      "225b83e06c79c6dd803ec76e059a073d72cbbf946f1ae11bcb515665a7c42fe6",
    );
    expect(plain?.bundle.manifest).not.toHaveProperty("problems");
  });

  function build(root: string) {
    return buildContentManifest(join(root, "stages"));
  }

  it.each([true, false])("最後の動画と問題の間に手順を入れる (手順あり: %s)", (hasSteps) => {
    const [first, second] = problemTask().problems;
    const root = place(
      {},
      problemTask({
        problems: [
          { ...first, after: "0-1-1" },
          { ...second, after: "0-1-2" },
        ],
      }),
    );
    if (!hasSteps)
      rmSync(
        join(root, "stages/dev-env-basics/modules/m0-first-page/l1-save-and-preview/steps.md"),
      );
    const lessons = build(root).stages[0].sections?.find(
      ({ id }) => id === "m0-first-page",
    )?.lessons;
    expect(lessons?.map(({ id }) => id)).toEqual([
      "0-1-1",
      "problem-m0-first-page-q02-problems-q01-add-tax",
      "0-1-2",
      ...(hasSteps ? ["steps-0-1"] : []),
      "problem-m0-first-page-q02-problems-q02-split-bill",
      "quiz-0-1",
      "task-m0-first-page-q01-first-page",
    ]);
  });

  it("問題の公開ヒントは配布 manifest に入り、提出を引き継ぐ指紋は変わらない", async () => {
    const root = place({});
    const findTask = () => build(root).tasks.find((t) => t.definition.id === problemTask().id);
    const before = findTask();
    const dir = join(root, unit, "problem-hints");
    mkdirSync(dir);
    const hint = "**ヒント**\n\n`Math.floor` を使います。";
    writeFileSync(join(dir, "q01-add-tax.md"), `\n${hint}\n`);
    const after = findTask();
    if (!before || !after) throw new Error("見本の課題がありません");
    expect(after.bundle.manifest.problems).toEqual([
      { ...before.bundle.manifest.problems?.[0], hint },
      before.bundle.manifest.problems?.[1],
    ]);
    const manifestFile = after.bundle.files[".stella/task.json"];
    expect(JSON.parse(Buffer.from(manifestFile, "base64").toString("utf8"))).toEqual(
      after.bundle.manifest,
    );
    expect(after.bundle.files).toEqual({
      ...before.bundle.files,
      ".stella/task.json": manifestFile,
    });
    expect(after.bundle.contentHash).not.toBe(before.bundle.contentHash);
    expect(after.privateFiles).toEqual(before.privateFiles);
    expect(await problemFingerprints(after.bundle.manifest, after.bundle.files)).toEqual(
      await problemFingerprints(before.bundle.manifest, before.bundle.files),
    );
  });

  it.each([
    ["unknown.md", "ヒント", /問題 ID と一致/],
    ["q01-add-tax.txt", "ヒント", /問題 ID と一致/],
    ["q01-add-tax.md/extra.md", "ヒント", /問題 ID と一致/],
    ["q01-add-tax.md", " \n\t", /problems\[0\]\.hint/],
    ["q01-add-tax.md", "字".repeat(4001), /problems\[0\]\.hint/],
    ["q01-add-tax.md", "![図](https://example.com/figure.svg)", /画像は書けません/],
    ["q01-add-tax.md", "![図]()", /画像は書けません/],
    ["q01-add-tax.md", ":::os windows\nヒント\n:::", /:::os は書けません/],
  ])("problem-hints/%s の不正なファイルや本文を拒む", (path, hint, error) => {
    expect(() => build(place({ [`problem-hints/${path}`]: hint }))).toThrow(error);
  });

  it("問題の無い課題に problem-hints/ を置けない", () => {
    const root = place({});
    mkdirSync(join(root, unit, "../q01-first-page/problem-hints"));
    expect(() => build(root)).toThrow(/問題つきの課題だけに置けます/);
  });

  it("類題に problem-hints/ を置けない", () => {
    const root = place({
      "private/variants/v01/problem-hints/q01-add-tax.md": "ヒント",
      "private/variants/v01/task.json": JSON.stringify(
        problemTask({ id: "dev-env-basics/m0-first-page/v01" }),
      ),
    });
    expect(() => build(root)).toThrow(/類題には problem-hints\/ を置けません/);
  });

  it("同じ単元と前の単元の手がかりを順番に解決し、配布物と指紋を保つ", async () => {
    const root = place({});
    const before = build(root).tasks.find((t) => t.definition.id === problemTask().id);
    const problems = problemTask().problems.map((p) => ({ ...p, refs: ["0-1-1"] }));
    writeFileSync(
      join(root, unit, "task.json"),
      JSON.stringify(problemTask({ refs: ["01-1-3", "0-1-2"], problems })),
    );
    const after = build(root).tasks.find((t) => t.definition.id === problemTask().id);
    expect(after?.refs).toEqual([
      { problemId: "", position: 0, stageId: "dev-env-basics", lessonId: "01-1-3" },
      { problemId: "", position: 1, stageId: "dev-env-basics", lessonId: "0-1-2" },
      { problemId: "q01-add-tax", position: 0, stageId: "dev-env-basics", lessonId: "0-1-1" },
      { problemId: "q02-split-bill", position: 0, stageId: "dev-env-basics", lessonId: "0-1-1" },
    ]);
    if (!before || !after) throw new Error("見本の課題がありません");
    expect(after.bundle).toEqual(before.bundle);
    expect(await problemFingerprints(after.bundle.manifest, after.bundle.files)).toEqual(
      await problemFingerprints(before.bundle.manifest, before.bundle.files),
    );
  });

  it("別のステージは前提をさかのぼり、前提外や存在しない参照先を拒む", () => {
    const root = place({});
    const stageRoot = join(root, "stages");
    for (const [slug, prerequisites] of [
      ["z-first", []],
      ["z-middle", ["z-first"]],
      ["z-outside", []],
    ] as const) {
      const stage = join(stageRoot, slug);
      const lesson = join(stage, "modules/u01/l1");
      mkdirSync(join(lesson, "t1"), { recursive: true });
      writeFileSync(join(stage, "stage.json"), JSON.stringify({ title: slug, prerequisites }));
      writeFileSync(join(lesson, "practice.md"), "");
      writeFileSync(
        join(lesson, "t1/slides.md"),
        "---\nid: 1-2-3\ntitle: 動画\ntakeaway: 要点\n---\n# 動画\n",
      );
    }
    const entryStage = join(stageRoot, "dev-env-basics");
    const configPath = join(entryStage, "stage.json");
    const config = JSON.parse(readFileSync(configPath, "utf8"));
    writeFileSync(configPath, JSON.stringify({ ...config, prerequisites: ["z-middle"] }));
    const unitPath = join(entryStage, "modules/a0-start/unit.json");
    const unitConfig = JSON.parse(readFileSync(unitPath, "utf8"));
    writeFileSync(unitPath, JSON.stringify({ ...unitConfig, public: false }));
    const setRefs = (...refs: string[]) =>
      writeFileSync(join(root, unit, "task.json"), JSON.stringify(problemTask({ refs })));
    setRefs("z-first:1-2-3", "z-middle:1-2-3");
    expect(build(root).tasks.find((t) => t.definition.id === problemTask().id)?.refs).toEqual([
      { problemId: "", position: 0, stageId: "z-first", lessonId: "1-2-3" },
      { problemId: "", position: 1, stageId: "z-middle", lessonId: "1-2-3" },
    ]);

    setRefs("z-outside:1-2-3");
    expect(() => build(root)).toThrow(/q02-problems.*前提.*z-outside:1-2-3/);
    setRefs("z-absent:1-2-3");
    expect(() => build(root)).toThrow(/q02-problems.*存在しないステージ.*z-absent:1-2-3/);
    setRefs("z-first:1-2-4");
    expect(() => build(root)).toThrow(/q02-problems.*存在しないレッスン.*z-first:1-2-4/);
    setRefs("m0-first-page/l9-missing");
    expect(() => build(root)).toThrow(
      /q02-problems.*refs には動画のトピック ID を書きます.*m0-first-page\/l9-missing/,
    );
  });

  it.each([{ refs: ["0-1-1"] }, { problems: [{ ...problemTask().problems[0], refs: ["0-1-1"] }] }])(
    "類題には refs を書けない",
    (patch) => {
      const root = place({});
      const variant = join(root, unit, "private/variants/v01");
      mkdirSync(variant);
      writeFileSync(
        join(variant, "task.json"),
        JSON.stringify(problemTask({ ...patch, id: "dev-env-basics/m0-first-page/v01" })),
      );
      expect(() => build(root)).toThrow(/類題.*v01.*refs.*0-1-1/);
    },
  );

  it("問題レッスンの題名と重なる説明を省き、雛形の補足を本文に残す", () => {
    const problems = [...problemTask().problems, { id: "q03-same", title: "同じ題" }].map(
      (problem) => ({ ...problem, after: "01-1-3" }),
    );
    const root = place(
      {
        "starter/src/q01-add-tax.ts":
          "// 問1 税込価格を返す、 (税率10%。税額の1円未満は切り捨て)\n" +
          "// 例: addTax(1000) → 1100\nexport const tax = 1;\n",
        "starter/src/q02-split-bill.ts":
          "// 問2 別の書き出し\n// 問2 割り勘\n// 2人で分ける\nexport const split = 1;\n",
        "starter/src/q03-same.ts": "// 問3 同じ題\n// 問3 同じ題\nexport const same = 1;\n",
        "tests/q03-same.test.ts": "export {};\n",
        "private/solution/src/q03-same.ts": "export const same = 1;\n",
      },
      problemTask({ problems }),
    );
    const lessons = build(root).stages[0].sections?.flatMap((section) => section.lessons);
    const markdown = problems.map(
      ({ id }) =>
        lessons?.find((lesson) => lesson.id === `problem-m0-first-page-q02-problems-${id}`)
          ?.markdown,
    );
    expect(markdown).toEqual([
      "税率10%。税額の1円未満は切り捨て\n\n例: addTax(1000) → 1100",
      "問2 別の書き出し\n\n2人で分ける",
      "",
    ]);
  });

  it.each([
    ["（税率10%）（端数切り捨て）", "（税率10%）（端数切り捨て）"],
    ["(a)(b)", "(a)(b)"],
    ["（税率（10%））", "税率（10%）"],
    ["（税率10%)", "（税率10%)"],
  ])("問題の補足 %s は全体を囲む一対の括弧だけ外す", (suffix, expected) => {
    const problems = problemTask().problems.map((problem) => ({
      ...problem,
      after: "01-1-3",
    }));
    const root = place(
      {
        "starter/src/q01-add-tax.ts": `// 問1 税込価格を返す${suffix}\nexport const tax = 1;\n`,
      },
      problemTask({ problems }),
    );
    const lesson = build(root)
      .stages[0].sections?.flatMap((section) => section.lessons)
      .find(({ id }) => id === "problem-m0-first-page-q02-problems-q01-add-tax");
    expect(lesson?.markdown).toBe(expected);
  });

  it("前の単元の動画にも問題を置き、存在しないトピックと後の単元は拒む", () => {
    const problems = problemTask().problems;
    const task = problemTask({
      problems: [
        { ...problems[0], after: "0-1-1" },
        { ...problems[1], after: "01-1-3" },
      ],
    });
    const root = place({}, task);
    const sections = build(root).stages[0].sections;
    const earlier = sections?.find((section) => section.id === "a0-start")?.lessons ?? [];
    const video = earlier.findIndex((lesson) => lesson.id === "01-1-3");
    expect(earlier.slice(video, video + 3).map((lesson) => lesson.id)).toEqual([
      "01-1-3",
      "steps-01-1",
      "problem-m0-first-page-q02-problems-q02-split-bill",
    ]);
    expect(earlier[video + 2].markdown).toBe("");

    const taskFile = join(root, unit, "task.json");
    writeFileSync(
      taskFile,
      JSON.stringify({
        ...task,
        problems: [{ ...problems[0], after: "unknown" }, task.problems[1]],
      }),
    );
    expect(() => build(root)).toThrow(/after.*unknown/);

    writeFileSync(taskFile, JSON.stringify(task));
    const laterUnit = join(root, "stages/dev-env-basics/modules/u03-later");
    mkdirSync(laterUnit);
    cpSync(
      join(root, "stages/dev-env-basics/modules/m0-first-page/l1-save-and-preview"),
      join(laterUnit, "l1-save-and-preview"),
      { recursive: true },
    );
    cpSync(
      join(root, "stages/dev-env-basics/modules/m0-first-page/unit.json"),
      join(laterUnit, "unit.json"),
    );
    const laterReferences = JSON.parse(
      readFileSync(
        join(root, "stages/dev-env-basics/modules/m0-first-page/references.json"),
        "utf8",
      ),
    );
    laterReferences.unitId = "dev-env-basics/u03-later@1";
    writeFileSync(join(laterUnit, "references.json"), JSON.stringify(laterReferences));
    const laterSlides = join(laterUnit, "l1-save-and-preview/t1-saved-html/slides.md");
    writeFileSync(
      laterSlides,
      readFileSync(laterSlides, "utf8").replace("id: 0-1-1", "id: later-video"),
    );
    writeFileSync(
      taskFile,
      JSON.stringify({
        ...task,
        problems: [{ ...problems[0], after: "later-video" }, task.problems[1]],
      }),
    );
    expect(() => build(root)).toThrow(/after.*later-video/);

    writeFileSync(
      laterSlides,
      readFileSync(laterSlides, "utf8").replace("id: later-video", "id: 9-9-9"),
    );
    writeFileSync(taskFile, JSON.stringify(problemTask({ refs: ["9-9-9"] })));
    expect(() => build(root)).toThrow(/q02-problems.*同じ単元か前の単元.*9-9-9/);
  });

  it("問題つきの課題に README.md を置けない", () => {
    const root = place({ "README.md": "課題\n" });
    expect(() => build(root)).toThrow(
      /問題つきの課題には README\.md を置きません。.*\/\/ 問N.*refs.*dev-env-basics\/m0-first-page\/q02-problems/,
    );
  });

  it("問題つきの類題に README.md を置けない", () => {
    const root = place({
      "private/variants/v01/README.md": "類題\n",
      "private/variants/v01/task.json": JSON.stringify(
        problemTask({ id: "dev-env-basics/m0-first-page/v01" }),
      ),
    });
    expect(() => build(root)).toThrow(
      /問題つきの課題には README\.md を置きません。.*dev-env-basics\/m0-first-page\/v01/,
    );
  });

  it("README の無い問題つきの課題にも問題一覧のレッスンと参照元の対応がある", () => {
    const root = place({});
    const manifest = build(root);
    const task = manifest.tasks.find((t) => t.definition.id === problemTask().id);
    expect(task?.bundle.files).not.toHaveProperty("README.md");
    expect(task?.lessonId).toBe("task-m0-first-page-q02-problems");
    expect(manifest.stages[0].sections?.flatMap((s) => s.lessons)).toContainEqual(
      expect.objectContaining({
        id: task?.lessonId,
        title: "問題の問題",
        duration: "2 問",
        markdown: expect.stringMatching(/^\s*## 単元の参照元\n/),
      }),
    );

    const unitDir = dirname(dirname(join(root, unit)));
    const referencesPath = join(unitDir, "references.json");
    const references = JSON.parse(readFileSync(referencesPath, "utf8"));
    const original = references.uses.find(
      (use: { contentId: string }) => use.contentId === "tasks/q01-first-page/README.md",
    );
    references.uses.push({ ...original, contentId: "tasks/q02-problems/README.md" });
    references.uses.push({
      contentId: "l1-save-and-preview/t2-preview/slides.md",
      sourceRefs: [],
      usedFor: "表示を確かめる操作",
      authorship: "original",
      reuse: "original",
      reviewStatus: "draft",
    });
    references.contentHash = unitContentHash(unitDir);
    writeFileSync(referencesPath, JSON.stringify(references));
    expect(
      checkSourceReferences(root).filter(
        ({ unitId, severity }) => unitId.endsWith("/m0-first-page") && severity === "error",
      ),
    ).toEqual([]);

    rmSync(join(unitDir, "tasks/q01-first-page/README.md"));
    expect(() => build(root)).toThrow(/README\.md が必要です.*q01-first-page/);
  });

  it("問題つきの課題は private/review.md が無くても読める", () => {
    const root = place({});
    rmSync(join(root, unit, "private/review.md"));
    const manifest = build(root);
    const added = manifest.tasks.find((task) => task.definition.id.endsWith("/q02-problems"));
    expect(added?.definition.problems).toHaveLength(2);
    expect(added?.privateFiles["review.md"]).toBeUndefined();
    expect(added?.privateFiles["explanation.md"]).toBeDefined();
  });

  it("一覧に無いファイル・足りない解答例・protected に入っていない共通ファイルを落とす", () => {
    expect(() => build(place({ "starter/src/extra.ts": "export {};\n" }))).toThrow("一覧にない");
    const missing = place({});
    rmSync(join(missing, unit, "private/solution/src/q02-split-bill.ts"));
    expect(() => build(missing)).toThrow("q02-split-bill");
    const { protected: _protected, ...task } = problemTask();
    expect(() => build(place({}, { ...task, protected: ["tests/**"] }))).toThrow("protected");
  });
});
