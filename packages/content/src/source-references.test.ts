import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import {
  type AssignmentResolver,
  checkSourceReferences,
  createLegacyBaseline,
  isTechnologyLandingPage,
  pendingApprovalSummary,
  resolveSharedAssignment,
  sharedAssignmentResolver,
  unitContentHash,
} from "./check-source-references.js";
import { buildContentManifest } from "./manifest.js";
import { findAssignment } from "../../shared/src/problems/index.js";
import {
  getEntryFile,
  getLanguage,
  getStaticAnalysisSettings,
} from "../../shared/src/assignment-helpers.js";
import { parsePublicSourceReferences } from "../../shared/src/tasks/source-reference.js";
import {
  parseUnitReferences,
  publicReferences,
  readSourceRefs,
  readSourceRegistry,
  readUnitReferences,
  referenceContentIds,
  referencedMarkdown,
  referencesMarkdown,
} from "./source-references.js";

const content = join(dirname(fileURLToPath(import.meta.url)), "..");
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "stella-sources-"));
  roots.push(root);
  mkdirSync(join(root, "stages"));
  cpSync(join(content, "src/__fixtures__/format2-sample"), join(root, "stages/dev-env-basics"), {
    recursive: true,
  });
  // 参照元の変更を検証する承認済み単元だけを使う。
  rmSync(join(root, "stages/dev-env-basics/modules/u00-start"), { recursive: true });
  for (const name of ["skills.json", "patterns.json", "environments", "sources"])
    cpSync(join(content, name), join(root, name), { recursive: true });
  const registry = JSON.parse(readFileSync(join(root, "sources/registry.json"), "utf8"));
  // 台帳の並びや他の参照元が増えても、変更する見本の参照元を一定にする。
  registry.sources = registry.sources.filter(
    (source: { id: string }) => source.id === "SRC-mdn-html-20261005",
  );
  if (registry.sources.length !== 1) throw new Error("fixture の参照元が台帳にありません");
  // この承認はテストデータだけ。実教材の草稿を承認済みにしない。
  registry.sources[0].review = {
    status: "approved",
    reviewer: "fixture-reviewer",
    reviewedAt: "2026-10-05",
    scope: "test fixture",
  };
  writeFileSync(join(root, "sources/registry.json"), JSON.stringify(registry));
  const unit = join(root, "stages/dev-env-basics/modules/m0-first-page");
  const refs = JSON.parse(readFileSync(join(unit, "references.json"), "utf8"));
  for (const use of refs.uses) use.reviewStatus = "approved";
  writeFileSync(join(unit, "references.json"), JSON.stringify(refs));
  return { root, unit };
}
const legacyExerciseId = "S0-FePseudo-Ch00-01-max-of-two";

