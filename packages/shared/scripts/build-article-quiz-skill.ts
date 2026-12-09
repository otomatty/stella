import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { articleQuizSkillSourceHash } from "./article-quiz-skill-source";

const root = new URL("../../../", import.meta.url);
const outputDir = new URL(".claude/skills/stella-article-quiz/scripts/", root);
const sourceHash = articleQuizSkillSourceHash();
const bundled = execFileSync(
  "bun",
  ["build", "packages/shared/scripts/article-quiz-cli.ts", "--target=node", "--format=esm"],
  { cwd: fileURLToPath(root), encoding: "utf8" },
);

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  new URL("article-quiz.mjs", outputDir),
  `// 生成したファイルです。手で直さず、bun run article-quiz:bundle で作り直してください。
// source-hash: ${sourceHash}
// biome-ignore-all format: Bun の生成物です。
// biome-ignore-all lint: 生成元の TypeScript を検査します。
${bundled}`,
);
