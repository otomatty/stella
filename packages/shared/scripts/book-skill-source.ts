import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export const bookSkillSourceFiles = [
  "packages/shared/src/books/book-package.ts",
  "packages/shared/src/books/book-preview.ts",
  "packages/shared/src/reading/grading.ts",
  "packages/shared/src/reading/markdown-check.ts",
  "packages/shared/src/reading/question.ts",
  "packages/shared/src/reading/validator.ts",
  "packages/shared/scripts/book-package-files.ts",
  "packages/shared/scripts/book-package-cli.ts",
] as const;

const root = new URL("../../../", import.meta.url);

export function bookSkillSourceHash(): string {
  const hash = createHash("sha256");
  for (const path of bookSkillSourceFiles) {
    const source = readFileSync(new URL(path, root), "utf8").replace(/\r\n?/g, "\n");
    hash.update(source);
  }
  return hash.digest("hex");
}