function legacyExerciseFixture(root: string) {
  const stage = join(root, "stages/legacy-exercises");
  const exerciseUnit = join(stage, "modules/m1-exercises");
  const readingUnit = join(stage, "modules/m2-reading");
  for (const [unit, lesson] of [
    [exerciseUnit, "1"],
    [readingUnit, "2"],
  ]) {
    const topic = join(unit, "l1-intro/t1-intro");
    mkdirSync(topic, { recursive: true });
    writeFileSync(
      join(topic, "slides.md"),
      `---\nid: ${lesson}-1-1\ntitle: 練習\ntakeaway: 手順を確かめる\n---\n# 練習\n`,
    );
  }
  writeFileSync(
    join(stage, "stage.json"),
    JSON.stringify({
      title: "旧形式の練習",
      modules: { "m1-exercises": "演習", "m2-reading": "読み物" },
      exercises: { "1-1": [{ id: legacyExerciseId, title: "大きい方を返す" }] },
    }),
  );
  return { stage, exerciseUnit, readingUnit };
}
function patch(file: string, change: (row: Record<string, unknown>) => void) {
  const row = JSON.parse(readFileSync(file, "utf8"));
  change(row);
  writeFileSync(file, JSON.stringify(row));
}
function append(file: string, text: string) {
  writeFileSync(file, readFileSync(file, "utf8") + text);
}
/** 内容を改訂した単元の版を上げ、確認し直した内容の指紋を記録する。 */
function reReview(unit: string, version: string) {
  patch(join(unit, "references.json"), (row) => {
    row.unitId = `dev-env-basics/m0-first-page@${version}`;
    row.contentHash = unitContentHash(unit);
  });
}
describe("参照元の公開ゲートと表示", () => {
  it("承認済みで具体的な参照と環境がある単元は通す", () => {
    const { root } = fixture();
    expect(checkSourceReferences(root)).toEqual([]);
  });
  describe("使用箇所ごとの環境", () => {
    const readme = "tasks/q01-first-page/README.md";
    function mixedEnvironment() {
      const data = fixture();
      patch(join(data.unit, "tasks/q01-first-page/task.json"), (row) => {
        row.environment = "diagnose-node-01";
      });
      reReview(data.unit, "3");
      return data;
    }
    function override(unit: string, environmentRef: unknown, contentId = readme) {
      patch(join(unit, "references.json"), (row) => {
        const use = (row.uses as Record<string, unknown>[]).find((u) => u.contentId === contentId);
        if (!use) throw new Error(`使用箇所がありません: ${contentId}`);
        use.environmentRef = environmentRef;
      });
    }
    it("使用箇所の環境で課題を照合し、既定と指紋・公開表示を変えない", () => {
      const { root, unit } = mixedEnvironment();
      const before = unitContentHash(unit);
      const displayed = publicReferences(
        readUnitReferences(unit),
        readSourceRegistry(root),
        readme,
      );
      override(unit, "diagnose-node-01@1");
      expect(
        readUnitReferences(unit)?.uses.find((u) => u.contentId === readme)?.environmentRef,
      ).toBe("diagnose-node-01@1");
      expect(checkSourceReferences(root)).toEqual([]);
      expect(unitContentHash(unit)).toBe(before);
      expect(publicReferences(readUnitReferences(unit), readSourceRegistry(root), readme)).toEqual(
        displayed,
      );
    });
    it.each([undefined, "diagnose-git-01@1"])(
      "省略時の既定または指定した環境と課題が違えば落とす: %s",
      (environmentRef) => {
        const { root, unit } = mixedEnvironment();
        if (environmentRef !== undefined) override(unit, environmentRef);
        expect(checkSourceReferences(root)).toEqual([
          expect.objectContaining({ message: `${readme}: 課題と参照元の環境が一致しません` }),
        ]);
      },
    );
    it.each([
      ["absent@1", "環境の定義がありません"],
      ["diagnose-node-01@99", "環境の版が一致しません"],
    ])("指定した定義の存在と版を確かめる: %s", (environmentRef, message) => {
      const { root, unit } = mixedEnvironment();
      override(unit, environmentRef);
      expect(checkSourceReferences(root)).toContainEqual(
        expect.objectContaining({ message: expect.stringContaining(`${readme}: ${message}`) }),
      );
    });
    it.each(["", "node", "node@", "@1", "node@1@2", "../node@1", "node@1/2", "node@1 2", null, 1])(
      "読み込みで環境の形の誤りを拒否する: %s",
      (environmentRef) => {
        const { unit } = fixture();
        override(unit, environmentRef);
        expect(() => readUnitReferences(unit)).toThrow(`${readme}.environmentRef`);
      },
    );
    it("課題以外の使用箇所でも指定した環境の存在を確かめる", () => {
      const { root, unit } = fixture();
      override(unit, "absent@1", "l1-save-and-preview/steps.md");
      expect(checkSourceReferences(root)).toEqual([
        expect.objectContaining({ message: expect.stringContaining("環境の定義がありません") }),
      ]);
    });
    it("同じ課題の対応表が複数あっても各使用箇所を照合する", () => {
      const { root, unit } = mixedEnvironment();
      override(unit, "diagnose-node-01@1");
      patch(join(unit, "references.json"), (row) => {
        const uses = row.uses as Record<string, unknown>[];
        const use = { ...uses.find((u) => u.contentId === readme) };
        delete use.environmentRef;
        uses.push(use);
      });
      expect(checkSourceReferences(root)).toEqual([
        expect.objectContaining({ message: `${readme}: 課題と参照元の環境が一致しません` }),
      ]);
    });
    it("使用箇所を指定しても単元の既定とステージの照合は省かない", () => {
      const { root, unit } = mixedEnvironment();
      override(unit, "diagnose-node-01@1");
      patch(join(unit, "references.json"), (row) => {
        row.environmentRef = "diagnose-node-01@1";
      });
      expect(checkSourceReferences(root)).toEqual([
        expect.objectContaining({ message: "ステージ・課題と参照元の環境が一致しません" }),
      ]);
    });
  });
  it.each([
    "dev-env-basics/m0-first-page",
    "dev-env-basics/m0-first-page@",
    "dev-env-basics/m0-first-page@1@2",
    "dev-env-basics/m0-first-page@draft",
    "dev-env-basics/m0-first-page@1.",
    "dev-env-basics/m0-first-page@1.0/extra",
    "dev-env-basics/m0-first-page@1 2",
    "dev-env-basics/m0-first-page@01",
    "dev-env-basics/another@1",
  ])("版を含む unitId の形式と対応先を検査する: %s", (unitId) => {
    const { root, unit } = fixture();
    patch(join(unit, "references.json"), (row) => {
      row.unitId = unitId;
    });
    expect(checkSourceReferences(root)).toEqual([
      expect.objectContaining({ severity: "error", message: expect.stringContaining("unitId") }),
    ]);
  });
  it("ドット区切りの版を持つ単元も検査を通す", () => {
    const { root, unit } = fixture();
    patch(join(unit, "references.json"), (row) => {
      row.unitId = "dev-env-basics/m0-first-page@1.0.0";
    });
    expect(checkSourceReferences(root)).toEqual([]);
  });
  describe("unitId の版を確認した内容に結び付ける", () => {
    const task = "tasks/q01-first-page";
    it.each<[string, (unit: string, root: string) => void]>([
      ["解説", (unit) => append(join(unit, "l1-save-and-preview/steps.md"), "\n説明を加える。\n")],
      ["課題の採点", (unit) => append(join(unit, `${task}/tests/page.checks.json`), "\n")],
      ["課題のテスト", (unit) => append(join(unit, `${task}/tests/README.md`), "\n確認を足す。\n")],
      [
        "解答例",
        (unit) => append(join(unit, `${task}/private/solution/src/page.html`), "<!-- 別解 -->"),
      ],
      [
        "単元名",
        (_unit, root) =>
          patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
            (row.modules as Record<string, string>)["m0-first-page"] = "変更した単元名";
          }),
      ],
    ])("同じ版のまま%sを変えると止め、版を上げて確認し直せば通す", (_label, change) => {
      const { root, unit } = fixture();
      change(unit, root);
      expect(checkSourceReferences(root)).toEqual([
        expect.objectContaining({
          severity: "error",
          message: expect.stringContaining("contentHash"),
        }),
      ]);
      reReview(unit, "2");
      expect(checkSourceReferences(root)).toEqual([]);
    });
    it("references.json・sourceRefs・課題の sources と JSON の書式だけの変更では指紋を変えない", () => {
      const { root, unit } = fixture();
      const before = unitContentHash(unit);
      patch(join(unit, "references.json"), (row) => {
        (row.uses as Record<string, unknown>[])[0].usedFor = "対応の説明を書き直した";
      });
      expect(checkSourceReferences(root)).toEqual([]);
      const steps = join(unit, "l1-save-and-preview/steps.md");
      writeFileSync(
        steps,
        readFileSync(steps, "utf8").replace(/^sourceRefs: .*$/m, "sourceRefs: []"),
      );
      const file = join(unit, `${task}/task.json`);
      const definition = { ...JSON.parse(readFileSync(file, "utf8")), sources: [] };
      writeFileSync(file, JSON.stringify(Object.fromEntries(Object.entries(definition).reverse())));
      expect(unitContentHash(unit)).toBe(before);
    });
    it("ステージの review を変えても指紋を変えない", () => {
      const { root, unit } = fixture();
      const before = unitContentHash(unit);
      const stage = join(root, "stages/dev-env-basics/stage.json");
      for (const review of [false, true]) {
        patch(stage, (row) => {
          row.review = review;
        });
        expect(unitContentHash(unit)).toBe(before);
      }
    });
    it("設問の topic と review だけを外し、注記の空白・スキル・本文を指紋に含める", () => {
      const { unit } = fixture();
      const knowledge = join(unit, "l1-save-and-preview/knowledge.md");
      const prefix = "\t<!-- kind: single; skills: preview-changes";
      const suffix = "  \t--> \t";
      const source = readFileSync(knowledge, "utf8").replace(
        "<!-- kind: single; skills: preview-changes -->",
        prefix + suffix,
      );
      writeFileSync(knowledge, source);
      const before = unitContentHash(unit);
      for (const fields of [
        "; topic: t1-saved-html",
        "; review: no",
        "; topic: t1-saved-html; review: yes",
        ";\treview: no; topic: t1-saved-html, t2-preview",
      ]) {
        writeFileSync(knowledge, source.replace(prefix + suffix, prefix + fields + suffix));
        expect(unitContentHash(unit)).toBe(before);
      }
      for (const changed of [
        source.replace(prefix, prefix.replace("preview-changes", "html-document")),
        source.replace(suffix, " -->"),
        source.replace("編集したファイルを保存する", "編集中のファイルを保存する"),
      ]) {
        writeFileSync(knowledge, changed);
        expect(unitContentHash(unit)).not.toBe(before);
      }
    });
    it("設問の外やコード例にある注記の形の行は指紋に含める", () => {
      const { unit } = fixture();
      const knowledge = join(unit, "l1-save-and-preview/knowledge.md");
      const source = readFileSync(knowledge, "utf8");
      const example = "<!-- kind: single; skills: example -->";
      for (const content of [
        source.replace("## 知識問題\n", `## 知識問題\n\n${example}\n`),
        source.replace("- A. 編集", `~~~html\n${example}\n~~~\n\n- A. 編集`),
      ]) {
        writeFileSync(knowledge, content);
        const before = unitContentHash(unit);
        writeFileSync(
          knowledge,
          content.replace(example, example.replace(" -->", "; review: no -->")),
        );
        expect(unitContentHash(unit)).not.toBe(before);
      }
    });
    it.each(["旧形式", "非公開の knowledge.md", "knowledge.md 以外"])(
      "%s の注記は指紋に含める",
      (kind) => {
        const { root, unit } = fixture();
        const original = join(unit, "l1-save-and-preview/knowledge.md");
        const source = readFileSync(original, "utf8");
        let file = original;
        if (kind === "旧形式") {
          patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
            row.format = 1;
          });
        } else if (kind === "非公開の knowledge.md") {
          file = join(unit, task, "starter/knowledge.md");
        } else {
          file = join(unit, "l1-save-and-preview/practice.md");
        }
        writeFileSync(file, source);
        const before = unitContentHash(unit);
        writeFileSync(
          file,
          source.replace("skills: preview-changes -->", "skills: preview-changes; review: no -->"),
        );
        expect(unitContentHash(unit)).not.toBe(before);
      },
    );
    it.each<[string, string, string | Buffer, string | Buffer]>([
      [
        "スターターの .tsx",
        "starter/src/App.tsx",
        "export const App = () => <h1>見出し</h1>;\n",
        "export const App = () => <h2>見出し</h2>;\n",
      ],
      ["テストの .jsx", "tests/app.test.jsx", "test('h1', () => {});\n", "test('h2', () => {});\n"],
      [
        "解答の .sql",
        "private/solution/schema.sql",
        "create table t (id int);\n",
        "create table t (id text);\n",
      ],
      ["設定の .yaml", "starter/compose.yaml", "services: {}\n", "services: { web: {} }\n"],
      ["拡張子の無いファイル", "starter/Dockerfile", "FROM node:22\n", "FROM node:24\n"],
      // UTF-8 として読むとどちらも U+FFFD になるバイト列。バイトのまま比べる。
      [
        "バイナリのロックファイル",
        "starter/bun.lockb",
        Buffer.from([0, 0xff, 1]),
        Buffer.from([0, 0xfe, 1]),
      ],
    ])("課題の%sを足す・変えると止める", (_label, rel, initial, changed) => {
      const { root, unit } = fixture();
      const file = join(unit, task, rel);
      const original = unitContentHash(unit);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, initial);
      const added = unitContentHash(unit);
      expect(added).not.toBe(original);
      writeFileSync(file, changed);
      expect(unitContentHash(unit)).not.toBe(added);
      expect(checkSourceReferences(root)).toEqual([
        expect.objectContaining({
          severity: "error",
          message: expect.stringContaining("contentHash"),
        }),
      ]);
      reReview(unit, "2");
      expect(checkSourceReferences(root)).toEqual([]);
    });
    it("外す参照元の記録は単元直下の references.json と公開教材の sourceRefs だけで、配布するファイルの同名の記述は含める", () => {
      const { unit } = fixture();
      const nested = join(unit, task, "starter/references.json");
      const starterMd = join(unit, task, "starter/notes.md");
      writeFileSync(nested, '{"items":[1]}');
      writeFileSync(starterMd, "---\nsourceRefs: [a]\n---\n本文\n");
      const before = unitContentHash(unit);
      writeFileSync(nested, '{"items":[2]}');
      expect(unitContentHash(unit)).not.toBe(before);
      const afterNested = unitContentHash(unit);
      writeFileSync(starterMd, "---\nsourceRefs: [b]\n---\n本文\n");
      expect(unitContentHash(unit)).not.toBe(afterNested);
    });
    describe("ステージと課題が指す環境定義を同じ ID のままでも指紋に含める", () => {
      it.each<[string, (env: Record<string, unknown>) => void]>([
        ["要件", (env) => (env.requirements = { node: { min: "22.12.0" } })],
        ["対象ブラウザー", (env) => (env.browser = "Chromium 140 以降")],
      ])("版を変えずに%sを変えると止める", (_label, change) => {
        const { root, unit } = fixture();
        const before = unitContentHash(unit);
        patch(join(root, "environments/static-web-01.json"), change);
        expect(unitContentHash(unit)).not.toBe(before);
        expect(checkSourceReferences(root)).toEqual([
          expect.objectContaining({
            severity: "error",
            message: expect.stringContaining("contentHash"),
          }),
        ]);
        reReview(unit, "2");
        expect(checkSourceReferences(root)).toEqual([]);
      });
      it("環境の版を上げて environmentRef だけ追随させても、単元の版の更新と再確認を求める", () => {
        const { root, unit } = fixture();
        patch(join(root, "environments/static-web-01.json"), (env) => {
          env.version = "2";
        });
        patch(join(unit, "references.json"), (row) => {
          row.environmentRef = "static-web-01@2";
        });
        expect(checkSourceReferences(root)).toEqual([
          expect.objectContaining({
            severity: "error",
            message: expect.stringContaining("contentHash"),
          }),
        ]);
        reReview(unit, "2");
        expect(checkSourceReferences(root)).toEqual([]);
      });
      it("ステージと違う環境を指す課題はその環境定義も含め、キー順だけの違いでは変えない", () => {
        const { root, unit } = fixture();
        const other = join(root, "environments/node-22.json");
        writeFileSync(other, JSON.stringify({ id: "node-22", version: "1", requirements: {} }));
        patch(join(unit, `${task}/task.json`), (row) => {
          row.environment = "node-22";
        });
        const before = unitContentHash(unit);
        writeFileSync(other, JSON.stringify({ requirements: {}, version: "1", id: "node-22" }));
        expect(unitContentHash(unit)).toBe(before);
        patch(other, (env) => {
          env.requirements = { node: { min: "22.12.0" } };
        });
        expect(unitContentHash(unit)).not.toBe(before);
      });
    });
    it("指紋から外す生成物・OS の管理ファイルは .gitignore 済みで、置いても指紋を変えない", () => {
      const { unit } = fixture();
      const before = unitContentHash(unit);
      const topic = join(unit, "l1-save-and-preview/t1-saved-html");
      mkdirSync(join(topic, "assets"));
      writeFileSync(join(topic, "slides.pptx"), "pptx");
      writeFileSync(join(topic, "assets/figure.diagram.png"), "png");
      writeFileSync(join(unit, ".DS_Store"), "junk");
      mkdirSync(join(unit, `${task}/starter/node_modules/pkg`), { recursive: true });
      writeFileSync(join(unit, `${task}/starter/node_modules/pkg/index.js`), "x");
      mkdirSync(join(unit, `${task}/tests/__pycache__`));
      writeFileSync(join(unit, `${task}/tests/__pycache__/test.pyc`), "x");
      expect(unitContentHash(unit)).toBe(before);
      // コミットできる名前を外すと、配布する内容の変更を見逃す。
      const ignored = readFileSync(join(content, "../../.gitignore"), "utf8").split("\n");
      for (const line of [
        ".DS_Store",
        "node_modules",
        "packages/content/stages/**/slides.pptx",
        "packages/content/stages/**/*.diagram.png",
        "packages/content/**/__pycache__/",
      ])
        expect(ignored).toContain(line);
    });
    it("廃止したレッスンのまとめを指紋から外し、同名の配布ファイルは含める", () => {
      const { unit } = fixture();
      const before = unitContentHash(unit);
      writeFileSync(join(unit, "l1-save-and-preview/doc.md"), "# 旧まとめ\n");
      expect(unitContentHash(unit)).toBe(before);
      writeFileSync(join(unit, `${task}/starter/doc.md`), "# 配布用の文書\n");
      expect(unitContentHash(unit)).not.toBe(before);
    });
    it("シンボリックリンクは黙って飛ばさず止める", () => {
      const { unit } = fixture();
      symlinkSync(join(unit, "unit.json"), join(unit, `${task}/starter/linked.json`));
      expect(() => unitContentHash(unit)).toThrow("シンボリックリンク");
    });
    it.each([undefined, "", "abc", "A".repeat(64), `${"0".repeat(63)}g`])(
      "確認した内容の指紋 contentHash (%s) が無い・不正な references.json を拒否する",
      (contentHash) => {
        const file = join(
          content,
          "src/__fixtures__/format2-sample/modules/m0-first-page/references.json",
        );
        const row = { ...JSON.parse(readFileSync(file, "utf8")), contentHash };
        expect(() => parseUnitReferences(row)).toThrow("contentHash");
      },
    );
    it("旧単元の references.json も版と内容を結び付け、改訂した単元ではエラーにする", () => {
      const { root, unit } = fixture();
      patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
        delete row.format;
      });
      reReview(unit, "1");
      const baseline = createLegacyBaseline(root, "test-base");
      expect(checkSourceReferences(root, baseline)).toEqual([]);
      append(join(unit, "l1-save-and-preview/steps.md"), "\n説明を加える。\n");
      expect(checkSourceReferences(root, baseline)).toEqual([
        expect.objectContaining({
          severity: "error",
          message: expect.stringContaining("contentHash"),
        }),
      ]);
    });
  });
  it.each([
    "unregistered",
    "landing",
    "environment",
    "version",
    "missing-mapping",
    "missing-frontmatter",
  ])("%s を必須単元のエラーにする", (kind) => {
    const { root, unit } = fixture();
    if (["unregistered", "landing"].includes(kind))
      patch(join(root, "sources/registry.json"), (row) => {
        const sources = row.sources as Record<string, unknown>[];
        if (kind === "unregistered") row.sources = [];
        if (kind === "landing") sources[0].url = "https://react.dev/";
      });
    else if (kind === "missing-frontmatter") {
      const file = join(unit, "l1-save-and-preview/steps.md");
      writeFileSync(file, readFileSync(file, "utf8").replace(/^---\n[\s\S]*?\n---\n/, ""));
    } else
      patch(join(unit, "references.json"), (row) => {
        const uses = row.uses as Record<string, unknown>[];
        if (kind === "environment") row.environmentRef = "absent@1";
        if (kind === "version") row.environmentRef = "static-web-01@99";
        if (kind === "missing-mapping") row.uses = uses.slice(1);
      });
    expect(checkSourceReferences(root).some((d) => d.severity === "error")).toBe(true);
  });
  it.each(["reviewer", "reviewedAt", "scope"])("承認済み資料の %s は必須のまま", (field) => {
    const { root } = fixture();
    patch(join(root, "sources/registry.json"), (row) => {
      const review = (row.sources as Record<string, unknown>[])[0].review as Record<
        string,
        unknown
      >;
      delete review[field];
    });
    expect(() => checkSourceReferences(root)).toThrow(field);
  });
  it.each(["usage", "source", "legacy-usage", "legacy-source"])(
    "%s の承認待ちだけなら警告にして通す",
    (target) => {
      const { root, unit } = fixture();
      if (target.startsWith("legacy-"))
        patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
          delete row.format;
        });
      reReview(unit, "2");
      if (target.endsWith("usage"))
        patch(join(unit, "references.json"), (row) => {
          (row.uses as Record<string, unknown>[])[0].reviewStatus = "draft";
        });
      else
        patch(join(root, "sources/registry.json"), (row) => {
          (row.sources as Record<string, unknown>[])[0].review = { status: "draft" };
        });
      expect(checkSourceReferences(root)).toEqual([
        {
          unitId: "dev-env-basics/m0-first-page",
          severity: "warning",
          kind: "pending-approval",
          message: expect.stringContaining("レビュー状態が approved ではありません"),
        },
      ]);
      patch(join(unit, "references.json"), (row) => {
        row.contentHash = "0".repeat(64);
        (row.uses as Record<string, unknown>[])[0].contentId = "missing.md";
      });
      const diagnostics = checkSourceReferences(root);
      for (const message of ["contentHash", "参照の対応先がありません"])
        expect(diagnostics).toContainEqual(
          expect.objectContaining({
            severity: "error",
            message: expect.stringContaining(message),
          }),
        );
      expect(diagnostics.some((d) => d.kind === "pending-approval")).toBe(true);
    },
  );
  it("承認待ちの要約を単元ごとに集計し、ほかの指摘を含めない", () => {
    const pending = (unitId: string) => ({
      unitId,
      severity: "warning" as const,
      kind: "pending-approval" as const,
      message: "承認待ち",
    });
    const others = [
      { unitId: "legacy/m0", severity: "warning" as const, message: "不足" },
      { unitId: "stage/m0", severity: "error" as const, message: "不一致" },
    ];
    expect(pendingApprovalSummary([])).toBe("");
    expect(pendingApprovalSummary(others)).toBe("");
    expect(
      pendingApprovalSummary([
        pending("stage/m0"),
        ...others,
        pending("stage/m1"),
        pending("stage/m0"),
      ]),
    ).toBe(
      [
        "### 参照元の承認待ち",
        "",
        "| 単元 | 承認待ち |",
        "| --- | ---: |",
        "| stage/m0 | 2 件 |",
        "| stage/m1 | 1 件 |",
        "",
        "承認待ちはマージ・公開を止めません。講師は [SOURCE_GUIDE の「書く順序」5](https://github.com/otomatty/stella/blob/main/packages/content/SOURCE_GUIDE.md#書く順序) に沿って資料と本文を確認し、承認してください。",
        "",
      ].join("\n"),
    );
  });
  it("旧形式は未改訂の不足を警告、新規・本文改訂をエラーにする", () => {
    const { root, unit } = fixture();
    patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
      delete row.format;
    });
    rmSync(join(unit, "references.json"));
    const baseline = createLegacyBaseline(root, "test-base");
    expect(checkSourceReferences(root, baseline).every((d) => d.severity === "warning")).toBe(true);
    const steps = join(unit, "l1-save-and-preview/steps.md");
    writeFileSync(steps, readFileSync(steps, "utf8") + "\n新しい説明を加える。\n");
    expect(checkSourceReferences(root, baseline).some((d) => d.severity === "error")).toBe(true);
    cpSync(unit, join(root, "stages/dev-env-basics/modules/m1-new"), { recursive: true });
    expect(
      checkSourceReferences(root, baseline).some(
        (d) => d.unitId.endsWith("/m1-new") && d.severity === "error",
      ),
    ).toBe(true);
    baseline.exemptions.push({
      unitId: "dev-env-basics/m0-first-page",
      contentHash: unitContentHash(unit),
      reason: "表記だけの修正を確認",
      reviewer: "fixture-reviewer",
      reviewedAt: "2026-10-05",
    });
    expect(
      checkSourceReferences(root, baseline)
        .filter((d) => d.unitId.endsWith("/m0-first-page"))
        .every((d) => d.severity === "warning"),
    ).toBe(true);
  });
  it("基準に無い旧単元は例外を記録しても必須のまま", () => {
    const { root, unit } = fixture();
    patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
      delete row.format;
    });
    rmSync(join(unit, "references.json"));
    const baseline = createLegacyBaseline(root, "test-base");
    const added = join(root, "stages/dev-env-basics/modules/m1-new");
    cpSync(unit, added, { recursive: true });
    baseline.exemptions.push({
      unitId: "dev-env-basics/m1-new",
      contentHash: unitContentHash(added),
      reason: "表記だけの修正を確認",
      reviewer: "fixture-reviewer",
      reviewedAt: "2026-10-05",
    });
    const diagnostics = checkSourceReferences(root, baseline);
    expect(diagnostics.filter((d) => d.unitId === "dev-env-basics/m1-new")).toEqual([
      expect.objectContaining({
        severity: "error",
        message: expect.stringContaining("references.json"),
      }),
    ]);
    expect(
      diagnostics
        .filter((d) => d.unitId === "dev-env-basics/m0-first-page")
        .every((d) => d.severity === "warning"),
    ).toBe(true);
  });
  describe("旧単元の例外は実在する確認日の記録だけを認める", () => {
    function revisedWithExemption(reviewedAt: string) {
      const { root, unit } = fixture();
      patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
        delete row.format;
      });
      rmSync(join(unit, "references.json"));
      const baseline = createLegacyBaseline(root, "test-base");
      append(join(unit, "l1-save-and-preview/steps.md"), "\n表記を直す。\n");
      baseline.exemptions.push({
        unitId: "dev-env-basics/m0-first-page",
        contentHash: unitContentHash(unit),
        reason: "表記だけの修正を確認",
        reviewer: "fixture-reviewer",
        reviewedAt,
      });
      return checkSourceReferences(root, baseline);
    }
    it.each(["2026-99-99", "2026-02-30", "2025-02-29", "2026-13-01", "2026-10-5"])(
      "確認日 %s の例外では改訂済みの単元を免除しない",
      (reviewedAt) => {
        expect(revisedWithExemption(reviewedAt).some((d) => d.severity === "error")).toBe(true);
      },
    );
    it.each(["2026-10-05", "2024-02-29"])("確認日 %s の例外は免除する", (reviewedAt) => {
      const diagnostics = revisedWithExemption(reviewedAt);
      expect(diagnostics.length).toBeGreaterThan(0);
      expect(diagnostics.every((d) => d.severity === "warning")).toBe(true);
    });
    it("台帳の日付も同じ基準で検査し、形だけ合う日付を理由つきで拒否する", () => {
      const { root } = fixture();
      patch(join(root, "sources/registry.json"), (row) => {
        (row.sources as Record<string, unknown>[])[0].checkedAt = "2026-99-99";
      });
      expect(() => checkSourceReferences(root)).toThrow("YYYY-MM-DD");
    });
  });
  it("前提の変更と参照元の追記では未改訂の基準を変えない", () => {
    const { root, unit } = fixture();
    const before = unitContentHash(unit);
    writeFileSync(join(unit, "references.json"), "{}");
    patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
      row.parent = "another";
      row.prerequisites = ["another"];
      row.appearances = ["new-island"];
      row.appearancePrerequisites = { "new-island": ["another"] };
    });
    expect(unitContentHash(unit)).toBe(before);
  });
  it("ファイルの境界を指紋に含め、内容に区切りやパスを入れた別の構成と区別する", () => {
    const { unit } = fixture();
    writeFileSync(join(unit, "zz1"), "X");
    writeFileSync(join(unit, "zz2"), "Y");
    const split = unitContentHash(unit);
    rmSync(join(unit, "zz2"));
    writeFileSync(join(unit, "zz1"), "Xzz2\0Y");
    expect(unitContentHash(unit)).not.toBe(split);
  });
  it("画像の参照先はタイトル・括弧・<> 囲みを Markdown の規則で読んで使用箇所に結び付ける", () => {
    const source = [
      '![図](t1/assets/page.svg "キャプション")',
      "![図](t1/assets/a(1).svg)",
      "![図](<t1/assets/my page.svg>)",
      "![図](t1/assets/b\\).svg 'title')",
    ].join("\n");
    expect(referenceContentIds(source, "m0/l1/steps.md")).toEqual([
      "m0/l1/steps.md",
      "m0/l1/t1/assets/page.svg",
      "m0/l1/t1/assets/a(1).svg",
      "m0/l1/t1/assets/my page.svg",
      "m0/l1/t1/assets/b).svg",
    ]);
  });
  it("alt のエスケープと参照形式の画像も使用箇所に結び付け、コードの中の画像は数えない", () => {
    const source = [
      "---",
      "sourceRefs: [SRC-a]",
      "note: ![front](t1/assets/front.svg)",
      "---",
      "![a\\]b](t1/assets/escaped.svg)",
      "",
      "![図][Page] と ![page][] と ![page]、未定義の ![none] は画像にならない。",
      "",
      "`![code](t1/assets/span.svg)`",
      "",
      "```md",
      "![fence](t1/assets/fence.svg)",
      "```",
      "",
      "    ![indented](t1/assets/indented.svg)",
      "",
      "<!-- ![comment](t1/assets/comment.svg) -->",
      "",
      '[ PAGE ]: t1/assets/page.svg "タイトル"',
      "[page]: t1/assets/second-definition.svg",
      "[unused]: t1/assets/unused.svg",
    ].join("\n");
    expect(referenceContentIds(source, "m0/l1/steps.md")).toEqual([
      "m0/l1/steps.md",
      "m0/l1/t1/assets/escaped.svg",
      "m0/l1/t1/assets/page.svg",
      "m0/l1/t1/assets/page.svg",
      "m0/l1/t1/assets/page.svg",
    ]);
  });
  it("参照元の記録が無くても front-matter (sourceRefs) を本文に出さない", () => {
    const body = referencedMarkdown("---\nsourceRefs: [mdn-html]\n---\n# 本文\n", [], undefined);
    expect(body).not.toContain("sourceRefs");
    expect(body).toContain("# 本文");
  });
  it("ステージの予定時間 (plannedHours) の追加・変更では指紋を変えない", () => {
    const { root, unit } = fixture();
    const before = unitContentHash(unit);
    patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
      row.plannedHours = 123;
    });
    expect(unitContentHash(unit)).toBe(before);
    patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
      delete row.plannedHours;
    });
    expect(unitContentHash(unit)).toBe(before);
  });
  it("スキルツリーの掲載 (audience・category・theme) の変更では指紋を変えない", () => {
    const { root, unit } = fixture();
    const before = unitContentHash(unit);
    patch(join(root, "stages/dev-env-basics/stage.json"), (row) => {
      row.audience = "granted";
      row.category = "Python";
      row.theme = "別のテーマ";
    });
    expect(unitContentHash(unit)).toBe(before);
  });
  it.each(["id", "title"])(
    "旧演習の %s の変更は該当単元だけを公開検査の必須対象にする",
    (field) => {
      const { root } = fixture();
      const { stage } = legacyExerciseFixture(root);
      const baseline = createLegacyBaseline(root, "test-base");
      expect(checkSourceReferences(root, baseline).every((d) => d.severity === "warning")).toBe(
        true,
      );
      patch(join(stage, "stage.json"), (row) => {
        const exercises = row.exercises as Record<string, Record<string, string>[]>;
        exercises["1-1"][0][field] = `changed-${field}`;
      });
      const errors = checkSourceReferences(root, baseline).filter((d) => d.severity === "error");
      expect(new Set(errors.map((d) => d.unitId))).toEqual(
        new Set(["legacy-exercises/m1-exercises"]),
      );
    },
  );
  it("ステージの説明の変更は全単元、単元名の変更は該当単元を改訂済みとして扱う", () => {
    const { root } = fixture();
    const { stage } = legacyExerciseFixture(root);
    const baseline = createLegacyBaseline(root, "test-base");
    patch(join(stage, "stage.json"), (row) => {
      (row.modules as Record<string, string>)["m1-exercises"] = "変更した単元名";
    });
    const errors = () =>
      new Set(
        checkSourceReferences(root, baseline)
          .filter((d) => d.severity === "error")
          .map((d) => d.unitId),
      );
    expect(errors()).toEqual(new Set(["legacy-exercises/m1-exercises"]));
    patch(join(stage, "stage.json"), (row) => {
      row.description = "変更した説明";
    });
    expect(errors()).toEqual(new Set(Object.keys(baseline.units)));
  });
  describe("旧演習の課題定義 (packages/shared/src/problems) を指紋に含める", () => {
    function withEdit(change: (definition: Record<string, unknown>) => void): AssignmentResolver {
      return (id) => {
        const definition = resolveSharedAssignment(id);
        if (id !== legacyExerciseId) return definition;
        const copy = structuredClone(definition) as Record<string, unknown>;
        change(copy);
        return copy;
      };
    }
    it.each<[string, (definition: Record<string, unknown>) => void]>([
      ["説明", (d) => (d.description = `${d.description}\n補足を加えた。`)],
      ["テスト", (d) => (d.tests = [...(d.tests as unknown[]), { name: "追加", code: "true" }])],
      ["スターター", (d) => (d.starterFiles = [])],
      ["解答", (d) => (d.solution = "// 別の解答")],
      ["採点設定", (d) => (d.staticAnalysis = { eslint: { rules: { eqeqeq: "off" } }, ast: {} })],
    ])("同じ ID のまま %s を変えると該当単元だけを必須にする", (_label, change) => {
      const { root } = fixture();
      legacyExerciseFixture(root);
      const baseline = createLegacyBaseline(root, "test-base");
      expect(checkSourceReferences(root, baseline).every((d) => d.severity === "warning")).toBe(
        true,
      );
      const errors = checkSourceReferences(root, baseline, withEdit(change)).filter(
        (d) => d.severity === "error",
      );
      expect(new Set(errors.map((d) => d.unitId))).toEqual(
        new Set(["legacy-exercises/m1-exercises"]),
      );
    });
    it("seed と同じく Lint プリセットを合成した採点設定で比べ、既定値の明示だけでは変えない", () => {
      const { exerciseUnit: unit } = legacyExerciseFixture(fixture().root);
      const shared = { findAssignment, getEntryFile, getLanguage, getStaticAnalysisSettings };
      const before = unitContentHash(unit, sharedAssignmentResolver(shared));
      expect(before).not.toBe(unitContentHash(unit, () => null));
      // 擬似言語の課題は entryFile に starterFiles[0] と同じ main.fe を明示している。
      // 省略しても seed が投入する入口ファイルは変わらない。
      const implicitEntry = sharedAssignmentResolver({
        ...shared,
        findAssignment: (id) => {
          const assignment = findAssignment(id);
          return assignment && { ...assignment, entryFile: undefined };
        },
      });
      expect(unitContentHash(unit, implicitEntry)).toBe(before);
      const otherEntry = sharedAssignmentResolver({
        ...shared,
        findAssignment: (id) => {
          const assignment = findAssignment(id);
          return assignment && { ...assignment, entryFile: "other.fe" };
        },
      });
      expect(unitContentHash(unit, otherEntry)).not.toBe(before);
      const presetChanged = sharedAssignmentResolver({
        ...shared,
        getStaticAnalysisSettings: (assignment) => {
          const settings = getStaticAnalysisSettings(assignment);
          return { ...settings, eslintRules: { ...settings.eslintRules, curly: "off" } };
        },
      });
      expect(unitContentHash(unit, presetChanged)).not.toBe(before);
    });
    it("課題定義のキー順では指紋を変えず、演習の無い単元は課題定義を読まない", () => {
      const { exerciseUnit, readingUnit } = legacyExerciseFixture(fixture().root);
      const reversed: AssignmentResolver = (id) => {
        const definition = resolveSharedAssignment(id) as Record<string, unknown>;
        return Object.fromEntries(Object.entries(definition).reverse());
      };
      expect(unitContentHash(exerciseUnit, reversed)).toBe(unitContentHash(exerciseUnit));
      const resolved: string[] = [];
      unitContentHash(readingUnit, (id) => {
        resolved.push(id);
        return null;
      });
      expect(resolved).toEqual([]);
    });
  });
  it("stage.json のキー順と空白だけを変えても未改訂の判定は維持する", () => {
    const { root, unit } = fixture();
    const before = unitContentHash(unit);
    const file = join(root, "stages/dev-env-basics/stage.json");
    const config = JSON.parse(readFileSync(file, "utf8"));
    writeFileSync(
      file,
      JSON.stringify(Object.fromEntries(Object.entries(config).reverse()), null, 4),
    );
    expect(unitContentHash(unit)).toBe(before);
  });
  it("本文・単元末尾・IDEの配布manifestから同じ出典を読める", () => {
    const { root } = fixture();
    const manifest = buildContentManifest(join(root, "stages"));
    const publicTask = manifest.tasks[0].bundle;
    expect(publicTask.manifest.references?.[0]).toMatchObject({
      publisher: "MDN Web Docs contributors",
      environmentRef: "static-web-01@1",
      authorship: "original-exercise",
    });
    expect(JSON.stringify(publicTask)).not.toContain("fixture-reviewer");
    const lessons = manifest.stages[0].sections?.flatMap((s) => s.lessons) ?? [];
    const steps = lessons.find((l) => l.id.startsWith("steps-"));
    const slides = lessons.find((l) => l.type === "slides");
    const reference = "— MDN Web Docs contributors / HTML とは / 初めての HTML 文書の作成 / 見出し";
    expect(steps?.markdown).toContain(reference);
    expect(steps?.markdown).not.toContain("sourceRefs:");
    expect(slides?.markdown?.split("\n\n---\n\n").at(-1)).toContain(reference);
    const quiz = lessons.find((l) => l.type === "quiz");
    expect(quiz?.markdown).toBe("");
    const unitReferences = lessons.at(-1)?.markdown?.split("## 単元の参照元\n").at(1);
    expect(unitReferences).toContain(reference);
    expect(unitReferences?.match(/MDN Web Docs contributors/g)).toHaveLength(1);
    for (const markdown of [steps?.markdown, slides?.markdown, unitReferences]) {
      expect(markdown).not.toMatch(/確認日:|環境:|確認すること:|資料:|要約・概念の参照/);
    }
    expect(publicTask.files).not.toHaveProperty("README.md");
    expect(publicTask.manifest.references).toEqual([
      expect.objectContaining({
        usedFor: expect.stringContaining("教材独自の課題"),
        environmentRef: "static-web-01@1",
      }),
    ]);
  });
  it("テキストレッスンが無い単元は、最後のスライドの末尾に参照元を足す", () => {
    const { root, unit } = fixture();
    const before = buildContentManifest(join(root, "stages"));
    const beforeLessons = before.stages[0].sections?.[0].lessons ?? [];
    const beforeSlides = beforeLessons.find((lesson) => lesson.type === "slides");
    const beforeText = [...beforeLessons].reverse().find((lesson) => lesson.type === "text");
    const marker = "\n\n## 単元の参照元\n";
    if (!beforeSlides?.markdown || !beforeText?.markdown)
      throw new Error("見本のレッスンがありません");
    expect(beforeSlides.markdown).not.toContain("## 単元の参照元");
    expect(beforeText.type).toBe("text");
    const footer = beforeText.markdown.slice(beforeText.markdown.lastIndexOf(marker));
    expect(footer.startsWith(marker)).toBe(true);

    rmSync(join(unit, "l1-save-and-preview/steps.md"));
    rmSync(join(unit, "tasks"), { recursive: true });
    const afterLessons =
      buildContentManifest(join(root, "stages")).stages[0].sections?.[0].lessons ?? [];
    const afterSlides = afterLessons.find((lesson) => lesson.id === beforeSlides.id);
    expect(afterLessons.some((lesson) => lesson.type === "text")).toBe(false);
    expect(afterLessons.some((lesson) => lesson.id.startsWith("steps-"))).toBe(false);
    expect(afterSlides?.totalPages).toBe(beforeSlides.totalPages);
    expect(afterSlides?.markdown?.split("\n\n---\n\n")).toHaveLength(
      beforeSlides.markdown.split("\n\n---\n\n").length,
    );
    expect(afterSlides?.markdown).toBe(beforeSlides.markdown + footer);
  });
  it("知識問題の参照元は帰属表示が必要な資料だけを載せる", () => {
    const { root, unit } = fixture();
    const contentId = "l1-save-and-preview/knowledge.md";
    patch(join(unit, "references.json"), (row) => {
      (row.uses as Record<string, unknown>[]).push(
        {
          contentId,
          sourceRefs: [],
          usedFor: "教材独自の知識問題",
          authorship: "original-exercise",
          reuse: "original",
          reviewStatus: "approved",
        },
        {
          contentId,
          sourceRefs: ["SRC-mdn-html-20261005"],
          usedFor: "知識問題に引用した説明",
          authorship: "quotation",
          reuse: "quote",
          reviewStatus: "approved",
          attribution: {
            text: "Required quiz credit",
            creator: "Fixture author",
            scope: "引用した説明",
            conditionsUrl: "https://example.org/license",
            checkedAt: "2026-09-30",
            displayAt: contentId,
          },
        },
      );
    });
    const manifest = buildContentManifest(join(root, "stages"));
    const quiz = manifest.stages[0].sections?.[0].lessons.find((l) => l.type === "quiz");
    expect(quiz?.markdown).toContain("## 参照元");
    expect(quiz?.markdown).toContain("[HTML: コンテンツの作成]");
    expect(quiz?.markdown?.match(/MDN Web Docs contributors/g)).toHaveLength(1);
    expect(quiz?.markdown).toContain("Required quiz credit");
    expect(quiz?.markdown).toContain("原作者: Fixture author");
    expect(quiz?.markdown).not.toMatch(/教材独自に作成|確認すること|### Q1\./);
  });
  it("引用・改変は条件と帰属表示を必須にし、private への参照を拒否する", () => {
    const { root, unit } = fixture();
    patch(join(unit, "references.json"), (row) => {
      Object.assign((row.uses as Record<string, unknown>[])[0], {
        authorship: "quotation",
        reuse: "quote",
      });
    });
    expect(checkSourceReferences(root).some((d) => d.message.includes("attribution"))).toBe(true);
    patch(join(root, "sources/registry.json"), (row) => {
      (row.sources as Record<string, unknown>[])[0].url = "https://example.org/private/solution.md";
    });
    expect(() => checkSourceReferences(root)).toThrow("HTTP(S)");
  });
  describe("制作区分 (authorship) と利用方法 (reuse) を両方向で一致させる", () => {
    const use = (authorship: string, reuse: string) => ({
      schemaVersion: "2.1",
      unitId: "dev-env-basics/m0-first-page@1",
      contentHash: "0".repeat(64),
      environmentRef: "static-web-01@1",
      uses: [
        {
          contentId: "l1-save-and-preview/steps.md",
          sourceRefs: ["SRC-mdn-html-20261005"],
          usedFor: "見出しの説明",
          authorship,
          reuse,
          reviewStatus: "approved",
          attribution: {
            text: "Original credit",
            creator: "Fixture author",
            scope: "一部",
            conditionsUrl: "https://example.org/license",
            checkedAt: "2026-10-05",
            displayAt: "l1-save-and-preview/steps.md",
          },
        },
      ],
    });
    it.each([
      ["original", "quote"],
      ["original-exercise", "reprint"],
      ["summary", "quote"],
      ["original", "adapt-code"],
      ["summary", "adapt-diagram"],
      ["quotation", "adapt-code"],
      ["adapted", "reprint"],
      ["quotation", "concept-reference"],
      ["adapted", "original"],
      ["summary", "original"],
    ])("authorship %s と reuse %s は食い違うので拒否する", (authorship, reuse) => {
      expect(() => parseUnitReferences(use(authorship, reuse))).toThrow("食い違います");
    });
    it.each([
      ["quotation", "quote"],
      ["quotation", "reprint"],
      ["adapted", "adapt-code"],
      ["adapted", "adapt-diagram"],
      ["summary", "concept-reference"],
      ["original", "concept-reference"],
      ["original-exercise", "concept-reference"],
      ["original", "original"],
      ["original-exercise", "original"],
    ])("authorship %s と reuse %s は通す", (authorship, reuse) => {
      expect(parseUnitReferences(use(authorship, reuse)).uses[0]).toMatchObject({
        authorship,
        reuse,
      });
    });
    it("独自制作と名乗る引用は公開ゲートで止める", () => {
      const { root, unit } = fixture();
      patch(join(unit, "references.json"), (row) => {
        const [first] = row.uses as Record<string, unknown>[];
        Object.assign(first, use("original", "quote").uses[0], { contentId: first.contentId });
        (first.attribution as Record<string, unknown>).displayAt = first.contentId;
      });
      expect(checkSourceReferences(root)).toContainEqual(
        expect.objectContaining({
          severity: "error",
          message: expect.stringContaining("食い違います"),
        }),
      );
    });
  });
  it("画像の参照先は ?・# を外してデコードし、外部 URL は教材のファイルとして扱わない", () => {
    const source = [
      "![図](t1/assets/page.svg#detail)",
      "![図](t1/assets/page.svg?v=2)",
      "![図](t1/assets/my%20page.svg)",
      "![図](https://example.org/remote.svg)",
      "![図](//cdn.example.org/remote.svg)",
      "![図](data:image/svg+xml;base64,PHN2Zy8+)",
    ].join("\n");
    expect(referenceContentIds(source, "m0/l1/steps.md")).toEqual([
      "m0/l1/steps.md",
      "m0/l1/t1/assets/page.svg",
      "m0/l1/t1/assets/page.svg",
      "m0/l1/t1/assets/my page.svg",
    ]);
  });
  it("課題の README から教材内の画像は参照できない (配布されず壊れた画像になる)", () => {
    const { root, unit } = fixture();
    const task = join(unit, "tasks/q01-first-page");
    mkdirSync(join(task, "assets"));
    writeFileSync(join(task, "assets/flow.svg"), "<svg/>");
    writeFileSync(join(task, "README.md"), "\n![保存と表示の流れ](assets/flow.svg#step)\n");
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      "問題つきの課題には README.md を置きません",
    );
  });
  it("図の出典も解説の近くに出し、帰属表示を省略しない", () => {
    const { root, unit } = fixture();
    const assets = join(unit, "l1-save-and-preview/t1-saved-html/assets");
    mkdirSync(assets);
    writeFileSync(join(assets, "page.svg"), "<svg/>");
    const steps = join(unit, "l1-save-and-preview/steps.md");
    writeFileSync(steps, readFileSync(steps, "utf8") + "\n![図](t1-saved-html/assets/page.svg)\n");
    patch(join(unit, "references.json"), (row) => {
      (row.uses as Record<string, unknown>[]).push({
        contentId: "l1-save-and-preview/t1-saved-html/assets/page.svg",
        sourceRefs: ["SRC-mdn-html-20261005"],
        usedFor: "図で説明する概念",
        authorship: "adapted",
        reuse: "adapt-diagram",
        reviewStatus: "approved",
        attribution: {
          // 文言には原作者も条件も書かない。台帳の項目から補って表示することを確かめる。
          text: "Original diagram credit",
          creator: "Fixture author",
          scope: "図の配色と配置",
          conditionsUrl: "https://example.org/Attrib_copyright_license",
          checkedAt: "2026-09-30",
          displayAt: "l1-save-and-preview/t1-saved-html/assets/page.svg",
        },
      });
    });
    // 図と本文を足したので、版を上げて確認し直した内容として記録する。
    reReview(unit, "2");
    expect(checkSourceReferences(root)).toEqual([]);
    const manifest = buildContentManifest(join(root, "stages"));
    const markdown = manifest.stages[0].sections?.[0].lessons.find((l) =>
      l.id.startsWith("steps-"),
    )?.markdown;
    const attribution = [
      "Original diagram credit",
      "原作者: Fixture author",
      "再利用範囲: 図の配色と配置",
      // URL はエスケープした文字列ではなくリンク先として書く (GFM の自動リンクに `\_` が混ざらない)。
      "利用条件: [https://example.org/Attrib\\_copyright\\_license](<https://example.org/Attrib_copyright_license>)",
      "条件確認日: 2026-09-30",
    ];
    for (const part of attribution) expect(markdown).toContain(part);
    const registry = readSourceRegistry(root);
    const refs = readUnitReferences(unit);
    const references = publicReferences(refs, registry);
    for (const part of attribution) expect(referencesMarkdown(references)).toContain(part);
    // 課題の manifest と同じ公開境界を通しても、帰属表示の項目を落とさない。表示位置は配らない。
    const credited = parsePublicSourceReferences(references).find((r) => r.attribution);
    expect(credited).toMatchObject({
      attribution: "Original diagram credit",
      attributionTerms: {
        creator: "Fixture author",
        scope: "図の配色と配置",
        conditionsUrl: "https://example.org/Attrib_copyright_license",
        checkedAt: "2026-09-30",
      },
    });
    expect(JSON.stringify(credited)).not.toContain("displayAt");
  });
  it("独自制作だけのスライドにも解説と同じ独自制作の記録を出す", () => {
    const { root, unit } = fixture();
    const slides = join(unit, "l1-save-and-preview/t1-saved-html/slides.md");
    writeFileSync(
      slides,
      readFileSync(slides, "utf8").replace(/^sourceRefs: .*$/m, "sourceRefs: []"),
    );
    patch(join(unit, "references.json"), (row) => {
      const use = (row.uses as Record<string, unknown>[])[0];
      expect(use.contentId).toBe("l1-save-and-preview/t1-saved-html/slides.md");
      Object.assign(use, {
        sourceRefs: [],
        usedFor: "教材独自のスライド構成",
        authorship: "original",
        reuse: "original",
      });
    });
    expect(checkSourceReferences(root)).toEqual([]);
    const manifest = buildContentManifest(join(root, "stages"));
    const lessons = manifest.stages[0].sections?.flatMap((s) => s.lessons) ?? [];
    const markdown = lessons.find((l) => l.type === "slides")?.markdown ?? "";
    expect(markdown).toContain("> 教材独自に作成: 教材独自のスライド構成");
    expect(markdown).not.toContain("## 参照元");
    // 出典欄は最後のスライドに付け、枚数は変えない。
    expect(markdown.split("\n\n---\n\n").at(-1)).toContain("教材独自に作成");
  });
  it.each([
    "https://react.dev/",
    "https://developer.mozilla.org/en-US/docs/Web",
    "https://developer.mozilla.org/ja/docs/Web/",
    "https://developer.mozilla.org/en-US/docs/Web/HTML",
    "https://developer.mozilla.org/en-US/docs/Web/HTML#key_resources",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content",
    "https://developer.mozilla.org/en-US/curriculum/core/",
    "https://www.typescriptlang.org/docs/handbook/intro.html",
    "https://nextjs.org/docs/app",
    "https://react.dev/learn",
    "https://react.dev/reference/react",
    "https://vite.dev/guide/",
    "https://nodejs.org/api/",
    "https://www.postgresql.org/docs/current/tutorial.html",
    "https://docs.pytest.org/en/stable/",
    "https://html.spec.whatwg.org/multipage/",
    "https://learn.microsoft.com/ja-jp/dotnet/csharp/",
    "https://www.w3.org/WAI/ARIA/apg/",
    "https://docs.github.com/en/actions",
  ])("技術・資料群の入口 %s を個別の根拠と認めない", (url) => {
    expect(isTechnologyLandingPage({ url })).toBe(true);
  });
  it.each([
    "https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content",
    "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
    "https://developer.mozilla.org/en-US/docs/Web/API/Document",
    "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "https://react.dev/learn/thinking-in-react",
    "https://vite.dev/guide/#scaffolding-your-first-vite-project",
    "https://vitest.dev/api/vi",
    "https://nodejs.org/api/fs.html",
    "https://www.postgresql.org/docs/16/ddl-constraints.html",
    "https://dom.spec.whatwg.org/#concept-tree",
    "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    "https://example.org/docs/specific-page",
  ])("個別ページ %s は根拠として通す", (url) => {
    expect(isTechnologyLandingPage({ url })).toBe(false);
  });
  it("節名を書いても技術のトップページは公開ゲートで止める", () => {
    const { root } = fixture();
    patch(join(root, "sources/registry.json"), (row) => {
      const source = (row.sources as Record<string, unknown>[])[0];
      source.url = "https://developer.mozilla.org/en-US/docs/Web";
      source.section = "HTML とは / 見出し";
    });
    expect(checkSourceReferences(root)).toContainEqual(
      expect.objectContaining({
        severity: "error",
        message: expect.stringContaining("トップページ"),
      }),
    );
  });
  it("空配列で独自制作を明示でき、不正な front-matter を黙って捨てない", () => {
    expect(readSourceRefs("---\nsourceRefs: []\n---\n本文")).toEqual([]);
    expect(() => readSourceRefs("---\nsourceRefs: unknown\n---\n本文")).toThrow("インライン配列");
  });
});

