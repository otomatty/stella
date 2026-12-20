/**
 * 課題の雛形にある特殊な空白の検査。`content:check` に含まれます。
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkStarterWhitespace } from "../src/starter-whitespace-check.js";

const stagesRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "stages");
const diagnostics = checkStarterWhitespace(stagesRoot);
for (const d of diagnostics) {
  console.error(`stages/${d.file}:${d.line}:${d.column} — ${d.message}`);
}
console.log(`雛形の特殊な空白: エラー ${diagnostics.length} 件`);
if (diagnostics.length > 0) process.exitCode = 1;
