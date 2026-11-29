import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { checkSourceReferences, unitContentHash } from "./check-source-references.js";
import { buildContentManifest } from "./manifest.js";

/**
 * ログインなしで読める単元 (`unit.json` の `public`。Issue #41)。
 *
 * 固定 fixture の公開単元と課題のある単元の境界を確かめる。
 */

const content = join(dirname(fileURLToPath(import.meta.url)), "..");
const sample = join(content, "src/__fixtures__/format2-sample");
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function readJson(file: string): Record<string, unknown> {
  return JSON.parse(readFileSync(file, "utf8")) as Record<string, unknown>;
}

/** 公開単元と非公開単元を含む固定 fixture の根。 */
function publicUnitFixture(): { root: string; unit: string; stage: string } {
  const root = mkdtempSync(join(tmpdir(), "stella-public-unit-"));
  roots.push(root);
  mkdirSync(join(root, "stages"));
  const stage = join(root, "stages/dev-env-basics");
  cpSync(sample, stage, { recursive: true });
  for (const name of ["skills.json", "patterns.json", "environments", "sources"])
    cpSync(join(content, name), join(root, name), { recursive: true });
  const unit = join(stage, "modules/u00-start");
  return { root, unit, stage };
}

function editJson(file: string, edit: (value: Record<string, unknown>) => void): void {
  const value = readJson(file);
  edit(value);
  writeFileSync(file, JSON.stringify(value, null, 2));
}

