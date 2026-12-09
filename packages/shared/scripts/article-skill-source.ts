import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const sourceFiles = [
  "packages/shared/src/articles/article-package.ts",
  "packages/shared/src/articles/article-preview.ts",
  "packages/shared/src/reading/markdown-check.ts",
  "packages/shared/src/reading/question.ts",
  "packages/shared/src/reading/validator.ts",
  "packages/shared/scripts/article-package-cli.ts",
] as const;

const root = new URL("../../../", import.meta.url);

export function articleSkillSourceHash(): string {
  const hash = createHash("sha256");
  for (const path of sourceFiles) {
    const source = readFileSync(new URL(path, root), "utf8").replace(/\r\n?/g, "\n");
    hash.update(source);
  }
  return hash.digest("hex");
}
