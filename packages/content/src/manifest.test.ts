import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import {
  SKILL_MAP_APPEARANCE_PREREQUISITES,
  SKILL_MAP_APPEARANCES,
} from "../../shared/src/skill-map/appearances.js";
import { SKILL_MAP_ISLAND_CATEGORIES } from "../../shared/src/skill-map/islands.js";
import { describe, expect, it } from "vitest";
import {
  PROBLEM_FIGURE_MARKER,
  problemCommentMarkdown,
} from "../../shared/src/tasks/problem-markdown.js";
import { assetPath, buildContentManifest, collectStageThumbnails } from "./manifest.js";
import { parseSlides } from "./parse-slides.js";
import { renderedDiagramName } from "./problem-diagrams.js";

const sqlStages = [
  ["sql-filter", 7, 49],
  ["sql-lists", 7, 49],
  ["sql-aggregate", 7, 48],
  ["sql-join", 7, 50],
  ["sql-audit", 6, 43],
  ["sql-analysis", 5, 35],
  ["sql-changes", 6, 44],
  ["sql-design", 7, 50],
  ["sql-practice", 5, 36],
] as const;

describe("スライドの進捗の版", () => {
  function source(revision: string) {
    return `---\nid: 1-1-1\ntitle: 動画\ntakeaway: 要点\n${revision}---\n# 動画\n`;
  }

  it("指定された整数を読み、指定がなければ従来のままにする", () => {
    expect(parseSlides(source("progressRevision: 2\n")).progressRevision).toBe(2);
    expect(parseSlides(source("")).progressRevision).toBeUndefined();
  });

  it.each(["", "0", "1", "-2", "2.5", '"2"', "text"])("%j を拒否する", (value) => {
    expect(() => parseSlides(source(`progressRevision: ${value}\n`))).toThrow("2 以上の整数");
  });
});

// 全ステージの実データは読み取りだけに使う。編集を伴う検査は個別の一時ディレクトリで行う。
const courseManifest = buildContentManifest();

it("問題文の表ではコードスパン内のパイプを列の区切りにしない", () => {
  const markdown = problemCommentMarkdown([
    "summarize",
    "  戻り値: { value: number | null }",
    "    value → number | null",
  ]);
  const table = unified().use(remarkParse).use(remarkGfm).parse(markdown).children.at(-1);
  expect(table).toMatchObject({
    type: "table",
    children: [
      { children: [{ children: [{ value: "返す項目" }] }, { children: [{ value: "中身" }] }] },
      {
        children: [
          { children: [{ type: "inlineCode", value: "value" }] },
          { children: [{ type: "inlineCode", value: "number | null" }] },
        ],
      },
    ],
  });
});

it("入れ子の箇条書きのあとに続く説明・例・条件を親の項目の段落にする", () => {
  const markdown = problemCommentMarkdown([
    "1. isLeapYear(year)",
    "   うるう年なら true を返す",
    "   - 4で割り切れる年はうるう年",
    "   - ただし、400で割り切れる年はうるう年",
    "   例: isLeapYear(2000) → true",
    "   条件: year は整数",
    "2. hasText(text)",
    "   - 空白を除く",
    "   結果を返す。",
  ]);
  const [list] = unified().use(remarkParse).parse(markdown).children;
  expect(list).toMatchObject({
    type: "list",
    children: [
      {
        type: "listItem",
        children: [
          { type: "paragraph" },
          { type: "list" },
          {
            type: "paragraph",
            children: [
              label("例"),
              { type: "text" },
              { type: "inlineCode", value: "isLeapYear(2000)" },
              { type: "text" },
              { type: "inlineCode", value: "true" },
            ],
          },
          {
            type: "paragraph",
            children: [label("条件"), { type: "text", value: "　year は整数" }],
          },
        ],
      },
      {
        type: "listItem",
        children: [
          { type: "paragraph" },
          { type: "list" },
          { type: "paragraph", children: [{ type: "text", value: "結果を返す。" }] },
        ],
      },
    ],
  });

  function label(value: string) {
    return { type: "strong", children: [{ type: "text", value }] };
  }
});

