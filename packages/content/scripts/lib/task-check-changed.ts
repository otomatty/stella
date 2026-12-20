// 検査の道具・環境の台帳・manifest と配布一式の組み立て・依存の版は、
// ステージをまたいで実行と合否に効くので、変わったら全ステージを検査する。
const toolDirectories = [
  "apps/vscode/src/runner/",
  "apps/vscode/resources/tools/bun/",
  "packages/content/templates/runners/",
  "packages/content/environments/",
  "packages/shared/src/tasks/",
];
const toolFiles = [
  "packages/content/scripts/lib/task-run-check.ts",
  "packages/content/scripts/lib/task-check-pool.ts",
  "packages/content/scripts/lib/task-check-cache.ts",
  "packages/content/scripts/lib/task-check-changed.ts",
  "packages/content/src/manifest.ts",
  "packages/content/src/problem-statements.ts",
  "packages/content/src/task-",
  "packages/content/scripts/check-tasks.ts",
  "bun.lock",
];

/** リポジトリ相対の変更パスから対象を選ぶ。undefined は全ステージを表す。 */
export function taskCheckChangedStages(paths: readonly string[]): Set<string> | undefined {
  if (
    paths.some(
      (path) =>
        toolFiles.some((file) => path.startsWith(file)) ||
        toolDirectories.some((dir) => path.startsWith(dir)),
    )
  ) {
    return undefined;
  }
  const stages = new Set<string>();
  for (const path of paths) {
    const slug = /^packages\/content\/stages\/([^/]+)\//.exec(path)?.[1];
    if (slug) stages.add(slug);
  }
  return stages;
}
