import { describe, expect, it } from "vitest";
import { taskCheckChangedStages } from "./task-check-changed.js";

describe("taskCheckChangedStages", () => {
  it.each([
    "packages/content/environments/ts-test-02.json",
    "packages/content/src/manifest.ts",
    "packages/content/src/problem-statements.ts",
    "packages/content/src/task-content.ts",
    "packages/content/src/task-schema.ts",
    "bun.lock",
    "apps/vscode/src/runner/steps.ts",
    "apps/vscode/resources/tools/bun/package.json",
    "packages/content/templates/runners/ts-test/starter/package.json",
    "packages/shared/src/tasks/manifest.ts",
    "packages/content/scripts/lib/task-run-check.ts",
    "packages/content/scripts/lib/task-check-pool.ts",
    "packages/content/scripts/lib/task-check-cache.ts",
    "packages/content/scripts/lib/task-check-changed.ts",
    "packages/content/scripts/check-tasks.ts",
  ])("%s だけの変更でも全ステージを選ぶ", (path) => {
    expect(taskCheckChangedStages([path])).toBeUndefined();
  });

  it("ステージの下だけの変更は、重複を除いた slug の集合にする", () => {
    expect(
      taskCheckChangedStages([
        "packages/content/stages/typescript-basics/stage.json",
        "packages/content/stages/typescript-basics/modules/u01/tasks/q01/task.json",
        "packages/content/stages/html-css-basics/modules/u00/slides.md",
      ]),
    ).toEqual(new Set(["typescript-basics", "html-css-basics"]));
  });

  it("ステージの変更と共通の入力の変更が混ざっていれば全ステージを選ぶ", () => {
    expect(
      taskCheckChangedStages([
        "packages/content/stages/typescript-basics/stage.json",
        "packages/content/environments/ts-test-02.json",
      ]),
    ).toBeUndefined();
  });

  it("関係のないファイルだけなら空の集合にする", () => {
    expect(
      taskCheckChangedStages(["docs/x.md", "packages/content/clips/intro/screen.mp4"]),
    ).toEqual(new Set());
  });

  it("変更パスがなければ空の集合にする", () => {
    expect(taskCheckChangedStages([])).toEqual(new Set());
  });
});