describe("buildContentManifest", () => {
  const { stages, quizzes, tasks, units } = courseManifest;
  const sample = stages.find((c) => c.id === "salesforce-dev-basics");
  if (!sample) throw new Error("salesforce-dev-basics stage missing");
  const sampleQuizzes = quizzes.filter((q) => q.stageId === "salesforce-dev-basics");

  it("問題ページで雛形の見出しの折り返しを1つの段落にする", () => {
    const task = tasks.find(({ definition }) => definition.id === "devlab-ts-ch08/u03-fetch/q03");
    const step = task?.problemSteps?.find(({ problemId }) => problemId === "q03-20-get-json-safe");
    const lesson = stages
      .find(({ id }) => id === task?.stageId)
      ?.sections?.flatMap(({ lessons }) => lessons)
      .find(({ id }) => id === step?.stepLessonId);
    expect(lesson?.markdown).toContain("JSON として読めない、のどれでも `undefined` を返す");
  });

  it("stages/ 配下のステージを stage.json から組み立て、テスト用の見本を含めない", () => {
    expect(stages.map((c) => c.id)).toContain("salesforce-dev-basics");
    expect(sample.category).toBe("Salesforce案件");
    expect(sample.title).toBe("Salesforce 開発 入門");
    expect(
      stages
        .flatMap((stage) => stage.sections ?? [])
        .flatMap((section) => section.lessons)
        .some((lesson) => lesson.id === "sample-public-slides"),
    ).toBe(false);
  });

  it("印の無い単元のレッスンには public を持たせない", () => {
    const publicUnits = new Set(
      units.filter((u) => u.config.public).map((u) => `${u.stageId}/${u.unitId}`),
    );
    const lessons = stages.flatMap((stage) =>
      (stage.sections ?? [])
        .filter((section) => !publicUnits.has(`${stage.id}/${section.id}`))
        .flatMap((section) => section.lessons),
    );
    expect(lessons.length).toBeGreaterThan(0);
    expect(lessons.some((l) => "public" in l)).toBe(false);
  });

  it("新しい道具の指定を配布用 manifest に写し、指定のない課題は従来の形で配る", () => {
    const modern = tasks.find(
      ({ definition }) => definition.id === "devlab-ts-ch01/u01-let-const/q01",
    );
    expect(modern?.bundle.manifest).toMatchObject({
      toolchain: 2,
      protected: expect.arrayContaining([".oxlintrc.json"]),
    });
    const legacy = tasks.find(({ definition }) => definition.runner === "static-preview");
    expect(legacy?.bundle.manifest).toBeDefined();
    expect(legacy?.bundle.manifest).not.toHaveProperty("toolchain");
  });

  it("動画のあとに出す課題は課題文レッスンを持たず、問題は動画順に置く", () => {
    const stage = stages.find((item) => item.id === "devlab-ts-ch01");
    const gated = tasks.filter(
      (task) => task.stageId === stage?.id && task.bundle.manifest.problemSteps,
    );
    const lessonIds = stage?.sections?.flatMap((section) => section.lessons.map(({ id }) => id));
    for (const task of gated) {
      expect(task.lessonId).toBeNull();
      const taskId = task.definition.id.split("/").at(-1);
      expect(lessonIds).not.toContain(`task-${task.unitId}-${taskId}`);
    }
    const lessons = stage?.sections?.find((section) => section.id === "u01-let-const")?.lessons;
    const task = tasks.find((item) => item.definition.id === "devlab-ts-ch01/u01-let-const/q01");
    expect(task?.lessonId).toBeNull();
    expect(lessons?.slice(0, 12).map((lesson) => lesson.id)).toEqual([
      "1-1-1",
      "1-1-2",
      "1-1-3",
      "1-1-4",
      "1-1-5",
      "1-1-6",
      "1-1-7",
      "problem-u01-let-const-q01-q01-01-add-tax",
      "1-1-8",
      "1-1-9",
      "1-1-10",
      "problem-u01-let-const-q01-q01-02-split-bill",
    ]);
    expect(lessons?.[7]).toMatchObject({
      title: "問1 税込価格を返す",
      type: "text",
      markdown: [
        "次の関数を完成させる。",
        "",
        "## `addTax`",
        "",
        "```ts",
        "addTax(price: number): number",
        "```",
        "",
        "- `price`: 税抜き価格。0円以上の整数",
        "",
        "**戻り値**",
        "",
        "税抜き価格に税額を足した金額（0円なら0円）",
        "",
        "**条件**",
        "",
        "- 税額は `price` の10%。1円未満の端数は切り捨て",
        "- 税額は const の変数に入れてから使う",
        "",
        "**例**",
        "",
        "```ts",
        "addTax(1000)",
        "→ 1100",
        "```",
        "",
        "```ts",
        "addTax(5)",
        "→ 5",
        "```",
      ].join("\n"),
    });
    expect(lessons?.find((lesson) => lesson.id.endsWith("q01-q01-let-const"))?.title).toBe(
      "応用 letとconst（応用問題）",
    );
    expect(task?.problemSteps).toHaveLength(21);
    expect(task?.problemSteps?.slice(8).map((step) => step.problemId)).toEqual([
      "q01-09-count-char",
      "q01-10-reverse-text",
      "q01-11-digit-sum",
      "q01-12-fizz-buzz",
      "q01-13-compound",
      "q01-14-max-of3",
      "q01-15-shipping-fee",
      "q01-16-count-vowels",
      "q01-17-collatz-steps",
      "q01-18-gcd",
      "q01-19-fibonacci",
      "q01-20-seconds-to-clock",
      "q01-let-const",
    ]);
  });

  function withProblemTaskFixture(
    run: (root: string, stagesRoot: string, taskDir: string) => void,
  ) {
    const root = mkdtempSync(join(tmpdir(), "manifest-problem-task-"));
    const stagesRoot = join(root, "stages");
    const stage = "stages/fixture-calculation";
    const unit = `${stage}/modules/u01`;
    const taskDir = `${unit}/tasks/q01-add`;
    const environment = "node-test-02";
    const skills = { uses: [], assesses: ["addition"] };
    const files = {
      "skills.json": JSON.stringify([{ id: "addition", title: "足し算" }]),
      "patterns.json": JSON.stringify([{ id: "addition", title: "足し算" }]),
      "sources/registry.json": JSON.stringify({ schemaVersion: "2.1", sources: [] }),
      [`${stage}/stage.json`]: JSON.stringify({
        format: 2,
        title: "計算の練習",
        plannedHours: 1,
        environment,
      }),
      [`${unit}/unit.json`]: JSON.stringify({ plannedHours: 1, skills, reuses: [] }),
      [`${unit}/references.json`]: JSON.stringify({
        schemaVersion: "2.1",
        unitId: "fixture-calculation/u01@1",
        environmentRef: `${environment}@1`,
        contentHash: "a".repeat(64),
        uses: [],
      }),
      [`${taskDir}/task.json`]: JSON.stringify({
        id: "fixture-calculation/u01/q01-add",
        title: "足し算",
        kind: "basic",
        pattern: "addition",
        skills,
        runner: "node-test",
        environment,
        problems: [{ id: "q01", title: "足す" }],
        submit: { files: ["src/**/*.js"], explanation: false, debuggingRecord: false },
        protected: ["tests/**"],
        checks: { lint: false, format: false },
        sources: [],
        estimatedMinutes: 10,
      }),
      [`${taskDir}/starter/src/q01.js`]: "// Q01 足す\n// 2 つの整数を足す。\n",
      [`${taskDir}/tests/q01.test.js`]: "// 足し算を確認するテストの見本\n",
      [`${taskDir}/private/solution/src/q01.js`]: "export const sum = (a, b) => a + b;\n",
    };
    try {
      for (const [path, contents] of Object.entries(files)) {
        const file = join(root, path);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, contents);
      }
      mkdirSync(join(root, "environments"));
      cpSync(
        new URL(`../environments/${environment}.json`, import.meta.url),
        join(root, "environments", `${environment}.json`),
      );
      run(root, stagesRoot, join(root, taskDir));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }

  it("動画で解放しない問題つきの課題にも一覧用のレッスンを作る", () => {
    withProblemTaskFixture((_root, stagesRoot) => {
      const fixture = buildContentManifest(stagesRoot);
      const task = fixture.tasks.find(
        ({ definition }) => definition.id === "fixture-calculation/u01/q01-add",
      );
      if (!task) throw new Error("問題つきの課題が見つかりません");
      expect(task.bundle.files).not.toHaveProperty("README.md");
      const lesson = fixture.stages[0].sections
        ?.find(({ id }) => id === task.unitId)
        ?.lessons.find(({ id }) => id === task.lessonId);
      expect(lesson).toMatchObject({
        id: "task-u01-q01-add",
        title: `${task.definition.title}の問題`,
        duration: "1 問",
        markdown: "",
      });
    });
  });

  describe("ファイル単位の問題の図", () => {
    const taskId = "fixture-calculation/u01/q01-add";
    const webp = Buffer.from(
      "UklGRiYAAABXRUJQVlA4IBoAAAAwAQCdASoQABAAAMASJaQAA3AA/v7deAAAAA==",
      "base64",
    );

    function writeDiagram(taskDir: string, id = "q01", alt = "足し算の図") {
      const svg = `<svg viewBox="0 0 200 100"><desc>${alt}</desc></svg>`;
      const dir = join(taskDir, "figures");
      const name = renderedDiagramName(id, svg, new Map(), webp);
      mkdirSync(join(dir, "rendered"), { recursive: true });
      writeFileSync(join(dir, `${id}.svg`), svg);
      writeFileSync(join(dir, "rendered", name), webp);
      return name;
    }

    function writeMarkers(taskDir: string, count: number, heading = "問1 足す") {
      writeFileSync(
        join(taskDir, "starter/src/q01.js"),
        [
          `// ${heading}`,
          "// ## 条件",
          "// 2 つの整数を足す。",
          ...Array.from({ length: count }, () => `// ${PROBLEM_FIGURE_MARKER}`),
          "// 結果を返す。",
          "",
        ].join("\n"),
      );
    }

    it.each([
      ["問1 足す", ""],
      ["問1 add(2, 3) のように足す", "`add(2, 3)` のように足す\n\n"],
    ])(
      "図は Web 本文だけに差し込み、図の更新は配布一式と版に影響しない (%s)",
      (heading, introduction) => {
        withProblemTaskFixture((_root, stagesRoot, taskDir) => {
          const taskFile = join(taskDir, "task.json");
          const config = JSON.parse(readFileSync(taskFile, "utf8"));
          config.problems[0].after = "1-1-1";
          writeFileSync(taskFile, JSON.stringify(config));
          const topicDir = join(stagesRoot, "fixture-calculation/modules/u01/l1-add/t1-sum");
          mkdirSync(topicDir, { recursive: true });
          writeFileSync(
            join(topicDir, "slides.md"),
            "---\nid: 1-1-1\ntitle: 足す\ntakeaway: 和\n---\n# 足す\n",
          );
          writeFileSync(
            join(dirname(topicDir), "knowledge.md"),
            [
              "## 確認クイズ",
              "",
              "### Q1. 1 足す 1 はいくつですか？",
              "<!-- kind: single; skills: addition -->",
              "- A. 2",
              "- B. 3",
              "<details>",
              "<summary>解答</summary>",
              "",
              "**A** — 1 足す 1 は 2 です。",
              "",
              "</details>",
              "",
            ].join("\n"),
          );
          writeMarkers(taskDir, 1, heading);

          const name = writeDiagram(taskDir, "q01", "足し算 [入力]");
          const first = buildContentManifest(stagesRoot);
          const task = first.tasks[0];
          const lesson = first.stages[0].sections?.[0].lessons.find(
            ({ id }) => id === task.problemSteps?.[0].stepLessonId,
          );
          const url = assetPath("fixture-calculation", "problem-figures", name);
          expect(lesson?.markdown).toBe(
            introduction +
              `## 条件\n2 つの整数を足す。\n\n![足し算 \\[入力\\]](${url})\n\n結果を返す。`,
          );
          expect(Buffer.from(task.bundle.files["src/q01.js"], "base64").toString()).toContain(
            PROBLEM_FIGURE_MARKER,
          );
          expect(Object.keys(task.bundle.files).some((file) => file.includes("figures"))).toBe(
            false,
          );
          expect(task.bundle.manifest.problems[0]).not.toHaveProperty("statement");

          rmSync(join(taskDir, "figures/rendered", name));
          writeDiagram(taskDir, "q01", "更新した図");
          const updated = buildContentManifest(stagesRoot);
          expect(updated.tasks[0].bundle).toEqual(task.bundle);
          expect(updated.tasks[0].bundle.contentHash).toBe(task.bundle.contentHash);
        });
      },
    );

    it.each([
      { count: 0, id: "q01", error: "目印.*がありません" },
      { count: 1, error: "対応する figures/q01.svg がありません" },
      { count: 2, id: "q01", error: "目印は 1 つだけ" },
      { count: 0, id: "unknown", error: "問題 unknown が存在しません" },
      { count: 0, id: "q01", statement: "別の問題文", error: "statement を持つ問題" },
    ])("図と目印の誤設定を課題 ID つきで拒否する ($error)", ({ count, id, statement, error }) => {
      withProblemTaskFixture((_root, stagesRoot, taskDir) => {
        writeMarkers(taskDir, count);
        if (id) writeDiagram(taskDir, id);
        if (statement) {
          const taskFile = join(taskDir, "task.json");
          const config = JSON.parse(readFileSync(taskFile, "utf8"));
          config.problems[0].statement = statement;
          config.problems[0].folder = true;
          rmSync(join(taskDir, "starter/src/q01.js"));
          rmSync(join(taskDir, "private/solution/src/q01.js"));
          writeFileSync(taskFile, JSON.stringify(config));
        }
        expect(() => buildContentManifest(stagesRoot)).toThrow(new RegExp(`${taskId}.*${error}`));
      });
    });
  });

  describe("飛び級テストの教材", () => {
    const sourceStage = "fixture-calculation";
    const ref = `${sourceStage}/u01/q01-add#q01`;
    function writeStage(stagesRoot: string, slug: string, fields: Record<string, unknown>) {
      const dir = join(stagesRoot, slug);
      mkdirSync(join(dir, "modules"), { recursive: true });
      writeFileSync(join(dir, "stage.json"), JSON.stringify({ title: slug, ...fields }));
      return dir;
    }
    function writeQuiz(dir: string, count = 5) {
      mkdirSync(join(dir, "placement"), { recursive: true });
      const quiz = Array.from(
        { length: count },
        (_, i) =>
          `### Q${i + 1}. 足し算の問題
<!-- kind: single; skills: addition -->
- A. 2
- B. 3
<details>
**A** — 解説です。
</details>
`,
      ).join("\n");
      writeFileSync(join(dir, "placement/quiz.md"), quiz);
    }

    it("祖先の問題を参照し、レッスンや通常のクイズを作らない", () => {
      withProblemTaskFixture((_root, stagesRoot) => {
        writeStage(stagesRoot, "middle", { prerequisites: [sourceStage] });
        writeQuiz(
          writeStage(stagesRoot, "jump", {
            prerequisites: ["middle"],
            placement: { problems: [ref] },
          }),
        );
        const manifest = buildContentManifest(stagesRoot);
        const stage = manifest.stages.find(({ id }) => id === "jump");
        expect(stage).toMatchObject({
          placement: {
            passRate: 0.8,
            problems: [{ task_id: `${sourceStage}/u01/q01-add`, problem_id: "q01" }],
          },
          lessonsCount: 0,
        });
        expect(stage?.placement?.questions).toHaveLength(5);
        expect(manifest.quizzes).toEqual([]);
      });
    });

    it.each([
      { fields: { placement: { problems: [ref] } }, count: 0, error: "quiz.md がありません" },
      { fields: { placement: { problems: [ref] } }, count: 4, error: "設問は 5 問以上" },
      { fields: {}, error: "stage.json に placement が必要" },
      {
        fields: { prerequisites: [], placement: { problems: [ref] } },
        error: "前提のあるステージ",
      },
      {
        fields: { category: "開発ラボG", placement: { problems: [ref] } },
        error: "順に公開するコース",
      },
      { fields: { placement: { problems: [] } }, error: "1〜2 件" },
      { fields: { placement: { problems: [ref, ref] } }, error: "重複のない" },
      { fields: { placement: { problems: ["bad-ref"] } }, error: "課題 ID#問題 ID" },
      { fields: { placement: { problems: [ref], passRate: 1.1 } }, error: "passRate は 0〜1" },
      { fields: { placement: { problems: [ref], passRate: null } }, error: "passRate は 0〜1" },
      {
        fields: { placement: { problems: [`${sourceStage}/u01/missing#q01`] } },
        error: "が存在しません",
      },
      {
        fields: { placement: { problems: [`${sourceStage}/u01/q01-add#missing`] } },
        error: "が存在しません",
      },
      {
        fields: { prerequisites: ["unrelated"], placement: { problems: [ref] } },
        error: "前提ステージの問題",
      },
    ])("飛び級テストの誤設定を拒否する ($error)", ({ fields, count = 5, error }) => {
      withProblemTaskFixture((_root, stagesRoot) => {
        writeStage(stagesRoot, "unrelated", {});
        const dir = writeStage(stagesRoot, "jump", { prerequisites: [sourceStage], ...fields });
        if (count) writeQuiz(dir, count);
        expect(() => buildContentManifest(stagesRoot)).toThrow(error);
      });
    });

    it.each([
      { runner: "ci-deploy", environment: "ci-deploy-01", problem: "q01-publish" },
      { runner: "git-record", environment: "static-web-02", problem: "q03-record" },
    ])("$runner の問題を拒否する", ({ runner, environment, problem }) => {
      withProblemTaskFixture((root, stagesRoot, taskDir) => {
        const template = new URL(`../templates/runners/${runner}/`, import.meta.url);
        cpSync(
          new URL(`../environments/${environment}.json`, import.meta.url),
          join(root, "environments", `${environment}.json`),
        );
        const taskFile = join(taskDir, "task.json");
        const task = JSON.parse(readFileSync(taskFile, "utf8"));
        const fields = JSON.parse(readFileSync(new URL("task-fields.json", template), "utf8"));
        writeFileSync(taskFile, JSON.stringify({ ...task, ...fields }));
        for (const dir of ["starter", "private/solution", "tests"])
          rmSync(join(taskDir, dir), { recursive: true, force: true });
        cpSync(new URL("starter", template), join(taskDir, "starter"), { recursive: true });
        cpSync(new URL("tests", template), join(taskDir, "tests"), { recursive: true });
        writeQuiz(
          writeStage(stagesRoot, "jump", {
            prerequisites: [sourceStage],
            placement: { problems: [`${sourceStage}/u01/q01-add#${problem}`] },
          }),
        );
        expect(() => buildContentManifest(stagesRoot)).toThrow("飛び級テストに使えない runner");
      });
    });
  });

  it("最初の課題は手順のあとに問題を出し、そのあとに確認クイズを置く", () => {
    const task = tasks.find(
      ({ definition }) => definition.id === "dev-env-basics/u02-first-task/q01-first-page",
    );
    expect(task?.lessonId).toBeNull();
    expect(task?.bundle.files).not.toHaveProperty("README.md");
    const problemLessonId = "problem-u02-first-task-q01-first-page-q01-first-page";
    expect(task?.problemSteps).toEqual([
      { problemId: "q01-first-page", stepLessonId: problemLessonId },
    ]);
    const lessons = stages
      .find(({ id }) => id === "dev-env-basics")
      ?.sections?.find(({ id }) => id === "u02-first-task")?.lessons;
    expect(lessons?.map(({ id }) => id)).toEqual([
      "0-1-1",
      "0-1-2",
      "0-1-3",
      "0-1-4",
      "steps-0-1",
      problemLessonId,
      "quiz-0-1",
    ]);
  });

  it("標準18ステージの予定時間が教材から入り、合計1229時間になる", () => {
    const programSlugs = [
      "dev-env-basics",
      "html-css-basics",
      "javascript-basics",
      "javascript-data-basics",
      "dom-basics",
      "ui-components-basics",
      "http-async-basics",
      "react-basics",
      "react-ui-basics",
      "ui-integration-basics",
      "node-api-basics",
      "sql-basics",
      "auth-basics",
      "nextjs-basics",
      "design-quality-basics",
      "deploy-ops-basics",
      "code-reading-basics",
      "fullstack-capstone",
    ];
    const program = stages.filter((stage) => programSlugs.includes(stage.id));
    expect(program).toHaveLength(18);
    expect(program.every((stage) => (stage.duration ?? 0) > 0)).toBe(true);
    expect(program.reduce((sum, stage) => sum + (stage.duration ?? 0), 0)).toBe(1229);
  });

  it("旧形式でも予定時間をそのまま使い、未設定は空のまま、不正値は拒否する", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-planned-hours-"));
    const stageDir = join(root, "legacy");
    mkdirSync(join(stageDir, "modules"), { recursive: true });
    const file = join(stageDir, "stage.json");
    try {
      writeFileSync(file, JSON.stringify({ title: "旧ステージ", plannedHours: 27.5 }));
      expect(buildContentManifest(root).stages[0].duration).toBe(27.5);
      writeFileSync(file, JSON.stringify({ title: "旧ステージ" }));
      expect(buildContentManifest(root).stages[0].duration).toBeUndefined();
      writeFileSync(file, JSON.stringify({ title: "旧ステージ", plannedHours: -1 }));
      expect(() => buildContentManifest(root)).toThrow(/plannedHours/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("Section はモジュール 7 個", () => {
    expect(sample.sections).toHaveLength(7);
    expect(sample.sections?.[0].id).toBe("m0-orientation");
  });

  it("トピックが slides レッスンになり、本文と枚数を持つ", () => {
    const m1 = sample.sections?.find((s) => s.id === "m0-orientation");
    const lesson = m1?.lessons.find((l) => l.id === "0-1-1");
    expect(lesson?.type).toBe("slides");
    expect(lesson?.title).toBe("Salesforceは何を提供しているか");
    expect(lesson?.pdfPath).toBeUndefined();
    expect(lesson?.markdown).toContain("プラットフォーム");
    expect(lesson?.totalPages).toBeGreaterThanOrEqual(4);
    expect(lesson?.totalPages).toBeLessThanOrEqual(6);
  });

  it("スライド本文から講師ノートが除かれている", () => {
    const m1 = sample.sections?.find((s) => s.id === "m0-orientation");
    const lesson = m1?.lessons.find((l) => l.id === "0-1-1");
    expect(lesson?.markdown).not.toContain("ノート:");
  });

  it("スライド本文の画像も R2 の絶対パスに書き換わる", () => {
    const slides = sample.sections?.flatMap((s) => s.lessons).filter((l) => l.type === "slides");
    for (const l of slides ?? []) {
      expect(l.markdown ?? "").not.toMatch(/!\[[^\]]*\]\(assets\//);
    }
  });

  // 描画側 (apps/web の MarkdownSlides) は markdown を `\n---\n` で割り、空チャンクを捨てて
  // 総ページ数を決める。splitSlides は捨てないので、空スライドが 1 枚でもあれば画面の
  // 「n / 総数」と D1 の totalPages がずれる。これが落ちたら desync が現実になった合図。
  it("スライド本文に空ページが無く、分割数が totalPages と一致する", () => {
    const slides = sample.sections?.flatMap((s) => s.lessons).filter((l) => l.type === "slides");
    expect(slides?.length).toBeGreaterThan(0);
    for (const l of slides ?? []) {
      const pages = (l.markdown ?? "").split(/\n---\n/);
      for (const [i, page] of pages.entries()) {
        expect(page.trim(), `空スライド: ${l.id} の ${i + 1} 枚目`).not.toBe("");
      }
      expect(pages.length, `枚数不一致: ${l.id}`).toBe(l.totalPages);
    }
  });

  it("SQL超入門は各解説の後に実技を置き、1問ごとにSQLファイルを配る", () => {
    const stage = stages.find((s) => s.id === "sql-select");
    expect(stage).toMatchObject({
      category: "SQL実践",
      audience: "granted",
      prerequisites: ["dev-env-basics"],
      parent: "dev-env-basics",
    });
    const sections = stage?.sections ?? [];
    expect(sections).toHaveLength(6);
    expect(quizzes.filter((q) => q.stageId === stage?.id).map((q) => q.questions.length)).toEqual([
      5, 5, 5, 5, 5, 5,
    ]);
    const sqlTasks = tasks.filter((task) => task.stageId === stage?.id);
    expect(sqlTasks.map((t) => t.definition.problems.length)).toEqual([6, 7, 8, 8, 9, 8]);
    const graders = new Set<string>();
    for (const task of sqlTasks) {
      const { manifest, files } = task.bundle;
      const lessons = sections.find((unit) => unit.id === task.unitId)?.lessons ?? [];
      const order = lessons.map((lesson) => lesson.id);
      expect(manifest).toMatchObject({
        runner: "db",
        problemSteps: true,
        submit: { files: ["src/*/answer.sql"] },
      });
      expect(manifest.problems.slice(-2).map(({ title }) => title.slice(0, 3))).toEqual([
        "確認A",
        "確認B",
      ]);
      expect(Object.keys(files).some((path) => path.startsWith("private/"))).toBe(false);
      expect(files["tests/select.ts"]).toBeTruthy();
      graders.add(files["tests/select.ts"]);
      let previous = 0;
      for (const [index, { id, after, folder, statement }] of task.definition.problems.entries()) {
        const file = `src/${id}/answer.sql`;
        const step = task.problemSteps?.[index];
        const position = order.indexOf(step?.stepLessonId ?? "");
        expect(step?.problemId).toBe(id);
        expect(position).toBeGreaterThan(previous);
        expect(order.slice(0, position)).toContain(after);
        if (task.unitId === "u01-first-query")
          expect(order.slice(0, position)).toContain("steps-1-1");
        expect(folder).toBe(true);
        expect(statement).toContain(file);
        expect(lessons[position].markdown).toBe(statement);
        expect(Object.keys(files).filter((key) => key.startsWith(`src/${id}/`))).toEqual([file]);
        expect(files[`tests/${id}.test.ts`]).toBeTruthy();
        expect(task.privateFiles[`solution/${file}`]).toBeTruthy();
        expect(task.privateFiles[`solution/${file}`]).not.toBe(files[file]);
        previous = position;
      }
    }
    expect(graders.size).toBe(1);
  });

  it("SQL実践の02〜10は直前のステージから進み、入門の復習と確認A・Bを各単元で提出できる", () => {
    let parent = "sql-select";
    const graders = new Map<string, Set<string>>();
    for (const [id, unitCount, problemCount] of sqlStages) {
      const stage = stages.find((item) => item.id === id);
      expect(stage, id).toMatchObject({
        category: "SQL実践",
        audience: "granted",
        parent,
        prerequisites: [parent],
      });
      parent = id;
      const sections = stage?.sections ?? [];
      expect(sections).toHaveLength(unitCount);
      expect(quizzes.filter((q) => q.stageId === id).map((q) => q.questions.length)).toEqual(
        Array(unitCount).fill(5),
      );
      const exercises = tasks.filter((task) => task.stageId === id);
      expect(exercises.map((t) => t.unitId)).toEqual(sections.map((u) => u.id));
      expect(exercises.flatMap((task) => task.definition.problems)).toHaveLength(problemCount);
      for (const [i, task] of exercises.entries()) {
        const { manifest, files } = task.bundle;
        expect(manifest).toMatchObject({
          runner: "db",
          problemSteps: true,
          submit: { files: ["src/*/answer.sql"] },
        });
        const problems = task.definition.problems;
        expect(problems[0].title).toMatch(/^復習/);
        expect(problems.some((problem) => problem.title.startsWith("修正"))).toBe(true);
        expect(problems.slice(-2).map((problem) => problem.title.slice(0, 3))).toEqual([
          "確認A",
          "確認B",
        ]);
        expect(Object.keys(files).some((path) => path.startsWith("private/"))).toBe(false);
        expect(Object.keys(task.mutants ?? {}).length).toBeGreaterThan(0);
        const lessons = sections[i].lessons.map((lesson) => lesson.id);
        let previous = -1;
        for (const [index, problem] of problems.entries()) {
          const step = task.problemSteps?.[index];
          const position = lessons.indexOf(step?.stepLessonId ?? "");
          expect(position).toBeGreaterThan(previous);
          expect(lessons.slice(0, position)).toContain(problem.after);
          previous = position;
          expect(step?.problemId).toBe(problem.id);
          expect(problem.refs?.some((ref) => ref.startsWith("sql-select:"))).toBe(true);
          expect(problem.folder).toBe(true);
          const file = `src/${problem.id}/answer.sql`;
          expect(problem.statement).toContain(file);
          expect(files[file]).toBeTruthy();
          expect(task.privateFiles[`solution/${file}`]).toBeTruthy();
          expect(files[file]).not.toBe(task.privateFiles[`solution/${file}`]);
          expect(files[`tests/${problem.id}.test.ts`]).toBeTruthy();
        }
        // 各課題は別々に配布される。共通の検査手順が単元ごとにずれていないことを確かめる。
        const changes = files["tests/change.ts"] !== undefined;
        for (const path of [
          "tests/results.ts",
          "tests/check.ts",
          ...(changes ? ["tests/change.ts"] : []),
        ]) {
          expect(files[path]).toBeTruthy();
          const key = path === "tests/check.ts" && changes ? "changes" : path;
          const seen = graders.get(key) ?? new Set<string>();
          seen.add(files[path]);
          graders.set(key, seen);
        }
      }
    }
    for (const [key, versions] of graders) expect(versions.size, key).toBe(1);
  });

  it("まとめを廃止し、確認クイズと11件の手順のページを配る", () => {
    const m1 = sample.sections?.find((s) => s.id === "m0-orientation");
    expect(m1?.lessons.filter((l) => l.type === "quiz").map((l) => l.id)).toContain("quiz-0-1");
    const lessons = stages.flatMap(
      (stage) => stage.sections?.flatMap((section) => section.lessons) ?? [],
    );
    expect(lessons.some((lesson) => lesson.id.startsWith("doc-"))).toBe(false);
    expect(
      lessons
        .filter((lesson) => lesson.id.startsWith("steps-"))
        .map((lesson) => [lesson.title, lesson.public]),
    ).toEqual([
      ["VS Code と STELLA 拡張の準備", true],
      ["はじめての課題の手順", undefined],
      ["作業記録を端末で確かめる", undefined],
      ["別の週を加えたときの合計をテストする", undefined],
      ["ブラウザーで下書きを確定する", undefined],
      ["配布テストで API の応答を確かめる", undefined],
      ["確定分の合計をブラウザーで確かめる", undefined],
      ["進め方とルール", undefined],
      ["ファイル操作の手順", undefined],
      ["確認A・Bの進め方", undefined],
      ["SQLの課題を開いて最初の1問を確認する", undefined],
    ]);
  });

  it("手順の画像を R2 の絶対パスに書き換える", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-steps-"));
    try {
      const stageDir = join(root, "demo-stage");
      const lessonDir = join(stageDir, "modules/m0-x/l1-y");
      mkdirSync(join(lessonDir, "t1-setup/assets"), { recursive: true });
      writeFileSync(join(stageDir, "stage.json"), JSON.stringify({ title: "デモステージ" }));
      writeFileSync(join(lessonDir, "t1-setup/assets/setup.svg"), "<svg/>");
      writeFileSync(
        join(lessonDir, "steps.md"),
        "# 手順\n\n![セットアップ](t1-setup/assets/setup.svg)\n",
      );
      writeFileSync(join(lessonDir, "practice.md"), "");
      const { stages } = buildContentManifest(root);
      const steps = stages[0].sections?.[0].lessons.find((lesson) => lesson.type === "text");
      expect(steps?.markdown).toContain("tenant/ses/courses/demo-stage/assets/t1-setup/setup.svg");
      expect(steps?.markdown).not.toMatch(/\]\(t\d-/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("quiz レッスンごとに QuizSeed がある", () => {
    const quizLessonIds = sample.sections
      ?.flatMap((s) => s.lessons)
      .filter((l) => l.type === "quiz")
      .map((l) => l.id);
    expect(sampleQuizzes.map((q) => q.lessonId).sort()).toEqual(quizLessonIds?.sort());
    expect(sampleQuizzes.every((q) => q.stageId === "salesforce-dev-basics")).toBe(true);
  });

  it("全 34 トピックが載る", () => {
    const slides = sample.sections?.flatMap((s) => s.lessons).filter((l) => l.type === "slides");
    expect(slides).toHaveLength(34);
  });

  // parseQuiz は「## 確認クイズ」節が無いと黙って [] を返す。見出しの改名で
  // レッスン 1 本ぶんの小テストが無言で消えるのを、ここで止める。
  it("全 9 レッスンに確認クイズがある", () => {
    expect(sampleQuizzes).toHaveLength(9);
    for (const q of sampleQuizzes) expect(q.questions.length).toBeGreaterThan(0);
  });

  it("manifest の本文に LMS で解決できない相対リンクが残っていない", () => {
    const all = sample.sections?.flatMap((s) => s.lessons) ?? [];
    for (const l of all) {
      const md = l.markdown ?? "";
      // 画像・非画像を問わず、http(s) でも R2 キーでもないリンク先が残っていたら漏れ
      const leaked = [...md.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)]
        .map((m) => m[1])
        .filter((href) => !/^https?:/.test(href) && !href.startsWith("tenant/"));
      expect(leaked).toEqual([]);
    }
  });
});

describe("buildContentManifest — 確認クイズの所要時間", () => {
  function buildWithQuestions(count: number) {
    const root = mkdtempSync(join(tmpdir(), "manifest-quiz-duration-"));
    try {
      const lessonDir = join(root, "gamma-basics", "modules", "m0-x", "l1-y");
      mkdirSync(join(lessonDir, "t1-z"), { recursive: true });
      writeFileSync(
        join(root, "gamma-basics", "stage.json"),
        JSON.stringify({ title: "gamma ステージ" }),
      );
      writeFileSync(
        join(lessonDir, "t1-z", "slides.md"),
        '---\nid: 0-1-1\ntitle: テスト\ntakeaway: "て"\n---\n\n# 1枚目\n\n---\n\n# 2枚目\n',
      );
      writeFileSync(join(lessonDir, "steps.md"), "# ドキュメント\n");
      const questions = Array.from({ length: count }, (_, i) =>
        [
          `### Q${i + 1}. 設問${i + 1}`,
          "",
          "- A. 正",
          "- B. 誤",
          "",
          "<details>",
          "<summary>答え</summary>",
          "",
          "**A** — 解説",
          "",
          "</details>",
          "",
        ].join("\n"),
      );
      writeFileSync(
        join(lessonDir, "practice.md"),
        ["# 演習", "", "## 確認クイズ", "", ...questions].join("\n"),
      );
      const { stages } = buildContentManifest(root);
      const quiz = stages[0]?.sections?.[0]?.lessons.find((l) => l.type === "quiz");
      return quiz?.duration;
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }

  it("レッスン末尾の短いクイズは 5分 のまま", () => {
    expect(buildWithQuestions(5)).toBe("5分");
    expect(buildWithQuestions(10)).toBe("5分");
  });

  it("模擬試験のような長いクイズは実時間で出す", () => {
    // 65問 = 1問80秒で約87分 → 5分単位に切り上げて90分
    expect(buildWithQuestions(65)).toBe("90分");
  });
});

describe("buildContentManifest — 複数ステージ", () => {
  it("stages/ に並んだステージをそれぞれ組み立てる", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-multi-"));
    try {
      for (const slug of ["alpha-basics", "beta-basics"]) {
        const topic = join(root, slug, "modules", "m0-x", "l1-y", "t1-z");
        mkdirSync(topic, { recursive: true });
        writeFileSync(
          join(root, slug, "stage.json"),
          JSON.stringify({
            title: `${slug} ステージ`,
            category: "プログラミング",
            color: "indigo",
          }),
        );
        writeFileSync(
          join(topic, "slides.md"),
          '---\nid: 0-1-1\ntitle: テスト\ntakeaway: "て"\n---\n\n# 1枚目\n\n---\n\n# 2枚目\n',
        );
        writeFileSync(join(root, slug, "modules", "m0-x", "l1-y", "steps.md"), "# ドキュメント\n");
        writeFileSync(
          join(root, slug, "modules", "m0-x", "l1-y", "practice.md"),
          [
            "# 演習",
            "",
            "## 確認クイズ",
            "",
            `### Q1. ${slug} の問`,
            "",
            "- A. 正",
            "- B. 誤",
            "",
            "<details>",
            "<summary>答え</summary>",
            "",
            "**A** — ステージごとの設問",
            "",
            "</details>",
            "",
          ].join("\n"),
        );
      }
      const { stages, quizzes } = buildContentManifest(root);
      expect(stages.map((c) => c.id)).toEqual(["alpha-basics", "beta-basics"]);
      expect(stages.map((c) => c.title)).toEqual(["alpha-basics ステージ", "beta-basics ステージ"]);
      expect(quizzes.map((q) => q.stageId)).toEqual(["alpha-basics", "beta-basics"]);
      expect(quizzes.map((q) => q.lessonId)).toEqual(["quiz-0-1", "quiz-0-1"]);
      expect(quizzes.map((q) => q.questions[0]?.prompt)).toEqual([
        "alpha-basics の問",
        "beta-basics の問",
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

// モジュール / レッスン / トピックの並び = ディレクトリ名の並び。辞書順だと
// `m10-mock-exam` が `m1` と `m2` の間に割り込み、模擬試験を最後に置けない。
describe("buildContentManifest — セクションの並び", () => {
  it("2 桁のモジュールが 1 桁の後ろに並ぶ", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-order-"));
    const stageDir = join(root, "demo-stage");
    try {
      const modules = ["m1-a", "m2-b", "m9-c", "m10-mock"];
      for (const moduleDir of modules) {
        const lessonDir = join(stageDir, "modules", moduleDir, "l1-x");
        mkdirSync(join(lessonDir, "t1-y"), { recursive: true });
        const id = `${moduleDir.slice(1).split("-")[0]}-1-1`;
        writeFileSync(
          join(lessonDir, "t1-y", "slides.md"),
          `---\nid: ${id}\ntitle: テスト\ntakeaway: "て"\n---\n\n# 1枚目\n\n---\n\n# 2枚目\n`,
        );
        writeFileSync(join(lessonDir, "steps.md"), "# ドキュメント\n");
        writeFileSync(join(lessonDir, "practice.md"), "# 演習\n");
      }
      writeFileSync(join(stageDir, "stage.json"), JSON.stringify({ title: "デモステージ" }));

      const sections = buildContentManifest(root).stages[0].sections;
      expect(sections?.map((s) => s.id)).toEqual(modules);
      expect(sections?.at(-1)?.lessons[0].id).toBe("10-1-1");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  // 実ステージでも見ておく。stage.json への登録漏れや配線ミスは一時ディレクトリでは出ない。
  it("AWS資格の模擬試験 (M10) と直前対策 (M11) が末尾に並ぶ", () => {
    const aws = courseManifest.stages.find((c) => c.id === "aws-clf-c02-basics");
    expect(aws?.sections?.[0].id).toBe("m0-exam-map");
    expect(aws?.sections?.slice(-2).map((section) => [section.id, section.title])).toEqual([
      ["m10-mock-exam", "M10. 模擬試験"],
      ["m11-final-review", "M11. 直前対策と受験本番"],
    ]);
  });
});

it.each([{}, null])("stage.json の廃止された exercises (%j) を拒否する", (exercises) => {
  const root = mkdtempSync(join(tmpdir(), "manifest-exercises-"));
  try {
    const stage = join(root, "demo-stage");
    mkdirSync(join(stage, "modules"), { recursive: true });
    writeFileSync(join(stage, "stage.json"), JSON.stringify({ title: "デモステージ", exercises }));
    expect(() => buildContentManifest(root)).toThrow(/demo-stage\/stage\.json の exercises は廃止/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

// CRLF でチェックアウトされたツリー（core.autocrlf=true・.gitattributes 無し）でも
// 手順を含め、同じ manifest になること。
describe("buildContentManifest — CRLF チェックアウト", () => {
  it("markdown に \\r が混ざらない", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-crlf-"));
    try {
      const stageDir = join(root, "demo-stage");
      const topic = join(stageDir, "modules", "m0-x", "l1-y", "t1-z");
      mkdirSync(topic, { recursive: true });
      writeFileSync(
        join(stageDir, "stage.json"),
        JSON.stringify({ title: "デモステージ", category: "プログラミング", color: "indigo" }),
      );
      const crlf = (s: string) => s.replace(/\n/g, "\r\n");
      writeFileSync(
        join(topic, "slides.md"),
        crlf('---\nid: 0-1-1\ntitle: テスト\ntakeaway: "て"\n---\n\n# 1枚目\n\n---\n\n# 2枚目\n'),
      );
      writeFileSync(
        join(stageDir, "modules", "m0-x", "l1-y", "steps.md"),
        crlf("# ドキュメント\n\n本文\n"),
      );
      writeFileSync(join(stageDir, "modules", "m0-x", "l1-y", "practice.md"), crlf("# 演習\n"));

      const { stages } = buildContentManifest(root);
      for (const l of stages[0].sections?.[0].lessons ?? []) {
        expect(l.markdown ?? "").not.toContain("\r");
      }
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("buildContentManifest — ステージサムネイル", () => {
  /** ステージ 1 つぶんの最小構成。thumbnail を置くかは呼び出し側が決める。 */
  function writeStage(root: string, slug: string, config: Record<string, unknown> = {}) {
    const stageDir = join(root, slug);
    const topic = join(stageDir, "modules", "m0-x", "l1-y", "t1-z");
    mkdirSync(topic, { recursive: true });
    writeFileSync(
      join(stageDir, "stage.json"),
      JSON.stringify({ title: "デモステージ", ...config }),
    );
    writeFileSync(
      join(topic, "slides.md"),
      '---\nid: 0-1-1\ntitle: テスト\ntakeaway: "て"\n---\n\n# 1枚目\n\n---\n\n# 2枚目\n',
    );
    writeFileSync(join(stageDir, "modules", "m0-x", "l1-y", "steps.md"), "# ドキュメント\n");
    writeFileSync(join(stageDir, "modules", "m0-x", "l1-y", "practice.md"), "# 演習\n");
    return stageDir;
  }

  it("thumbnail.png があれば内容ハッシュ入りの R2 キーが付く", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-thumb-"));
    try {
      const stageDir = writeStage(root, "demo-stage", { tenantId: "ses" });
      writeFileSync(join(stageDir, "thumbnail.png"), "fake-png-bytes");

      const { stages } = buildContentManifest(root);
      expect(stages[0].thumbnailPath).toMatch(
        /^tenant\/ses\/courses\/demo-stage\/thumbnail-[0-9a-f]{8}\.png$/,
      );
      // アップロード側と seed 側でキーがずれると 404 を配ることになる。
      const [thumb] = collectStageThumbnails(root);
      expect(thumb.key).toBe(stages[0].thumbnailPath);
      expect(thumb.contentType).toBe("image/png");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  // 検査 (scripts/check_thumbnails.mjs) が受け入れる拡張子を manifest が拾わないと、
  // CI は通るのに R2 にも D1 にも載らない画像ができる。両者の候補リストを縛る。
  it("検査スクリプトと同じ拡張子をすべて拾う", () => {
    const candidates = readFileSync(
      join(import.meta.dirname, "..", "scripts", "check_thumbnails.mjs"),
      "utf8",
    ).match(/const CANDIDATES = \[([^\]]+)\]/)?.[1];
    const names = [...(candidates ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    expect(names.length).toBeGreaterThan(0);

    for (const name of names) {
      const root = mkdtempSync(join(tmpdir(), "manifest-thumb-ext-"));
      try {
        const stageDir = writeStage(root, "demo-stage");
        writeFileSync(join(stageDir, name), "fake");
        const [thumb] = collectStageThumbnails(root);
        expect(buildContentManifest(root).stages[0].thumbnailPath, name).toBe(thumb?.key);
        const ext = name.slice(name.lastIndexOf("."));
        expect(thumb?.key, name).toMatch(new RegExp(`/thumbnail-[0-9a-f]{8}\\${ext}$`));
      } finally {
        rmSync(root, { recursive: true, force: true });
      }
    }
  });

  it("キーは中身が変わると変わる (差し替えがキャッシュを跨がない)", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-thumb-hash-"));
    try {
      const stageDir = writeStage(root, "demo-stage");
      writeFileSync(join(stageDir, "thumbnail.png"), "before");
      const before = buildContentManifest(root).stages[0].thumbnailPath;
      writeFileSync(join(stageDir, "thumbnail.png"), "after");
      const after = buildContentManifest(root).stages[0].thumbnailPath;
      expect(before).not.toBe(after);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  // seed (export-seed-sql.ts) は教材コースを emitStage("ses", ...) 固定で入れる。
  // キーだけ別テナントを名乗ると、ses のコース行が他テナントのプレフィクスを指し、
  // そのテナントの r2:orphans が配信中のサムネイルを孤児として消せてしまう。
  it("R2 キーのテナントは seed と同じ ses に固定される", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-thumb-tenant-"));
    try {
      const stageDir = writeStage(root, "demo-stage", { tenantId: "ses" });
      writeFileSync(join(stageDir, "thumbnail.webp"), "fake");
      expect(buildContentManifest(root).stages[0].thumbnailPath).toContain("tenant/ses/");
      expect(collectStageThumbnails(root)[0].tenantId).toBe("ses");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("seed が扱えないテナントを stage.json に書いたらビルドで落とす", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-thumb-tenant-ng-"));
    try {
      writeStage(root, "demo-stage", { tenantId: "coach" });
      expect(() => buildContentManifest(root)).toThrow(/tenantId は "ses" のみ対応/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("画像が無ければ thumbnailPath は付かない (色のストライプ表示にフォールバック)", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-thumb-none-"));
    try {
      writeStage(root, "demo-stage");
      expect(buildContentManifest(root).stages[0].thumbnailPath).toBeUndefined();
      expect(collectStageThumbnails(root)).toEqual([]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("stage.json の thumbnail が指すファイルが無ければビルドを落とす", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-thumb-missing-"));
    try {
      writeStage(root, "demo-stage", { thumbnail: "cover.png" });
      expect(() => buildContentManifest(root)).toThrow(/thumbnail が指すファイルがありません/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("ステージディレクトリの外を指す thumbnail は拒否する", () => {
    const root = mkdtempSync(join(tmpdir(), "manifest-thumb-escape-"));
    try {
      writeStage(root, "demo-stage", { thumbnail: "../secret.png" });
      expect(() => buildContentManifest(root)).toThrow(/相対パスにしてください/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

// スキルツリー用のフィールド (prerequisites / canDo / theme / appearances)。前提はハードロックに
// なるので、綴り違い・自己参照・循環はここで落とす。
describe("buildContentManifest — スキルツリーのフィールド", () => {
  /** slug ごとに stage.json の追加フィールドを差し替えられる最小のステージ群を作る。 */
  function writeStages(root: string, configs: Record<string, Record<string, unknown>>): void {
    for (const [slug, extra] of Object.entries(configs)) {
      const topic = join(root, slug, "modules", "m0-x", "l1-y", "t1-z");
      mkdirSync(topic, { recursive: true });
      writeFileSync(
        join(root, slug, "stage.json"),
        JSON.stringify({ title: `${slug} ステージ`, category: "プログラミング", ...extra }),
      );
      writeFileSync(
        join(topic, "slides.md"),
        '---\nid: 0-1-1\ntitle: テスト\ntakeaway: "て"\n---\n\n# 1枚目\n',
      );
      writeFileSync(join(root, slug, "modules", "m0-x", "l1-y", "steps.md"), "# ドキュメント\n");
      writeFileSync(join(root, slug, "modules", "m0-x", "l1-y", "practice.md"), "# 演習\n");
    }
  }

  function withStages(
    configs: Record<string, Record<string, unknown>>,
    run: (root: string) => void,
  ): void {
    const root = mkdtempSync(join(tmpdir(), "manifest-skillmap-"));
    try {
      writeStages(root, configs);
      run(root);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }

  it("prerequisites / canDo / theme が manifest に載る", () => {
    withStages(
      {
        "a-basics": { canDo: "A ができる", theme: "テーマ" },
        "b-basics": { prerequisites: ["a-basics"], canDo: "B ができる", theme: "テーマ" },
      },
      (root) => {
        const { stages } = buildContentManifest(root);
        const b = stages.find((c) => c.id === "b-basics");
        expect(b?.prerequisites).toEqual(["a-basics"]);
        expect(b?.canDo).toBe("B ができる");
        expect(b?.theme).toBe("テーマ");
      },
    );
  });

  it("appearances が manifest に載る", () => {
    withStages(
      {
        "a-basics": { canDo: "A ができる", theme: "テーマ" },
        "b-basics": {
          prerequisites: ["a-basics"],
          canDo: "B ができる",
          theme: "テーマ",
          appearances: ["フロントエンド", "バックエンド"],
          appearancePrerequisites: {
            フロントエンド: ["a-basics"],
            バックエンド: ["a-basics"],
          },
        },
      },
      (root) => {
        const { stages } = buildContentManifest(root);
        expect(stages.find((c) => c.id === "b-basics")?.appearances).toEqual([
          "フロントエンド",
          "バックエンド",
        ]);
        expect(stages.find((c) => c.id === "a-basics")?.appearances).toBeUndefined();
      },
    );
  });

  it("appearances だけで appearancePrerequisites が無いと落ちる", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": {
          prerequisites: ["a-basics"],
          appearances: ["フロントエンド", "バックエンド"],
        },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/appearancePrerequisites/);
      },
    );
  });

  it("appearancePrerequisites の和集合が prerequisites と違うと落ちる", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": {},
        "c-basics": {
          prerequisites: ["a-basics"],
          appearances: ["フロントエンド", "バックエンド"],
          appearancePrerequisites: {
            フロントエンド: ["a-basics"],
            バックエンド: ["b-basics"],
          },
        },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/和集合/);
      },
    );
  });

  it("prerequisites が 2 つ以上で parent が無いと落ちる", () => {
    withStages(
      { "a-basics": {}, "b-basics": {}, "c-basics": { prerequisites: ["a-basics", "b-basics"] } },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/parent/);
      },
    );
  });

  it("parent が prerequisites に無いと落ちる", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": {},
        "c-basics": { prerequisites: ["a-basics"], parent: "b-basics" },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/含めて/);
      },
    );
  });

  it("前提なしのステージに parent は書けない", () => {
    withStages({ "a-basics": {}, "b-basics": { parent: "a-basics" } }, (root) => {
      expect(() => buildContentManifest(root)).toThrow(/含めて/);
    });
  });

  it("appearances と parent は併用できない (扇ごとの親は appearancePrerequisites)", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": {},
        "c-basics": {
          prerequisites: ["a-basics", "b-basics"],
          parent: "a-basics",
          appearances: ["フロントエンド", "バックエンド"],
          appearancePrerequisites: { フロントエンド: ["a-basics"], バックエンド: ["b-basics"] },
        },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/併用/);
      },
    );
  });

  it("parent は manifest に載る。前提 1 つなら省略しても補完される", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": { prerequisites: ["a-basics"] },
        "c-basics": { prerequisites: ["a-basics", "b-basics"], parent: "b-basics" },
      },
      (root) => {
        const { stages } = buildContentManifest(root);
        expect(stages.find((c) => c.id === "a-basics")?.parent).toBeUndefined();
        expect(stages.find((c) => c.id === "b-basics")?.parent).toBe("a-basics");
        expect(stages.find((c) => c.id === "c-basics")?.parent).toBe("b-basics");
      },
    );
  });

  it("appearances 持ちは扇が同じ前提でも parent を補完しない", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": {
          prerequisites: ["a-basics"],
          appearances: ["フロントエンド", "バックエンド"],
          appearancePrerequisites: { フロントエンド: ["a-basics"], バックエンド: ["a-basics"] },
        },
      },
      (root) => {
        const { stages } = buildContentManifest(root);
        expect(stages.find((c) => c.id === "b-basics")?.parent).toBeUndefined();
      },
    );
  });

  it("appearancePrerequisites の扇に 2 つ書くと落ちる (扇ごとの親は 1 つ)", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": {},
        "c-basics": {
          prerequisites: ["a-basics", "b-basics"],
          appearances: ["フロントエンド", "バックエンド"],
          appearancePrerequisites: {
            フロントエンド: ["a-basics", "b-basics"],
            バックエンド: ["b-basics"],
          },
        },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/ちょうど 1 つ/);
      },
    );
  });

  it("書いていないステージは 3 つとも未設定のまま (前提なし扱い)", () => {
    withStages({ "a-basics": {} }, (root) => {
      const a = buildContentManifest(root).stages[0];
      expect(a?.prerequisites).toBeUndefined();
      expect(a?.canDo).toBeUndefined();
      expect(a?.theme).toBeUndefined();
    });
  });

  it("空配列の prerequisites は前提なしに畳む", () => {
    withStages({ "a-basics": { prerequisites: [] } }, (root) => {
      expect(buildContentManifest(root).stages[0]?.prerequisites).toBeUndefined();
    });
  });

  it("存在しない slug を前提に書いたらビルドで落ちる", () => {
    withStages({ "a-basics": { prerequisites: ["typo-basics"] } }, (root) => {
      expect(() => buildContentManifest(root)).toThrow(/存在しないステージ/);
    });
  });

  it("自分自身を前提に書いたらビルドで落ちる", () => {
    withStages({ "a-basics": { prerequisites: ["a-basics"] } }, (root) => {
      expect(() => buildContentManifest(root)).toThrow(/自分自身/);
    });
  });

  it("前提が循環したらビルドで落ちる", () => {
    withStages(
      {
        "a-basics": { prerequisites: ["b-basics"] },
        "b-basics": { prerequisites: ["a-basics"] },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/循環/);
      },
    );
  });

  it("prerequisites の重複はビルドで落ちる", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": { prerequisites: ["a-basics", "a-basics"] },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/重複/);
      },
    );
  });

  it("canDo / theme が空文字ならビルドで落ちる", () => {
    withStages({ "a-basics": { canDo: "  " } }, (root) => {
      expect(() => buildContentManifest(root)).toThrow(/canDo/);
    });
  });

  it.each([{ category: "Python", prerequisites: [] }, { category: "プログラミング" }])(
    "表示条件の無い島以外の granted は前提を 1 つ以上必須 ($category)",
    (config) => {
      withStages({ "x-basics": { audience: "granted", ...config } }, (root) => {
        expect(() => buildContentManifest(root)).toThrow(/granted.*prerequisites/);
      });
    },
  );

  it("表示条件の無い島の granted は前提なしにでき、同じ島の線の親になれる", () => {
    const extra = { audience: "granted", category: "開発ラボG" };
    withStages(
      {
        "lab-start": { ...extra, prerequisites: [] },
        "lab-next": { ...extra, prerequisites: ["lab-start"] },
      },
      (root) => {
        const { stages } = buildContentManifest(root);
        const entry = stages.find((stage) => stage.id === "lab-start");
        expect(entry?.audience).toBe("granted");
        expect(entry?.prerequisites).toBeUndefined();
        expect(entry?.parent).toBeUndefined();
        expect(stages.find((stage) => stage.id === "lab-next")?.parent).toBe("lab-start");
      },
    );
  });

  it("表示条件のある島の granted は、別の島の根で線を終えられない", () => {
    withStages(
      {
        "lab-start": { audience: "granted", category: "開発ラボG", prerequisites: [] },
        "python-start": { audience: "granted", category: "Python", prerequisites: ["lab-start"] },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/catalog ステージに着く必要があります/);
      },
    );
  });

  it("catalog が granted を prerequisites に書くと落ちる", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": { audience: "granted", prerequisites: ["a-basics"] },
        "c-basics": { prerequisites: ["b-basics"] },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/granted ステージ/);
      },
    );
  });

  it("granted → granted → catalog の鎖は通る", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": { audience: "granted", prerequisites: ["a-basics"] },
        "c-basics": { audience: "granted", prerequisites: ["b-basics"] },
      },
      (root) => {
        const { stages } = buildContentManifest(root);
        expect(stages.find((c) => c.id === "b-basics")?.audience).toBe("granted");
        expect(stages.find((c) => c.id === "c-basics")?.audience).toBe("granted");
        expect(stages.find((c) => c.id === "c-basics")?.prerequisites).toEqual(["b-basics"]);
      },
    );
  });

  it("catalog に着かない granted の鎖は落ちる", () => {
    withStages(
      {
        "a-basics": { audience: "granted", prerequisites: ["b-basics"] },
        "b-basics": { audience: "granted", prerequisites: ["a-basics"] },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/catalog ステージに着く必要があります/);
      },
    );
    withStages(
      {
        "a-basics": { audience: "granted", prerequisites: ["missing-basics"] },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(
          /存在しないステージ|catalog ステージに着く/,
        );
      },
    );
  });

  it("granted + appearances は落ちる", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": {
          audience: "granted",
          prerequisites: ["a-basics"],
          appearances: ["扇A", "扇B"],
          appearancePrerequisites: { 扇A: ["a-basics"], 扇B: ["a-basics"] },
        },
      },
      (root) => {
        expect(() => buildContentManifest(root)).toThrow(/appearances を書けません/);
      },
    );
  });

  it("正しい granted 親子は通る", () => {
    withStages(
      {
        "a-basics": {},
        "b-basics": { audience: "granted", prerequisites: ["a-basics"], canDo: "B", theme: "T" },
      },
      (root) => {
        const { stages } = buildContentManifest(root);
        expect(stages.find((c) => c.id === "b-basics")?.audience).toBe("granted");
      },
    );
  });
});

