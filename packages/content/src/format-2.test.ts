import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { TASK_BUNDLE_LIMITS } from "../../shared/src/tasks/catalog.js";
import { TASK_KINDS } from "../../shared/src/tasks/manifest.js";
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
      "private/explanation.md",
      "private/review.md",
    ])
      writeFileSync(join(taskDir, rel), marker);
    writeFileSync(
      join(taskDir, "hints.md"),
      `## ヒント1 方針\n${marker}\n\n## ヒント2\n${marker}\n`,
    );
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
  it("確認A・Bの支援と修正課題の記録を検査する", () => {
    const raw = JSON.parse(readFileSync(taskFile, "utf8")) as Record<string, unknown>;
    expect(() => parseTaskDefinition({ ...raw, kind: "assessment-a" }, {})).toThrow();
    expect(() => parseTaskDefinition({ ...raw, kind: "debug" }, {})).toThrow();
    const parsed = parseTaskDefinition(raw, {});
    expect(toRuntimeManifest(parsed, {})).not.toHaveProperty("support");
  });
  it("解答例を開く条件とヒントの段を、種別の方針 (07 §8) の中でだけ選ばせる", () => {
    const raw = JSON.parse(readFileSync(taskFile, "utf8")) as Record<string, unknown>;
    const submit = { ...(raw.submit as object), explanation: true };
    const as = (kind: string, support: Record<string, unknown>, extra = {}) =>
      parseTaskDefinition({ ...raw, kind, submit, support, ...extra }, {});
    // 基礎・接続: ヒントのあとに解答例 (既定) か、合格後。挑戦の回数では開かない。
    expect(as("basic", { hintLevels: 2, solutionUnlock: "after-hints" }).support).toEqual({
      hintLevels: 2,
      solutionUnlock: "after-hints",
    });
    expect(() => as("basic", { hintLevels: 2, solutionUnlock: "attempts-or-passed" })).toThrow(
      "after-hints / passed",
    );
    // 自力・修正: 挑戦の回数か合格後。回数は省略すると既定、書くなら正の整数。
    expect(
      as("independent", { hintLevels: 1, solutionUnlock: "attempts-or-passed" }).support,
    ).toEqual({ hintLevels: 1, solutionUnlock: "attempts-or-passed" });
    expect(
      as("independent", { hintLevels: 1, solutionUnlock: "attempts-or-passed", attempts: 3 })
        .support.attempts,
    ).toBe(3);
    expect(() =>
      as("independent", { hintLevels: 1, solutionUnlock: "attempts-or-passed", attempts: 1.5 }),
    ).toThrow("整数");
    expect(() => as("independent", { hintLevels: 1, solutionUnlock: "after-hints" })).toThrow(
      "attempts-or-passed / passed",
    );
    expect(() =>
      as("independent", { hintLevels: 1, solutionUnlock: "passed", attempts: 3 }),
    ).toThrow("support.attempts");
    // 統合: 取り組み中は参照元だけ。ヒントは置けない。
    expect(() => as("integration", { hintLevels: 1, solutionUnlock: "passed" })).toThrow("統合");
    expect(as("integration", { hintLevels: 0, solutionUnlock: "passed" }).support).toEqual({
      hintLevels: 0,
      solutionUnlock: "passed",
    });
    expect(() => as("basic", { hintLevels: 0, solutionUnlock: "later" })).toThrow(
      "support.solutionUnlock",
    );
  });
  it("どの種別でも solutionUnlock: never を書ける", () => {
    const raw = JSON.parse(readFileSync(taskFile, "utf8")) as Record<string, unknown>;
    const submit = { ...(raw.submit as object), explanation: true, debuggingRecord: true };
    for (const kind of TASK_KINDS) {
      const hintLevels = kind === "integration" || kind.startsWith("assessment-") ? 0 : 1;
      expect(
        parseTaskDefinition(
          { ...raw, kind, submit, support: { hintLevels, solutionUnlock: "never" } },
          {},
        ).support,
      ).toEqual({ hintLevels, solutionUnlock: "never" });
    }
  });
  describe("hints.md の段", () => {
    const hintsFile = (root: string) =>
      join(root, "stages/dev-env-basics/modules/m0-first-page/tasks/q01-first-page/hints.md");
    it("見本の hints.md を段に分け、private の素材として持つ", () => {
      const task = buildContentManifest(join(fixture(), "stages")).tasks[0];
      expect(task.definition.support.hintLevels).toBe(2);
      expect(Buffer.from(task.privateFiles["hints.md"], "base64").toString()).toContain(
        "## ヒント2 手がかりのコード",
      );
    });
    it.each([
      ["段の数が hintLevels と違う", "## ヒント1 方針\nA\n", "段の数 (1)"],
      ["見出しの形が違う", "## ヒント1\nA\n## 答え\nB\n", "見出しは"],
      ["前置きがある", "はじめに\n## ヒント1\nA\n## ヒント2\nB\n", "より前に本文"],
    ])("%s hints.md は検査で落とす", (_label, markdown, message) => {
      const root = fixture();
      writeFileSync(hintsFile(root), markdown);
      expect(() => buildContentManifest(join(root, "stages"))).toThrow(message);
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
  });
  it("課題ごとに課題文のレッスンを作り、seed が課題と結ぶキーを持つ", () => {
    const manifest = buildContentManifest(join(fixture(), "stages"));
    const lessons = (manifest.stages[0]?.sections ?? []).flatMap((section) => section.lessons);
    const task = manifest.tasks[0];
    expect(task?.lessonId).toBe("task-m0-first-page-q01-first-page");
    expect(lessons.find((lesson) => lesson.id === task?.lessonId)?.type).toBe("text");
  });
  describe("固定した開始点 (fixed-start/)", () => {
    // 開始点は前の課題の実装を含む。見本の q01 を写した後の課題 q02 に置き、q01 を含むものとする。
    const unitRel = "stages/dev-env-basics/modules/m0-first-page/tasks";
    const earlierId = "dev-env-basics/m0-first-page/q01-first-page";
    const taskId = "dev-env-basics/m0-first-page/q02-next-page";
    const taskRel = `${unitRel}/q02-next-page`;
    const covering = { fixedStart: { covers: [earlierId] } };
    function patchTask(root: string, rel: string, patch: Record<string, unknown>) {
      const path = join(root, rel, "task.json");
      const raw = JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>;
      writeFileSync(path, JSON.stringify({ ...raw, ...patch }));
    }
    function withNextTask(patch: Record<string, unknown> = {}) {
      const root = fixture();
      cpSync(join(root, unitRel, "q01-first-page"), join(root, taskRel), { recursive: true });
      patchTask(root, taskRel, { id: taskId, ...patch });
      return root;
    }
    function withFixedStart(files: Record<string, string>, patch: Record<string, unknown> = {}) {
      const root = withNextTask({ ...covering, ...patch });
      for (const [rel, text] of Object.entries(files)) {
        const file = join(root, taskRel, "fixed-start", rel);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, text);
      }
      return root;
    }
    const build = (root: string) => buildContentManifest(join(root, "stages"));
    const taskOf = (root: string) => build(root).tasks.find((t) => t.definition.id === taskId);
    it("bundle に混ぜず、tests・README・task.json は通常の配布と同じにする", () => {
      const plain = taskOf(withNextTask());
      const task = taskOf(
        withFixedStart({
          "index.html": "<!doctype html><title>開始点</title>",
          "lib/validate.js": "export const ok = true;",
        }),
      );
      if (!plain || !task) throw new Error("課題がありません");
      expect(task.bundle.files).toEqual(plain.bundle.files);
      expect(task.bundle.files).not.toHaveProperty("lib/validate.js");
      expect(Object.keys(task.fixedStart ?? {}).sort()).toEqual(
        [
          ".stella/task.json",
          "README.md",
          "index.html",
          "lib/validate.js",
          "tests/README.md",
        ].sort(),
      );
      for (const rel of ["README.md", ".stella/task.json", "tests/README.md"])
        expect(task.fixedStart?.[rel]).toBe(task.bundle.files[rel]);
      // 開始点を足した版は別の版として配る。開始点の無い課題の版は変わらない。
      expect(task.bundle.contentHash).not.toBe(plain.bundle.contentHash);
      expect(plain.fixedStart).toBeUndefined();
      expect(plain.definition).not.toHaveProperty("fixedStart");
      // 開始点が実装を含む課題は定義 (D1 の tasks.definition) に載り、拡張の task.json には載らない。
      expect(task.definition.fixedStart).toEqual({ covers: [earlierId] });
      expect(task.bundle.manifest).not.toHaveProperty("fixedStart");
    });
    it("開始点が実装を含む前の課題を書かせ、開始点の無い課題には書かせない", () => {
      const page = { "index.html": "<!doctype html><title>開始点</title>" };
      expect(() => build(withFixedStart(page, { fixedStart: undefined }))).toThrow(
        "fixedStart.covers",
      );
      expect(() => build(withNextTask(covering))).toThrow("fixed-start/ のある課題だけ");
      for (const [covers, message] of [
        [[], "1 つ以上"],
        [[earlierId, earlierId], "重複"],
        [[taskId], "この課題自身"],
        [["dev-env-basics/q01-first-page"], "<ステージ>/<単元>/<課題>"],
        [["dev-env-basics/m0-first-page/q09-missing"], "見つかりません"],
        [["python-basics/m0-first-page/q01-first-page"], "見つかりません"],
      ] as const)
        expect(() => build(withFixedStart(page, { fixedStart: { covers } }))).toThrow(message);
      // 後の課題の実装は含めない。q01 に開始点を置き、後の q02 を指すと落とす。
      const root = withNextTask();
      mkdirSync(join(root, unitRel, "q01-first-page/fixed-start"));
      writeFileSync(
        join(root, unitRel, "q01-first-page/fixed-start/index.html"),
        "<!doctype html>",
      );
      patchTask(root, `${unitRel}/q01-first-page`, { fixedStart: { covers: [taskId] } });
      expect(() => build(root)).toThrow("この課題より前の課題");
    });
    it("この課題の解答例をそのまま配らない", () => {
      const root = withNextTask(covering);
      const solution = readFileSync(join(root, taskRel, "private/solution/index.html"), "utf8");
      mkdirSync(join(root, taskRel, "fixed-start"));
      writeFileSync(join(root, taskRel, "fixed-start/index.html"), solution);
      expect(() => build(root)).toThrow("解答例と同じ");
    });
    it("テスト・設定 (protected) を変えられない", () => {
      const root = withFixedStart(
        { "config.json": "{}" },
        { protected: ["tests/**", "config.json"] },
      );
      expect(() => build(root)).toThrow("protected");
    });
    it("大きすぎる配布ファイル・開始点は検査で落とす", () => {
      const big = "x".repeat(TASK_BUNDLE_LIMITS.fileBytes + 1);
      expect(() => build(withFixedStart({ "vendor.js": big }))).toThrow("固定した開始点の");
      const half = "x".repeat(Math.ceil(TASK_BUNDLE_LIMITS.totalBytes / 2) + 1);
      expect(() => build(withFixedStart({ "a.js": half, "b.js": half }))).toThrow(
        "合計が大きすぎます",
      );
      const root = fixture();
      writeFileSync(join(root, unitRel, "q01-first-page/starter/vendor.js"), big);
      expect(() => build(root)).toThrow("大きすぎます");
    });
    it("private/ や .stella を置けない", () => {
      expect(() => build(withFixedStart({ "private/a.txt": "x" }))).toThrow("private を置けません");
      expect(() => build(withFixedStart({ ".stella/task.json": "{}" }))).toThrow(
        ".stella を置けません",
      );
    });
    it("確認A・Bには置けず、課題名に予約した接尾辞を使えない", () => {
      const root = withFixedStart({ "index.html": "<!doctype html>" });
      const raw = JSON.parse(readFileSync(join(root, taskRel, "task.json"), "utf8")) as Record<
        string,
        unknown
      >;
      patchTask(root, taskRel, {
        kind: "assessment-a",
        support: { hintLevels: 0, solutionUnlock: "passed" },
        submit: { ...(raw.submit as object), explanation: true },
      });
      writeFileSync(join(root, taskRel, "hints.md"), "");
      expect(() => build(root)).toThrow("確認A・B");
      const renamed = fixture();
      const original = `${unitRel}/q01-first-page`;
      cpSync(join(renamed, original), join(renamed, `${original}-fixed-start`), {
        recursive: true,
      });
      expect(() => build(renamed)).toThrow("-fixed-start");
    });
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
      support: { hintLevels: 0, solutionUnlock: "never" },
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
