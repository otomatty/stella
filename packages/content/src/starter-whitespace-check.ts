/**
 * 受講者がそのまま lint にかける課題の雛形に、特殊な空白がないか確かめます。
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

export interface StarterWhitespaceDiagnostic {
  /** stages/ からの相対パス。 */
  file: string;
  line: number;
  column: number;
  message: string;
}

const STARTER_SOURCE = /(?:^|\/)tasks\/[^/]+\/starter\/.*\.(?:ts|js|tsx|jsx|mjs|cjs)$/;
const SKIP_DIRECTORIES = new Set(["node_modules", ".git", "tests", "private", "solution"]);
const WHITESPACE_OR_NEWLINE =
  /\r\n?|\n|[\v\f\u0085\u00A0\u1680\u180E\u2000-\u200B\u2028\u2029\u202F\u205F\u3000\uFEFF]/g;

/** 問題の言語ごとに、文字列やコメントの扱いだけを呼び出し元で決める。 */
export function* irregularSpaces(text: string) {
  let line = 1;
  let lineStart = 0;
  for (const match of text.matchAll(WHITESPACE_OR_NEWLINE)) {
    const char = match[0];
    const isRegularNewline = char === "\n" || char === "\r" || char === "\r\n";
    if (!isRegularNewline) {
      const label = char === "\u3000" ? "全角スペース" : "特殊な空白";
      const code = char.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0");
      yield {
        index: match.index,
        line,
        column: match.index - lineStart + 1,
        label: `${label} (U+${code})`,
      };
    }
    if (isRegularNewline || char === "\u2028" || char === "\u2029") {
      line++;
      lineStart = match.index + char.length;
    }
  }
}

export function checkStarterWhitespace(stagesRoot: string): StarterWhitespaceDiagnostic[] {
  const diagnostics: StarterWhitespaceDiagnostic[] = [];

  function walk(dir: string): void {
    const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRECTORIES.has(entry.name)) walk(full);
        continue;
      }
      if (!entry.isFile()) continue;
      const file = relative(stagesRoot, full).split(sep).join("/");
      if (!STARTER_SOURCE.test(file)) continue;

      for (const { line, column, label } of irregularSpaces(readFileSync(full, "utf8"))) {
        diagnostics.push({
          file,
          line,
          column,
          message: `${label} があります。雛形は受講者がそのまま lint にかけるので、半角スペースにしてください。`,
        });
      }
    }
  }

  walk(stagesRoot);
  return diagnostics;
}