// 実データ側の作り込み。次フェーズ (ホームのステージマップ) が読む前提なので、
// 欠けたまま気付かずに進まないよう manifest 全体で検査する。
describe("buildContentManifest — 実データのスキルツリー", () => {
  const { stages, quizzes, tasks, units } = courseManifest;

  it("Claude の基礎 → 単問の練習 → 120分の模試を受講する", () => {
    const foundations = stages.find((stage) => stage.id === "claude-developer-foundations");
    const practice = stages.find((stage) => stage.id === "claude-developer-practice");
    const exam = stages.find((stage) => stage.id === "claude-developer-mock-exam");
    expect(foundations?.sections?.[0]?.lessons?.[0]?.title).toBe("Developer 資格が測るもの");
    expect(practice?.prerequisites).toEqual([foundations?.id]);
    expect(exam?.prerequisites).toEqual([practice?.id]);
    const practiceQuizzes = quizzes.filter((quiz) => quiz.stageId === practice?.id);
    expect(practiceQuizzes).toHaveLength(72);
    expect(practiceQuizzes.every((quiz) => quiz.questions.length === 1)).toBe(true);
    const last = exam?.sections?.at(-1)?.lessons?.at(-1);
    expect(last).toMatchObject({ type: "quiz", duration: "120分" });
    expect(
      quizzes.find((quiz) => quiz.stageId === exam?.id && quiz.lessonId === last?.id)?.questions,
    ).toHaveLength(70);
  });

  it("全ステージに canDo と theme がある", () => {
    const missing = stages.filter((c) => !c.canDo || !c.theme).map((c) => c.id);
    expect(missing).toEqual([]);
  });

  it("theme はカテゴリごとに 1 つ", () => {
    const byCategory = new Map<string, Set<string>>();
    for (const c of stages) {
      const themes = byCategory.get(c.category) ?? new Set<string>();
      themes.add(c.theme ?? "");
      byCategory.set(c.category, themes);
    }
    for (const [category, themes] of byCategory) {
      expect([...themes], `カテゴリ ${category} のテーマ`).toHaveLength(1);
    }
  });

  it("複数の前提があるステージは parent で線を 1 本に決める", () => {
    expect(stages.find((c) => c.id === "dom-basics")?.prerequisites).toEqual([
      "html-css-basics",
      "javascript-basics",
      "javascript-data-basics",
    ]);
    expect(stages.find((c) => c.id === "dom-basics")?.parent).toBe("html-css-basics");
    expect(stages.find((c) => c.id === "dev-env-basics")?.parent).toBeUndefined();
  });

  it("新18ステージが準備中で、退役したステージはカタログに残らない", () => {
    const placeholders = [
      "dev-env-basics",
      "html-css-basics",
      "javascript-basics",
      "javascript-data-basics",
      "dom-basics",
      "ui-components-basics",
      "http-async-basics",
      "react-basics",
      "react-ui-basics",
      "ui-integration-basics",
      "node-api-basics",
      "sql-basics",
      "auth-basics",
      "nextjs-basics",
      "design-quality-basics",
      "deploy-ops-basics",
      "code-reading-basics",
      "fullstack-capstone",
    ];
    const retired = [
      "it-basics",
      "modern-css-basics",
      "page-composition-basics",
      "typescript-basics",
      "typescript-node-basics",
      "node-basics",
      "db-design-basics",
      "cli-basics",
      "git-basics",
      "fetch-api-basics",
      "npm-build-basics",
      "web-a11y-basics",
      "frontend-testing-basics",
      "rest-api-basics",
      "web-security-basics",
      "docker-basics",
      "cicd-basics",
      "linux-ops-basics",
      "observability-basics",
      "ai-fluency-basics",
      "claude-chat-basics",
      "claude-code-basics",
      "claude-code-skills",
      "claude-code-team",
      "claude-cowork-basics",
      "csharp-foundations",
    ];
    expect(stages).toHaveLength(51);
    for (const slug of placeholders) {
      const stage = stages.find((c) => c.id === slug);
      expect(stage, slug).toBeDefined();
      expect(stage?.description).toMatch(/^【準備中】/);
      const sectionIds = stage?.sections?.map((section) => section.id);
      if (slug === "dev-env-basics") {
        const config = JSON.parse(
          readFileSync(new URL("../stages/dev-env-basics/stage.json", import.meta.url), "utf8"),
        ) as { modules: Record<string, string> };
        expect(stage?.title).toBe("STELLAの使い方");
        expect(stage?.duration).toBe(2.5);
        expect(sectionIds).toEqual(["u00-start", "u01-vscode-setup", "u02-first-task"]);
        for (const section of stage?.sections ?? [])
          expect(section.title).toBe(config.modules[section.id]);
        const publicUnits = units
          .filter((unit) => unit.stageId === slug && unit.config.public)
          .map((unit) => unit.unitId);
        expect(publicUnits).toEqual(["u00-start", "u01-vscode-setup"]);
        expect(
          stage?.sections
            ?.flatMap((section) => section.lessons)
            .some((lesson) => lesson.type === "slides"),
        ).toBe(true);
      } else if (slug === "html-css-basics") {
        expect(stage?.format).toBe(2);
        expect(stage?.duration).toBe(71.5);
        expect(sectionIds).toEqual(["u00-files", "u01-check-a", "u99-coming-soon"]);
        expect(stage?.sections?.[2].lessons).toEqual([
          expect.objectContaining({
            id: "quiz-u99-coming-soon-l1-about",
            title: "続きは準備中 確認クイズ",
          }),
        ]);
        expect(
          stage?.sections?.slice(0, 2).map(({ lessons }) => lessons.map(({ id }) => id)),
        ).toEqual([
          [
            "00-1-1",
            "problem-u00-files-files-q01-note-file",
            "00-1-2",
            "problem-u00-files-files-q03-rename",
            "00-1-3",
            "steps-00-1",
            "quiz-00-1",
          ],
          [
            "01-1-1",
            "steps-01-1",
            "problem-u01-check-a-check-a-a01-check-a",
            "problem-u01-check-a-check-a-b01-check-b",
            "quiz-01-1",
          ],
        ]);
        expect(
          tasks
            .filter((task) => task.stageId === slug)
            .map(({ definition, bundle }) => [
              definition.id,
              definition.kind,
              bundle.manifest.problems?.map(({ id, folder }) => [id, folder]),
            ]),
        ).toEqual([
          [
            "html-css-basics/u00-files/files",
            "basic",
            [
              ["q01-note-file", true],
              ["q03-rename", true],
            ],
          ],
          [
            "html-css-basics/u01-check-a/check-a",
            "assessment-a",
            [
              ["a01-check-a", true],
              ["b01-check-b", true],
            ],
          ],
        ]);
      } else if (slug === "javascript-basics") {
        expect(stage?.format).toBe(2);
        expect(sectionIds).toEqual(["u03-conditions", "u99-coming-soon"]);
        expect(stage?.sections?.[1].lessons).toEqual([
          expect.objectContaining({
            id: "quiz-u99-coming-soon-l1-about",
            title: "続きは準備中 確認クイズ",
          }),
        ]);
        expect(tasks.filter((task) => task.stageId === slug)).toHaveLength(1);
      } else if (slug === "dom-basics") {
        expect(stage?.format).toBe(2);
        expect(sectionIds).toEqual(["u03-input-errors", "u99-coming-soon"]);
        expect(stage?.sections?.[1].lessons).toEqual([
          expect.objectContaining({
            id: "quiz-u99-coming-soon-l1-about",
            title: "続きは準備中 確認クイズ",
          }),
        ]);
        expect(tasks.filter((task) => task.stageId === slug)).toHaveLength(1);
      } else {
        expect(sectionIds).toEqual(["m0-orientation"]);
        expect(
          stage?.sections
            ?.flatMap((section) => section.lessons)
            .filter((lesson) => lesson.type === "slides"),
        ).toHaveLength(1);
      }
      expect(
        stage?.sections
          ?.flatMap((section) => section.lessons)
          .some((lesson) => lesson.type === "code"),
      ).toBe(false);
      expect(stage?.thumbnailPath, slug).toBeDefined();
      expect(stage?.iconPath, slug).toBeDefined();
    }
    expect(stages.filter((c) => retired.includes(c.id))).toEqual([]);
  });

  it("appearances は実行時の正本 (@stella/shared) と一致する", () => {
    // 実行時に複製されるのは正本に載った slug だけ。教材が宣言しても正本に無ければ
    // 画面には 1 つしか出ないので、両者を 1 対 1 に保つ。
    const declared = stages.filter((c) => (c.appearances?.length ?? 0) > 0).map((c) => c.id);
    expect(declared.sort()).toEqual(Object.keys(SKILL_MAP_APPEARANCES).sort());
    for (const slug of declared) {
      const json = JSON.parse(
        readFileSync(join(import.meta.dirname, "..", "stages", slug, "stage.json"), "utf8"),
      ) as { appearances?: string[]; appearancePrerequisites?: Record<string, string[]> };
      expect(json.appearances, slug).toEqual(SKILL_MAP_APPEARANCES[slug]);
      expect(json.appearancePrerequisites, slug).toEqual(SKILL_MAP_APPEARANCE_PREREQUISITES[slug]);
    }
  });

  it("新ステージのカテゴリは基礎・フロントエンド・バックエンド・フルスタック", () => {
    const byCategory = (category: string) =>
      stages
        .filter((c) => c.category === category)
        .map((c) => c.id)
        .sort();
    expect(byCategory("基礎")).toEqual(["dev-env-basics"]);
    expect(byCategory("フロントエンド")).toEqual(
      [
        "html-css-basics",
        "javascript-basics",
        "javascript-data-basics",
        "dom-basics",
        "ui-components-basics",
        "http-async-basics",
        "react-basics",
        "react-ui-basics",
        "ui-integration-basics",
      ].sort(),
    );
    expect(byCategory("バックエンド")).toEqual(
      ["node-api-basics", "sql-basics", "auth-basics"].sort(),
    );
    expect(byCategory("Python")).toEqual(
      ["python-basics", "python-testing-ci-basics", "test-design-basics"].sort(),
    );
    expect(byCategory("フルスタック")).toEqual(
      [
        "nextjs-basics",
        "design-quality-basics",
        "deploy-ops-basics",
        "code-reading-basics",
        "fullstack-capstone",
      ].sort(),
    );
  });

  it("本土は入口・HTTP・React・Node.js で枝分かれし、線の親は前提に含まれる", () => {
    const expectedParents: Record<string, string | undefined> = {
      "dev-env-basics": undefined,
      "html-css-basics": "dev-env-basics",
      "javascript-basics": "dev-env-basics",
      "javascript-data-basics": "javascript-basics",
      "dom-basics": "html-css-basics",
      "ui-components-basics": "dom-basics",
      "http-async-basics": "javascript-data-basics",
      "react-basics": "http-async-basics",
      "react-ui-basics": "react-basics",
      "ui-integration-basics": "react-ui-basics",
      "node-api-basics": "http-async-basics",
      "sql-basics": "node-api-basics",
      "auth-basics": "node-api-basics",
      "nextjs-basics": "react-basics",
      "design-quality-basics": "nextjs-basics",
      "deploy-ops-basics": "design-quality-basics",
      "code-reading-basics": "deploy-ops-basics",
      "fullstack-capstone": "code-reading-basics",
    };
    for (const [slug, parent] of Object.entries(expectedParents)) {
      const stage = stages.find((c) => c.id === slug);
      expect(stage, slug).toBeDefined();
      expect(stage?.parent, slug).toBe(parent);
      if (parent !== undefined) {
        expect(stage?.prerequisites, slug).toContain(parent);
      }
    }
  });

  it("残すステージの前提を新カリキュラムへ付け替える", () => {
    expect(stages.find((c) => c.id === "python-basics")?.prerequisites).toEqual([
      "node-api-basics",
    ]);
    expect(stages.find((c) => c.id === "python-testing-ci-basics")?.prerequisites).toEqual([
      "python-basics",
    ]);
    expect(stages.find((c) => c.id === "test-design-basics")?.prerequisites).toEqual([
      "python-testing-ci-basics",
    ]);
    expect(stages.find((c) => c.id === "networking-ops-basics")?.prerequisites).toEqual([
      "devops-basics",
    ]);
    expect(stages.find((c) => c.id === "kubernetes-basics")?.prerequisites).toEqual([
      "devops-basics",
      "networking-ops-basics",
      "deploy-ops-basics",
    ]);
    expect(stages.find((c) => c.id === "kubernetes-basics")?.parent).toBe("networking-ops-basics");
    expect(
      stages
        .filter((c) => c.category === "DevOps")
        .map((c) => c.id)
        .sort(),
    ).toEqual(
      ["devops-basics", "networking-ops-basics", "kubernetes-basics", "terraform-basics"].sort(),
    );
  });

  it("スキルツリーの見た目の枝はどの星からも 2 本まで (島への橋は数えない)", () => {
    // 島は実行時の正本から引く (ここで書き写すと、島を足したときに枝の数え方だけ古くなる)。
    const islandCategories = SKILL_MAP_ISLAND_CATEGORIES;
    const configs = new Map(
      stages.map((c) => {
        const json = JSON.parse(
          readFileSync(join(import.meta.dirname, "..", "stages", c.id, "stage.json"), "utf8"),
        ) as { appearancePrerequisites?: Record<string, string[]> };
        return [c.id, json] as const;
      }),
    );
    type Inst = { key: string; slug: string; sector: string; cluster: string; prereqs: string[] };
    const instances: Inst[] = [];
    for (const stage of stages) {
      const sectors =
        stage.appearances && stage.appearances.length > 0 ? stage.appearances : [stage.category];
      const cluster = islandCategories.has(stage.category) ? stage.category : "mainland";
      for (const sector of sectors) {
        const groups = configs.get(stage.id)?.appearancePrerequisites;
        instances.push({
          key: `${stage.id}::${sector}`,
          slug: stage.id,
          sector,
          cluster,
          prereqs: groups?.[sector] ?? (stage.parent ? [stage.parent] : []),
        });
      }
    }
    const bySlug = new Map<string, Inst[]>();
    for (const inst of instances) {
      bySlug.set(inst.slug, [...(bySlug.get(inst.slug) ?? []), inst]);
    }
    const children = new Map<string, string[]>();
    for (const child of instances) {
      for (const prereq of child.prereqs) {
        const copies = bySlug.get(prereq) ?? [];
        const parent =
          copies.find((p) => p.sector === child.sector) ??
          copies.find((p) => p.cluster === child.cluster) ??
          copies[0];
        if (!parent || parent.cluster !== child.cluster) continue;
        const list = children.get(parent.key) ?? [];
        if (!list.includes(child.slug)) list.push(child.slug);
        children.set(parent.key, list);
      }
    }
    const over = [...children.entries()]
      .filter(([, ch]) => ch.length > 2)
      .map(([key, ch]) => `${key} → ${ch.join(", ")}`);
    expect(over).toEqual([]);
    expect(children.get("dev-env-basics::基礎")?.sort()).toEqual([
      "html-css-basics",
      "javascript-basics",
    ]);
  });

  it("Salesforce 案件トラックは島に置いた専用星 (割り当てた受講者にだけ出す)", () => {
    const stage = stages.find((c) => c.id === "salesforce-dev-basics");
    expect(stage?.audience).toBe("granted");
    // 島に置くのは、本土の扇に混ぜると sql-basics の枝が 3 本になるため。
    // 島は「目的別の入り口」なので、案件トラックはこちらが本来の置き場所。
    expect(stage?.category).toBe("Salesforce案件");
    expect(SKILL_MAP_ISLAND_CATEGORIES.has("Salesforce案件")).toBe(true);
    expect(stage?.prerequisites).toEqual(["sql-basics"]);
    // catalog ステージの前提に専用星を書くと、割り当てのない受講者が永久ロックされる。
    for (const other of stages) {
      if (other.audience === "granted") continue;
      expect(other.prerequisites ?? [], other.id).not.toContain("salesforce-dev-basics");
    }
  });

  it("AWS Cloud Practitioner 入門は AWS資格の島にあり、STELLAの使い方を前提とする", () => {
    expect(stages.find((c) => c.id === "aws-clf-c02-basics")?.category).toBe("AWS資格");
    expect(stages.find((c) => c.id === "aws-clf-c02-basics")?.prerequisites).toEqual([
      "dev-env-basics",
    ]);
  });

  it("Basic 以外は Extra (audience: granted)。Python 3 ステージは Python の島", () => {
    const granted = [
      "aws-clf-c02-basics",
      "claude-developer-foundations",
      "claude-developer-practice",
      "claude-developer-mock-exam",
      "devlab-ts-ch00",
      "devlab-ts-ch01",
      "devlab-ts-ch02",
      "devlab-ts-ch03",
      "devlab-ts-ch04",
      "devlab-ts-ch05",
      "devlab-ts-ch06",
      "devlab-ts-ch07",
      "devlab-ts-ch08",
      "devlab-ts-ch09",
      "devlab-training",
      "python-basics",
      "python-testing-ci-basics",
      "test-design-basics",
      "devops-basics",
      "networking-ops-basics",
      "terraform-basics",
      "kubernetes-basics",
      "salesforce-dev-basics",
      "sql-select",
      ...sqlStages.map(([slug]) => slug),
    ];
    expect(
      stages
        .filter((c) => c.audience === "granted")
        .map((c) => c.id)
        .sort(),
    ).toEqual(granted.sort());
    const basic = new Set([
      "dev-env-basics",
      "html-css-basics",
      "javascript-basics",
      "javascript-data-basics",
      "dom-basics",
      "ui-components-basics",
      "http-async-basics",
      "react-basics",
      "react-ui-basics",
      "ui-integration-basics",
      "node-api-basics",
      "sql-basics",
      "auth-basics",
      "nextjs-basics",
      "design-quality-basics",
      "deploy-ops-basics",
      "code-reading-basics",
      "fullstack-capstone",
    ]);
    for (const stage of stages) {
      if (basic.has(stage.id)) expect(stage.audience, stage.id).toBeUndefined();
    }
    for (const slug of ["python-basics", "python-testing-ci-basics", "test-design-basics"]) {
      const stage = stages.find((c) => c.id === slug);
      expect(stage?.category, slug).toBe("Python");
      expect(stage?.theme, slug).toBe("Python とテストの力");
    }
  });

  it("開発ラボGの研修は 09章のクリアが前提で、課題5つの合格で修了する", () => {
    const training = stages.find((stage) => stage.id === "devlab-training");
    expect(training).toMatchObject({
      parent: "devlab-ts-ch09",
      audience: "granted",
      completion: "tasks",
      duration: 30,
    });
    expect(training?.prerequisites ?? []).toEqual(["devlab-ts-ch09"]);
    expect(training?.sections).toHaveLength(5);
    const trainingTasks = tasks.filter(({ stageId }) => stageId === training?.id);
    expect(trainingTasks).toHaveLength(5);
    for (const section of training?.sections ?? []) {
      const task = trainingTasks.find(({ unitId }) => unitId === section.id);
      expect(task?.definition.problems).toEqual([
        {
          id: task?.definition.id.split("/").at(-1),
          title: task?.definition.title,
          folder: true,
          statement: expect.stringMatching(/\S/),
        },
      ]);
      expect(section.lessons.map(({ type }) => type)).toEqual(["text", "quiz", "text"]);
      expect(section.lessons.at(-1)).toMatchObject({
        id: task?.lessonId,
        title: `${task?.definition.title}の問題`,
        duration: "1 問",
      });
    }
  });

  it("入口は dev-env-basics で、開発ラボGの00章もそのクリアを求める", () => {
    const roots = stages.filter((stage) => !stage.prerequisites?.length && !stage.parent);
    expect(roots.map((stage) => stage.id)).toEqual(["dev-env-basics"]);
    expect(stages.find((stage) => stage.id === "devlab-ts-ch00")).toMatchObject({
      audience: "granted",
      category: "開発ラボG",
      prerequisites: ["dev-env-basics"],
      parent: "dev-env-basics",
    });
    expect(roots.every((stage) => stage.parent === undefined)).toBe(true);
  });
});
