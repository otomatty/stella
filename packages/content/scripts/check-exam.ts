import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { EXAM_BLUEPRINT_PATH, readExamBlueprint } from "../src/exam-blueprint.js";
import { collectExamCoverage, formatExamReport } from "../src/exam-coverage.js";

const contentRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const report = args[0] === "--report";
let errors = 0;
let warnings = 0;
try {
  if (args.length > (report ? 2 : 0))
    throw new Error("使い方: bun run scripts/check-exam.ts [--report [出力先.md]]");

  const blueprint = readExamBlueprint(contentRoot);
  const coverage = collectExamCoverage(join(contentRoot, "stages"), blueprint);
  for (const diagnostic of coverage.diagnostics) {
    const location = [diagnostic.file, diagnostic.question].filter(Boolean).join(" ");
    const line = `${location} — ${diagnostic.message}`;
    if (diagnostic.severity === "error") {
      console.error(line);
      errors++;
    } else {
      console.warn(line);
      warnings++;
    }
  }
  if (report && errors === 0) {
    const markdown = formatExamReport(blueprint, coverage);
    if (args[1]) writeFileSync(args[1], markdown);
    else process.stdout.write(markdown);
  }
} catch (error) {
  console.error(`${EXAM_BLUEPRINT_PATH} — ${String(error)}`);
  errors++;
}
if (!report) console.log(`試験の出題範囲: エラー ${errors} 件、警告 ${warnings} 件`);
if (errors > 0) process.exitCode = 1;
