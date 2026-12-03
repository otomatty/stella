import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { TASK_BUNDLE_LIMITS } from "../../shared/src/tasks/catalog.js";
import { unitContentHash } from "./check-source-references.js";
import { SEED_INPUT_PATHS } from "../scripts/lib/content-fingerprint.js";
import { buildContentManifest } from "./manifest.js";
import { assertProblemFiles } from "./task-content.js";
import { parseTaskDefinition, type TaskDefinition, toRuntimeManifest } from "./task-schema.js";

const content = join(dirname(fileURLToPath(import.meta.url)), "..");
const sample = join(content, "src/__fixtures__/format2-sample");
const taskFile = join(sample, "modules/m0-first-page/tasks/q01-first-page/task.json");
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "stella-format-2-"));
  roots.push(root);
  mkdirSync(join(root, "stages"));
  cpSync(sample, join(root, "stages/dev-env-basics"), { recursive: true });
  for (const name of ["skills.json", "patterns.json", "environments", "sources"])
    cpSync(join(content, name), join(root, name), { recursive: true });
  return root;
}
describe("format 2 の教材", () => {
  it("固定 fixture の承認した内容の指紋が一致し、教材パイプラインの入力には含まれない", () => {
    const root = fixture();
    for (const unitId of ["m0-first-page", "u00-start"]) {
      const unit = join(root, "stages/dev-env-basics/modules", unitId);
      const refs = JSON.parse(readFileSync(join(unit, "references.json"), "utf8"));
      expect(refs.contentHash).toBe(unitContentHash(unit));
      expect(
        refs.uses.every((use: { reviewStatus: string }) => use.reviewStatus === "approved"),
      ).toBe(true);
    }
    const fixturePath = "packages/content/src/__fixtures__/format2-sample";
    expect(
      SEED_INPUT_PATHS.some(
        (path: string) => fixturePath === path || fixturePath.startsWith(`${path}/`),
      ),
    ).toBe(false);
    const real = buildContentManifest();
    expect(
      real.stages
        .flatMap((stage) => stage.sections ?? [])
        .flatMap((section) => section.lessons)
        .some((lesson) => lesson.id === "sample-public-slides"),
    ).toBe(false);
  });
  it("単元と課題を読み込み、runtime に執筆用の情報と解答を混ぜない", () => {
    const manifest = buildContentManifest(join(fixture(), "stages"));
    expect(manifest.stages[0]).toMatchObject({
      format: 2,
      title: "STELLAの使い方",
      duration: 35,
      environment: "static-web-01",
    });
    const unit = manifest.units.find((u) => u.unitId === "m0-first-page");
    expect(unit?.config.plannedHours).toBe(3);
    expect(unit?.config.skills.assesses).toContain("html-document");
    const task = manifest.tasks[0];
    expect(task.bundle.manifest.environment?.id).toBe("static-web-01@1");
    expect(task.bundle.manifest).not.toHaveProperty("review");
    expect(task.bundle.manifest).not.toHaveProperty("pattern");
    expect(Object.keys(task.bundle.files)).toEqual([
      "index.html",
      "tests/README.md",
      "README.md",
      ".stella/task.json",
    ]);
    expect(task.privateFiles["solution/index.html"]).toBeDefined();
    const quiz = manifest.quizzes.find((q) => q.lessonId === "quiz-0-1");
    expect(quiz?.source).toBe("knowledge");
    expect(quiz?.questions.map((q) => q.kind)).toEqual(["single", "multiple", "boolean"]);
    expect(quiz?.questions.map((q) => q.reviewEligible)).toEqual([true, true, true]);
  });
  it.each([true, false])("設問の review をステージの review: %s より優先する", (review) => {
    const stages = join(fixture(), "stages");
    const stage = join(stages, "dev-env-basics/stage.json");
    writeFileSync(stage, JSON.stringify({ ...JSON.parse(readFileSync(stage, "utf8")), review }));
    const knowledge = join(
      stages,
      "dev-env-basics/modules/m0-first-page/l1-save-and-preview/knowledge.md",
    );
    writeFileSync(
      knowledge,
      readFileSync(knowledge, "utf8")
        .replace(
          "single; skills: preview-changes -->",
          "single; skills: preview-changes; review: yes -->",
        )
        .replace(
          "multiple; skills: html-document -->",
          "multiple; skills: html-document; review: no -->",
        ),
    );
    const quiz = buildContentManifest(stages).quizzes.find((q) => q.lessonId === "quiz-0-1");
    expect(quiz?.questions.map((q) => q.reviewEligible)).toEqual([true, false, review]);
  });
  it.each(["false", 0, null])("stage.json の不正な review %j を拒否する", (review) => {
    const stages = join(fixture(), "stages");
    const stage = join(stages, "dev-env-basics/stage.json");
    writeFileSync(stage, JSON.stringify({ ...JSON.parse(readFileSync(stage, "utf8")), review }));
    expect(() => buildContentManifest(stages)).toThrow("review は true / false");
  });
  it("topic のディレクトリ名をスライドの ID に変換し、省略時は全トピックを対応づける", () => {
    const root = fixture();
    const lesson = join(root, "stages/dev-env-basics/modules/m0-first-page/l1-save-and-preview");
    const slides = readFileSync(join(lesson, "t1-saved-html/slides.md"), "utf8");
    mkdirSync(join(lesson, "t2-preview"));
    writeFileSync(join(lesson, "t2-preview/slides.md"), slides.replace("id: 0-1-1", "id: 0-1-2"));
    const path = join(lesson, "knowledge.md");
    const source = readFileSync(path, "utf8")
      .replace(
        "single; skills: preview-changes -->",
        "single; skills: preview-changes; topic: t2-preview -->",
      )
      .replace(
        "multiple; skills: html-document -->",
        "multiple; skills: html-document; topic: t2-preview, t1-saved-html -->",
      );
    writeFileSync(path, source);

    const manifest = buildContentManifest(join(root, "stages"));
    const quiz = manifest.quizzes.find((q) => q.lessonId === "quiz-0-1");
    expect(quiz?.questions.map((q) => q.materialLessonIds)).toEqual([
      ["0-1-2"],
      ["0-1-2", "0-1-1"],
      ["0-1-1", "0-1-2"],
    ]);
  });
  it("同じフォルダーに無いトピックを topic に指定するとエラーになる", () => {
    const root = fixture();
    const path = join(
      root,
      "stages/dev-env-basics/modules/m0-first-page/l1-save-and-preview/knowledge.md",
    );
    const source = readFileSync(path, "utf8");
    writeFileSync(
      path,
      source.replace("preview-changes -->", "preview-changes; topic: t1-public -->"),
    );
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      /l1-save-and-preview\/knowledge\.md: .* topic "t1-public" に対応する slides\.md がありません/,
    );
  });
  it("知識問題の題と時間を表示し、手順があってもクイズのIDを保つ", () => {
    const root = fixture();
    const path = join(
      root,
      "stages/dev-env-basics/modules/m0-first-page/l1-save-and-preview/knowledge.md",
    );
    const source = readFileSync(path, "utf8").replace(
      /^---\r?\n/,
      '---\ntitle: "模擬試験"\ndurationMinutes: 120\n',
    );
    writeFileSync(path, source);
    const { stages } = buildContentManifest(join(root, "stages"));
    const lessons = stages[0].sections?.flatMap((section) => section.lessons);
    expect(lessons).toContainEqual(
      expect.objectContaining({ id: "quiz-0-1", title: "模擬試験", duration: "120分" }),
    );
    expect(lessons).toContainEqual(
      expect.objectContaining({ id: "steps-0-1", title: "保存と表示の手順" }),
    );
  });
  it("スライドも手順も無い知識問題を一つのレッスンとして配る", () => {
    const root = fixture();
    const unit = join(root, "stages/dev-env-basics/modules/m0-first-page");
    const lesson = join(unit, "l2-drill");
    mkdirSync(lesson);
    const path = join(lesson, "knowledge.md");
    const source = readFileSync(join(unit, "l1-save-and-preview/knowledge.md"), "utf8");
    const key = "m0-first-page-l2-drill";
    writeFileSync(path, source);
    const untitled = buildContentManifest(join(root, "stages")).stages[0].sections?.flatMap(
      (section) => section.lessons,
    );
    expect(untitled?.some((item) => item.id === `steps-${key}`)).toBe(false);
    expect(untitled?.filter((item) => item.id.endsWith(key))).toEqual([
      expect.objectContaining({
        type: "quiz",
        id: `quiz-${key}`,
        title: "最初のページを表示する 確認クイズ",
        duration: "5分",
      }),
    ]);

    writeFileSync(path, source.replace(/^---\r?\n/, "---\ntitle: どこに保存しますか\n"));
    const manifest = buildContentManifest(join(root, "stages"));
    const lessons = manifest.stages[0].sections?.flatMap((section) => section.lessons);
    expect(lessons?.filter((lesson) => lesson.id.endsWith(key))).toEqual([
      expect.objectContaining({
        type: "quiz",
        id: `quiz-${key}`,
        title: "どこに保存しますか",
        duration: "5分",
      }),
    ]);
    const quiz = manifest.quizzes.find((quiz) => quiz.lessonId === `quiz-${key}`);
    expect(quiz?.questions.map((q) => q.materialLessonIds)).toEqual([[], [], []]);
  });
  it("スライドの無いレッスンの手順には見出しを使い、クイズには知識問題・単元・ディレクトリの順に題を使う", () => {
    const root = fixture();
    const unit = join(root, "stages/dev-env-basics/modules/m0-first-page");
    const lesson = join(unit, "l2-drill");
    mkdirSync(lesson);
    const source = readFileSync(join(unit, "l1-save-and-preview/knowledge.md"), "utf8");
    const key = "m0-first-page-l2-drill";
    writeFileSync(
      join(lesson, "knowledge.md"),
      source.replace(/^---\r?\n/, "---\ntitle: クイズの題\n"),
    );
    writeFileSync(join(lesson, "steps.md"), "# 見出しの題\n\n本文。\n");
    const lessonsOf = () =>
      buildContentManifest(join(root, "stages")).stages[0].sections?.flatMap(
        (section) => section.lessons,
      );
    expect(lessonsOf()?.filter((item) => item.id.endsWith(key))).toEqual([
      expect.objectContaining({
        id: `steps-${key}`,
        type: "text",
        title: "見出しの題",
        markdown: "本文。\n",
      }),
      expect.objectContaining({ id: `quiz-${key}`, type: "quiz", title: "クイズの題" }),
    ]);

    rmSync(join(lesson, "steps.md"));
    writeFileSync(join(lesson, "knowledge.md"), source);
    expect(lessonsOf()?.filter((item) => item.id.endsWith(key))).toEqual([
      expect.objectContaining({
        id: `quiz-${key}`,
        type: "quiz",
        title: "最初のページを表示する 確認クイズ",
      }),
    ]);
    const stageFile = join(root, "stages/dev-env-basics/stage.json");
    const stage = JSON.parse(readFileSync(stageFile, "utf8")) as {
      modules: Record<string, string>;
    };
    delete stage.modules["m0-first-page"];
    writeFileSync(stageFile, JSON.stringify(stage));
    writeFileSync(join(lesson, "knowledge.md"), source);
    expect(lessonsOf()?.filter((item) => item.id.endsWith(key))).toEqual([
      expect.objectContaining({ id: `quiz-${key}`, type: "quiz", title: "l2-drill 確認クイズ" }),
    ]);
  });
  it("スライドの無いレッスンでは最初の手順の見出しを知識問題の題にも使う", () => {
    const root = fixture();
    const unit = join(root, "stages/dev-env-basics/modules/m0-first-page");
    const lesson = join(unit, "l2-drill");
    mkdirSync(lesson);
    const source = readFileSync(join(unit, "l1-save-and-preview/knowledge.md"), "utf8");
    writeFileSync(join(lesson, "knowledge.md"), source);
    const steps = join(lesson, "steps.md");
    writeFileSync(steps, "```bash\n# コマンドのコメント\n```\n\n# 保存の手順\n\n# 次の手順\n");
    const key = "m0-first-page-l2-drill";
    const manifest = buildContentManifest(join(root, "stages"));
    const lessons = manifest.stages[0].sections?.find((s) => s.id === "m0-first-page")?.lessons;
    expect(lessons?.filter((l) => l.id.endsWith(key))).toEqual([
      expect.objectContaining({
        id: `steps-${key}`,
        type: "text",
        title: "保存の手順",
        markdown: "```bash\n# コマンドのコメント\n```\n\n\n# 次の手順\n",
      }),
      expect.objectContaining({ id: `quiz-${key}`, type: "quiz", title: "保存の手順 確認クイズ" }),
    ]);
    const quiz = manifest.quizzes.find((item) => item.lessonId === `quiz-${key}`);
    expect(quiz?.questions.map((q) => q.materialLessonIds)).toEqual(
      Array.from({ length: 3 }, () => [`steps-${key}`]),
    );

    writeFileSync(steps, "```bash\n# コマンドのコメント\n```\n\n## 手順\n");
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      "dev-env-basics/m0-first-page/l2-drill/steps.md の先頭に「# 題」を書いてください",
    );
  });

  it("手順のあるレッスンもディレクトリの手がかりには使えない", () => {
    const root = fixture();
    const unit = join(root, "stages/dev-env-basics/modules/m0-first-page");
    const taskFile = join(unit, "tasks/q01-first-page/task.json");
    const task = JSON.parse(readFileSync(taskFile, "utf8")) as { refs?: string[] };
    task.refs = ["0-1-1"];
    writeFileSync(taskFile, JSON.stringify(task));
    const manifest = buildContentManifest(join(root, "stages"));
    const lessons =
      manifest.stages[0].sections?.find((section) => section.id === "m0-first-page")?.lessons ?? [];
    expect(lessons.some((lesson) => lesson.id.startsWith("doc-"))).toBe(false);
    expect(lessons.some((lesson) => lesson.id === "steps-0-1")).toBe(true);
    expect(lessons.some((lesson) => lesson.id === "0-1-1" && lesson.type === "slides")).toBe(true);
    expect(
      manifest.tasks.find((item) => item.definition.id.endsWith("q01-first-page"))?.refs,
    ).toEqual([{ problemId: "", position: 0, stageId: "dev-env-basics", lessonId: "0-1-1" }]);

    task.refs = ["m0-first-page/l1-save-and-preview"];
    writeFileSync(taskFile, JSON.stringify(task));
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      'dev-env-basics/m0-first-page/q01-first-page の refs: refs には動画のトピック ID を書きます: "m0-first-page/l1-save-and-preview"',
    );
  });
  it("非公開領域の本文は、公開用と似た名前でも bundle・レッスン に混ぜない", () => {
    const root = fixture();
    const taskDir = join(root, "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page");
    const marker = "PRIVATE_CONTENT_MARKER_28";
    for (const rel of [
      "private/solution/README.md",
      "private/solution/index.html",
      "private/review.md",
    ])
      writeFileSync(join(taskDir, rel), marker);
    const manifest = buildContentManifest(join(root, "stages"));
    const task = manifest.tasks[0];
    expect(
      Object.values(task.privateFiles).some((v) => Buffer.from(v, "base64").toString() === marker),
    ).toBe(true);
    const publicText = Object.values(task.bundle.files)
      .map((v) => Buffer.from(v, "base64").toString())
      .join("\n");
    expect(publicText).not.toContain(marker);
    expect(JSON.stringify(manifest.stages)).not.toContain(marker);
  });
  it.each(["README.md", "readme.md", ".stella", "tests", "tests/README.md", "tests/readme.md"])(
    "starter/%s が予約済みの配布パスと衝突したら拒否する",
    (rel) => {
      const root = fixture();
      const file = join(
        root,
        "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page/starter",
        rel,
      );
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, "starter must not replace authored files");
      expect(() => buildContentManifest(join(root, "stages"))).toThrow("配布ファイルが衝突");
    },
  );
  it("starter の .stella 内にはファイルを置けない", () => {
    const root = fixture();
    const dir = join(
      root,
      "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page/starter/.stella",
    );
    mkdirSync(dir);
    writeFileSync(join(dir, "task.json"), "{}");
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(".stella を置けません");
  });
  it("衝突しない starter/tests のファイルは課題側の tests と一緒に配布する", () => {
    const root = fixture();
    const dir = join(
      root,
      "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page/starter/tests",
    );
    mkdirSync(dir);
    writeFileSync(join(dir, "learner-notes.txt"), "learner notes");
    const files = buildContentManifest(join(root, "stages")).tasks[0].bundle.files;
    expect(Buffer.from(files["tests/learner-notes.txt"], "base64").toString()).toBe(
      "learner notes",
    );
    expect(files["tests/README.md"]).toBeDefined();
  });
  it("台帳の未知ID・パスとIDの不一致は検査で落とす", () => {
    const root = fixture();
    const path = join(
      root,
      "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page/task.json",
    );
    const original = JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
    for (const patch of [
      { pattern: "unknown" },
      { sources: ["unknown"] },
      { environment: "../private" },
      { skills: { uses: ["unknown"], assesses: [] } },
      { id: "dev-env-basics/m0-first-page/other" },
    ]) {
      writeFileSync(path, JSON.stringify({ ...original, ...patch }));
      expect(() => buildContentManifest(join(root, "stages"))).toThrow();
    }
  });
  it("Git とテキストの検査を検証して配布の定義に写す", () => {
    const raw = JSON.parse(readFileSync(taskFile, "utf8"));
    const git = {
      checks: [{ type: "learning-folder-root" }, { type: "committed", paths: ["notes.txt"] }],
    };
    const staticChecks = {
      checks: [
        { type: "file-contains", path: "notes.txt", text: "学習" },
        { type: "file-absent", path: "old.txt" },
      ],
    };
    const definition = { ...raw, runner: "git-record", git, static: staticChecks };
    expect(toRuntimeManifest(parseTaskDefinition(definition, {}), {})).toMatchObject({
      git,
      static: staticChecks,
    });
    expect(() => parseTaskDefinition({ ...definition, git: undefined }, {})).toThrow("git.checks");
    expect(() =>
      parseTaskDefinition(
        { ...definition, git: { checks: [{ type: "ignored", path: "../outside" }] } },
        {},
      ),
    ).toThrow("相対パス");
  });
  it("CI と公開の課題は、確かめるワークフローを必須にし、配布の定義に写す (07 §5.5)", () => {
    const raw = JSON.parse(readFileSync(taskFile, "utf8")) as Record<string, unknown>;
    const workflow = ".github/workflows/deploy.yml";
    const ci = {
      ...raw,
      runner: "ci-deploy",
      static: undefined,
      submit: { ...(raw.submit as object), files: [workflow, "site/**"] },
      ci: { workflow },
    };
    const parsed = parseTaskDefinition(ci, {});
    expect(toRuntimeManifest(parsed, {}).ci).toEqual({ workflow });
    expect(() => parseTaskDefinition({ ...ci, ci: undefined }, {})).toThrow("ci.workflow");
    expect(() => parseTaskDefinition({ ...ci, ci: { workflow: "deploy.yml" } }, {})).toThrow(
      "ci.workflow",
    );
    // ほかの runner の課題の定義には写さない (内容ハッシュを変えない)。
    expect(toRuntimeManifest(parseTaskDefinition(raw, {}), {})).not.toHaveProperty("ci");
  });
  it("確認Aの説明欄と修正課題の記録を検査する", () => {
    const raw = JSON.parse(readFileSync(taskFile, "utf8")) as Record<string, unknown>;
    expect(() => parseTaskDefinition({ ...raw, kind: "assessment-a" }, {})).toThrow();
    expect(() => parseTaskDefinition({ ...raw, kind: "debug" }, {})).toThrow();
    const parsed = parseTaskDefinition(raw, {});
    expect(toRuntimeManifest(parsed, {})).not.toHaveProperty("support");
  });
  it("非公開の素材が D1 の 1 行に収まらなければ落とす", () => {
    const root = fixture();
    writeFileSync(
      join(
        root,
        "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page/private/solution/big.txt",
      ),
      "x".repeat(TASK_BUNDLE_LIMITS.fileBytes + 1),
    );
    expect(() => buildContentManifest(join(root, "stages"))).toThrow("非公開の素材");
  });
  it("課題ごとに課題文のレッスンを作り、seed が課題と結ぶキーを持つ", () => {
    const manifest = buildContentManifest(join(fixture(), "stages"));
    const lessons = (manifest.stages[0]?.sections ?? []).flatMap((section) => section.lessons);
    const task = manifest.tasks[0];
    expect(task?.lessonId).toBe("task-m0-first-page-q01-first-page");
    expect(lessons.find((lesson) => lesson.id === task?.lessonId)?.type).toBe("text");
  });
  it("大きすぎる配布ファイルは検査で落とす", () => {
    const root = fixture();
    const task = "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page";
    const big = "x".repeat(TASK_BUNDLE_LIMITS.fileBytes + 1);
    writeFileSync(join(root, task, "starter/vendor.js"), big);
    expect(() => buildContentManifest(join(root, "stages"))).toThrow("大きすぎます");
  });
});