describe("ログインなしで読める単元", () => {
  it("スライドとまとめに印を付け、知識問題と課題には付けない", () => {
    const { root } = publicUnitFixture();
    const manifest = buildContentManifest(join(root, "stages"));
    expect(manifest.units.find((u) => u.unitId === "u00-start")?.config.public).toBe(true);
    expect(manifest.tasks.map((t) => t.definition.id)).toEqual([
      "dev-env-basics/m0-first-page/q01-first-page",
    ]);
    const lessons = manifest.stages[0].sections?.find((s) => s.id === "u00-start")?.lessons ?? [];
    expect(lessons.map((l) => [l.id, l.type, l.public === true])).toEqual([
      ["sample-public-slides", "slides", true],
      ["doc-sample-public", "text", true],
      ["quiz-sample-public", "quiz", false],
    ]);
    // 単元の参照元は公開のまとめに載る (出典を落とさない)。
    expect(lessons.find((l) => l.id === "doc-sample-public")?.markdown).toContain("単元の参照元");
  });

  it("印の無い単元のレッスンには public を持たせない", () => {
    const manifest = buildContentManifest(join(content, "stages"));
    const publicUnits = new Set(
      manifest.units.filter((u) => u.config.public).map((u) => `${u.stageId}/${u.unitId}`),
    );
    const lessons = manifest.stages.flatMap((stage) =>
      (stage.sections ?? [])
        .filter((section) => !publicUnits.has(`${stage.id}/${section.id}`))
        .flatMap((section) => section.lessons),
    );
    expect(lessons.length).toBeGreaterThan(0);
    expect(lessons.some((l) => "public" in l)).toBe(false);
  });

  it("手順をスライドと知識問題の間に公開し、単元の参照元を載せる", () => {
    const { root, unit } = publicUnitFixture();
    const before = unitContentHash(unit);
    const lesson = join(unit, "l1-public");
    const stepsFile = join(lesson, "steps.md");
    const source = readFileSync(join(lesson, "doc.md"), "utf8").replace(
      "# 公開のまとめ",
      "# VS Code を設定する",
    );
    rmSync(join(lesson, "doc.md"));
    writeFileSync(stepsFile, source);
    const hash = unitContentHash(unit);
    expect(hash).not.toBe(before);
    writeFileSync(stepsFile, `${source}\n設定を保存する。\n`);
    expect(unitContentHash(unit)).not.toBe(hash);
    writeFileSync(stepsFile, source);
    editJson(join(unit, "references.json"), (refs) => {
      refs.contentHash = hash;
      const use = (refs.uses as Record<string, unknown>[]).find(
        (row) => row.contentId === "l1-public/doc.md",
      );
      if (!use) throw new Error("見本のまとめに対応する参照元がありません");
      use.contentId = "l1-public/steps.md";
    });
    const diagnostics = () =>
      checkSourceReferences(root).filter((d) => d.unitId === "dev-env-basics/u00-start");
    expect(diagnostics()).toEqual([]);
    writeFileSync(
      stepsFile,
      source.replace("sourceRefs: [SRC-mdn-html-20261005]", "sourceRefs: []"),
    );
    expect(unitContentHash(unit)).toBe(hash);
    expect(diagnostics().map((d) => d.message)).toContain(
      "l1-public/steps.md: sourceRefs と references.json の対応が一致しません",
    );
    writeFileSync(stepsFile, source);

    const manifest = buildContentManifest(join(root, "stages"));
    const lessons = manifest.stages[0].sections?.find((s) => s.id === "u00-start")?.lessons ?? [];
    expect(lessons.map((l) => l.id)).toEqual([
      "sample-public-slides",
      "steps-sample-public",
      "quiz-sample-public",
    ]);
    expect(lessons[1]).toMatchObject({ type: "text", title: "VS Code を設定する", public: true });
    expect(lessons[1].markdown).toContain("単元の参照元");
    expect(lessons[1].markdown).not.toContain("sourceRefs:");
  });

  it("同じレッスンにまとめと手順があるとエラーにする", () => {
    const { root, unit } = publicUnitFixture();
    writeFileSync(join(unit, "l1-public/steps.md"), "# 手順\n");
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      "dev-env-basics/u00-start/l1-public には doc.md と steps.md の両方を置けません",
    );
  });

  it("課題 (tasks/) のある単元には付けられない", () => {
    const { root, unit } = publicUnitFixture();
    cpSync(join(sample, "modules/m0-first-page/tasks"), join(unit, "tasks"), { recursive: true });
    expect(() => buildContentManifest(join(root, "stages"))).toThrow("課題 (tasks/) を置けません");
  });

  it("専用星 (audience: granted) のステージには付けられない", () => {
    const { root, stage } = publicUnitFixture();
    // granted は前提が要る。親になるステージを足し、このステージをその子にする。
    const parent = join(root, "stages/parent-stage");
    mkdirSync(join(parent, "modules"), { recursive: true });
    writeFileSync(join(parent, "stage.json"), JSON.stringify({ title: "親のステージ" }));
    editJson(join(stage, "stage.json"), (c) => {
      c.audience = "granted";
      c.prerequisites = ["parent-stage"];
    });
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      "audience が granted のステージには",
    );
  });

  it("前提のあるステージには付けられない (霧やロックの向こうの本文を漏らさない)", () => {
    const { root, stage } = publicUnitFixture();
    editJson(join(stage, "stage.json"), (c) => {
      c.prerequisites = ["python-basics"];
    });
    expect(() => buildContentManifest(join(root, "stages"))).toThrow(
      "前提のないステージ (スキルツリーの入口) にだけ置けます",
    );
  });

  it("public は true / false だけを受け付ける", () => {
    const { root, unit } = publicUnitFixture();
    editJson(join(unit, "unit.json"), (u) => {
      u.public = "yes";
    });
    expect(() => buildContentManifest(join(root, "stages"))).toThrow("public: true / false");
  });

  it("public: false は印の無い単元と同じ (課題を置ける)", () => {
    const { root, stage } = publicUnitFixture();
    const unit = join(stage, "modules/m0-first-page");
    editJson(join(unit, "unit.json"), (u) => {
      u.public = false;
    });
    const manifest = buildContentManifest(join(root, "stages"));
    expect(manifest.tasks).toHaveLength(1);
    const lessons =
      manifest.stages[0].sections?.find((s) => s.id === "m0-first-page")?.lessons ?? [];
    expect(lessons.some((l) => l.public)).toBe(false);
  });
});
