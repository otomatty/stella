import { lstatSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { sortNatural } from "../../src/natural-order.mjs";

const SKIP_DIRECTORIES = new Set(["tasks", "private", "node_modules", ".git"]);

/** `stages/` からの相対パス。`tasks/` と `private/` の下はまとめのレッスンではないので数えない。 */
export function listDocMd(stagesRoot: string): string[] {
  const found: string[] = [];
  function walk(dir: string): void {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      const stat = lstatSync(path);
      if (stat.isSymbolicLink()) continue;
      if (stat.isDirectory()) {
        if (SKIP_DIRECTORIES.has(entry)) continue;
        walk(path);
      } else if (stat.isFile() && entry === "doc.md") {
        found.push(relative(stagesRoot, path).split("\\").join("/"));
      }
    }
  }
  walk(stagesRoot);
  return sortNatural(found);
}

export function docMdWarning(path: string): string {
  return `新しい doc.md (まとめ) は足しません (#278)。OS 別の手順は課題文 (tasks/<課題>/README.md) か、課題文の無い単元では手順 (steps.md) に書きます。解答の解説は課題の private/explanation.md に書きます: ${path}`;
}

/** 台帳に無い doc.md の警告。消えたファイルは歓迎するので返さない。 */
export function docMdWarnings(found: readonly string[], baseline: readonly string[]): string[] {
  const known = new Set(baseline);
  return found.filter((path) => !known.has(path)).map(docMdWarning);
}
