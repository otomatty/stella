import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  EXAM_BLUEPRINT_PATH,
  type ExamBlueprint,
  parseExamBlueprint,
  readExamBlueprint,
} from "./exam-blueprint.js";

const contentRoot = fileURLToPath(new URL("../", import.meta.url));
const blueprintJson = readFileSync(join(contentRoot, EXAM_BLUEPRINT_PATH), "utf8");
const registryJson = readFileSync(join(contentRoot, "sources/registry.json"), "utf8");

function fixture(): ExamBlueprint {
  return parseExamBlueprint(JSON.parse(blueprintJson));
}

function withContent(
  patch: ((blueprint: ExamBlueprint) => void) | undefined,
  check: (root: string) => void,
): void {
  const root = mkdtempSync(join(tmpdir(), "stella-exam-blueprint-"));
  try {
    const blueprint = fixture();
    const write = (file: string, body: string) => {
      const path = join(root, file);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, body);
    };
    write("sources/registry.json", registryJson);
    for (const stage of Object.values(blueprint.stages))
      mkdirSync(join(root, "stages", stage), { recursive: true });
    write(
      `stages/${blueprint.stages.foundations}/modules/m1/l1/t1/slides.md`,
      '---\nid: "2-4-5"\n---\n',
    );
    write(
      `stages/${blueprint.stages.practice}/modules/m1/l1/t1/slides.md`,
      "---\nid: 9-9-9\n---\n",
    );
    write(
      "stages/another-stage/modules/m1/tasks/sample/task.json",
      JSON.stringify({ id: "another-stage/m1/sample", problems: [{ id: "q01" }] }),
    );
    write(
      "stages/another-stage/modules/m1/tasks/task.json",
      '{"id":"outside-task-dir","problems":[{"id":"q01"}]}',
    );
    // 一時ディレクトリには、このテストで書いたトピックとコード問題だけがある。
    for (const domain of blueprint.domains) {
      for (const item of domain.items) {
        item.topics = [];
        item.problems = [];
      }
    }
    blueprint.domains[0].items[0].topics = ["2-4-5"];
    blueprint.domains[0].items[0].problems = ["another-stage/m1/sample#q01"];
    patch?.(blueprint);
    write(EXAM_BLUEPRINT_PATH, JSON.stringify(blueprint));
    check(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

describe("試験の出題範囲の正本", () => {
  it("リポジトリの正本には 8 分野・24 項目と模試 70 問の目標がある", () => {
    const blueprint = readExamBlueprint(contentRoot);
    expect(blueprint.domains).toHaveLength(8);
    expect(blueprint.domains.flatMap((domain) => domain.items)).toHaveLength(24);
    expect(blueprint.targets.mockTotal).toBe(70);
    expect(
      blueprint.domains.every((domain) => domain.items.every((item) => item.problems.length > 0)),
    ).toBe(true);
  });

  const invalid: [string, (value: ExamBlueprint) => void, string][] = [
    ["スキーマの版", (value) => Object.assign(value, { schemaVersion: 2 }), "schemaVersion"],
    [
      "分野の範囲",
      (value) => {
        value.domains[0].id = "D9";
      },
      "D1〜D8",
    ],
    [
      "分野の欠落",
      (value) => {
        value.domains.pop();
      },
      "すべて指定",
    ],
    [
      "分野の重複",
      (value) => {
        value.domains[1].id = "D1";
      },
      "分野 ID D1 が重複",
    ],
    [
      "項目の所属",
      (value) => {
        value.domains[0].items[0].id = "D2.1";
      },
      "D1.1 が必要",
    ],
    [
      "項目の開始番号",
      (value) => {
        value.domains[0].items[0].id = "D1.2";
      },
      "1 から連番",
    ],
    [
      "項目の欠番",
      (value) => {
        value.domains[0].items[1].id = "D1.3";
      },
      "D1.2 が必要",
    ],
    [
      "項目の重複",
      (value) => {
        value.domains[0].items[1].id = "D1.1";
      },
      "D1.2 が必要",
    ],
    [
      "配点の合計",
      (value) => {
        value.domains[0].weight++;
      },
      "weight の合計は 100",
    ],
    [
      "模試目標の合計",
      (value) => {
        value.domains[0].items[0].mockTarget++;
      },
      "mockTarget の合計",
    ],
    [
      "模試目標の下限",
      (value) => {
        value.domains[0].items[0].mockTarget = 1;
      },
      "mockMinPerItem",
    ],
    [
      "集計目標の型",
      (value) => Object.assign(value.targets, { drillPerItem: "1" }),
      "drillPerItem",
    ],
    [
      "項目の配列の型",
      (value) => Object.assign(value.domains[0].items[0], { problems: null }),
      "problems",
    ],
  ];
  it.each(invalid)("%s が不正なら拒否する", (_, patch, message) => {
    const value = fixture();
    patch(value);
    expect(() => parseExamBlueprint(value)).toThrow(message);
  });

  it("基礎ステージのトピック ID と別ステージの問題 を参照できる", () => {
    withContent(undefined, (root) => {
      expect(readExamBlueprint(root).domains[0].items[0]).toMatchObject({
        topics: ["2-4-5"],
        problems: ["another-stage/m1/sample#q01"],
      });
    });
  });
  it("台帳に無い参照元を拒否する", () => {
    withContent(
      (value) => {
        value.sourceRefs.push("SRC-missing");
      },
      (root) => {
        expect(() => readExamBlueprint(root)).toThrow("sources/registry.json に SRC-missing");
      },
    );
  });
  it("存在しないステージを拒否する", () => {
    withContent(
      (value) => {
        value.stages.mock = "missing-stage";
      },
      (root) => {
        expect(() => readExamBlueprint(root)).toThrow("stages/missing-stage がありません");
      },
    );
  });
  it("別ステージにしか無いトピックを拒否する", () => {
    withContent(
      (value) => {
        value.domains[0].items[0].topics.push("9-9-9");
      },
      (root) => {
        expect(() => readExamBlueprint(root)).toThrow("D1.1.topics の 9-9-9");
      },
    );
  });
  it("課題に存在しない問題 ID を拒否する", () => {
    withContent(
      (value) => {
        value.domains[0].items[0].problems.push("another-stage/m1/sample#missing");
      },
      (root) => {
        expect(() => readExamBlueprint(root)).toThrow(
          "D1.1.problems の問題 another-stage/m1/sample#missing",
        );
      },
    );
  });

  it("課題フォルダー外にしか無い問題を拒否する", () => {
    withContent(
      (value) => {
        value.domains[0].items[0].problems.push("outside-task-dir#q01");
      },
      (root) => {
        expect(() => readExamBlueprint(root)).toThrow("D1.1.problems の問題 outside-task-dir#q01");
      },
    );
  });
});