describe("問題のファイル一覧", () => {
  function definition(patterns: string[]): TaskDefinition {
    return {
      id: "fixture/unit/task",
      title: "問題",
      kind: "basic",
      pattern: "p",
      skills: { uses: [], assesses: [] },
      runner: "ts-test",
      problems: [{ id: "q01", title: "問1" }],
      environment: "ts-test-01",
      submit: { files: ["src/**/*.ts"], explanation: false, debuggingRecord: false },
      review: { rubric: [], escalateWhen: [] },
      sources: [],
      estimatedMinutes: 1,
      protected: patterns,
      checks: { lint: true, format: true },
    };
  }
  function tree(extra?: string): string {
    const dir = mkdtempSync(join(tmpdir(), "stella-problem-files-"));
    roots.push(dir);
    for (const rel of [
      "starter/src/q01.ts",
      "starter/src/shared/lib.ts",
      "tests/q01.test.ts",
      "private/solution/src/q01.ts",
      "private/solution/src/shared/lib.ts",
      ...(extra ? [extra] : []),
    ]) {
      const path = join(dir, rel);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, "export {}\n");
    }
    return dir;
  }
  it("解答例も、問題のファイルと src/shared/ 以外を置かない", () => {
    const dir = tree();
    expect(() => assertProblemFiles(dir, definition(["src/shared/**"]))).not.toThrow();
    expect(() => assertProblemFiles(dir, definition([]))).toThrow(
      "共通ファイルは protected に入れてください: src/shared/lib.ts",
    );
    writeFileSync(join(dir, "private/solution/src/extra.ts"), "export {}\n");
    expect(() => assertProblemFiles(dir, definition(["src/shared/**"]))).toThrow(
      "private/solution/src に問題の一覧にないファイルがあります: src/extra.ts",
    );
    writeFileSync(join(dir, "starter/src/extra.ts"), "export {}\n");
    expect(() => assertProblemFiles(dir, definition(["src/shared/**"]))).toThrow(
      "starter/src に問題の一覧にないファイルがあります: src/extra.ts",
    );
  });
});
