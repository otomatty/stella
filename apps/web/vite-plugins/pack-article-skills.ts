/**
 * 記事のスキル (たたき台・問題の案) を zip にして `public/skills/` に作る Vite プラグイン。
 *
 * - `vite dev` と `vite build` の `buildStart` で作る。失敗したらビルドも失敗させる。
 * - zip は `packages/shared/scripts/pack-skill.ts` が作る。Vite の設定は esbuild でまとめ直されて
 *   `import.meta.url` が変わるので、直接 import せず子プロセスで実行する。
 * - 生成物は gitignore する。エディターの案内から `/skills/<名前>.zip` で配る。
 */

import { execFileSync } from "node:child_process";
import path from "node:path";
import type { Plugin } from "vite";

export const ARTICLE_SKILLS = ["stella-article-outline", "stella-article-quiz"] as const;

export function packArticleSkills(appRoot: string): Plugin {
  // apps/web/ の 2 つ上がリポジトリのルート。
  const repoRoot = path.resolve(appRoot, "../..");
  const packScript = path.join(repoRoot, "packages/shared/scripts/pack-skill.ts");
  return {
    name: "pack-article-skills",
    buildStart() {
      const outDir = path.join(appRoot, "public", "skills");
      for (const name of ARTICLE_SKILLS) {
        try {
          execFileSync(
            "bun",
            ["run", packScript, name, "--out", path.join(outDir, `${name}.zip`)],
            {
              cwd: repoRoot,
              stdio: ["ignore", "pipe", "pipe"],
              encoding: "utf8",
            },
          );
        } catch (error) {
          const detail =
            error && typeof error === "object" && "stderr" in error ? String(error.stderr) : "";
          throw new Error(`[pack-article-skills] ${name} の zip を作れませんでした: ${detail}`);
        }
      }
    },
  };
}
