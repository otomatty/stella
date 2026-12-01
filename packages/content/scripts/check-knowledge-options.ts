/**
 * 知識問題の選択肢の検査。`content:check` に含まれる。
 *
 *   bun run --filter=@stella/content check:knowledge
 *
 * 規則は src/knowledge-options-check.ts。
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { checkKnowledgeOptionStages } from "../src/knowledge-options-check.js";

const stagesRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "stages");
const diagnostics = checkKnowledgeOptionStages(stagesRoot);
for (const diagnostic of diagnostics) {
  const line = `stages/${diagnostic.file} ${diagnostic.question} — ${diagnostic.message}`;
  if (diagnostic.severity === "error") console.error(line);
  else console.warn(line);
}
const errors = diagnostics.filter((diagnostic) => diagnostic.severity === "error").length;
const warnings = diagnostics.length - errors;
console.log(`知識問題の選択肢: エラー ${errors} 件、警告 ${warnings} 件`);
if (errors > 0) process.exitCode = 1;