it("共通の素材の変更はそれを参照する video.json の単元だけの指紋を変える", () => {
  const { root } = fixture();
  const unit = join(root, "stages/dev-env-basics/modules/m0-first-page");
  const other = join(root, "stages/dev-env-basics/modules/other");
  cpSync(unit, other, { recursive: true });
  const topic = join(unit, "l1-save-and-preview/t1-saved-html");
  mkdirSync(join(root, "shots/web"), { recursive: true });
  mkdirSync(join(root, "clips/web"), { recursive: true });
  mkdirSync(join(root, "stages/recording"), { recursive: true });
  const shot = join(root, "shots/web/read");
  writeFileSync(`${shot}.json`, JSON.stringify({ width: 1, height: 1, regions: {} }));
  writeFileSync(`${shot}.png`, "pixels");
  const clip = join(root, "clips/web/read.json");
  writeFileSync(
    clip,
    JSON.stringify({
      video: "stages/recording/screen.mp4",
      width: 1,
      height: 1,
      fps: 30,
      duration: 2,
      marks: { open: [0, 1] },
      regions: {},
    }),
  );
  const recording = join(root, "stages/recording/screen.mp4");
  writeFileSync(recording, "video");
  writeFileSync(
    join(topic, "video.json"),
    JSON.stringify({
      scenes: [{ kind: "view", image: "shot:web/read", beats: [{ clip: "web/read#open" }] }],
    }),
  );
  const untouched = unitContentHash(other);
  let previous = unitContentHash(unit);
  for (const file of [`${shot}.png`, `${shot}.json`, clip, recording]) {
    const bytes = readFileSync(file);
    writeFileSync(
      file,
      Buffer.concat([bytes, Buffer.from(file.endsWith(".json") ? " " : "changed")]),
    );
    const next = unitContentHash(unit);
    expect(next, file).not.toBe(previous);
    expect(unitContentHash(other)).toBe(untouched);
    previous = next;
  }
  writeFileSync(join(root, "shots/web/unused.json"), "broken unused definition");
  writeFileSync(join(root, "clips/web/unused.json"), "broken unused definition");
  expect(unitContentHash(unit)).toBe(previous);
  expect(unitContentHash(other)).toBe(untouched);
});
