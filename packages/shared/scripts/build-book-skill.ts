import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { bookSkillSourceHash } from "./book-skill-source";

const root = new URL("../../../", import.meta.url);
const outputDir = new URL(".claude/skills/stella-book/scripts/", root);
const sourceHash = bookSkillSourceHash();
const bundled = execFileSync(
  "bun",
  ["build", "packages/shared/scripts/book-package-cli.ts", "--target=node", "--format=esm"],
  { cwd: fileURLToPath(root), encoding: "utf8" },
);

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  new URL("book.mjs", outputDir),
  `// 生成したファイルです。手で直さず、bun run book:bundle で作り直してください。
// source-hash: ${sourceHash}
${bundled}`,
);
