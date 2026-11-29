/**
 * 新しいまとめ (doc.md) を増やさない (#278)。
 *
 * 台帳に無い doc.md は警告する。終了コードは 0。
 * 台帳にあるのに無くなったファイルは何も言わない (消すのは歓迎)。
 *
 *   bun run --filter=@stella/content check:ci
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { docMdWarnings, listDocMd } from "./lib/doc-md.js";

const here = dirname(fileURLToPath(import.meta.url));
const baseline = JSON.parse(
  readFileSync(join(here, "lib/doc-md-baseline.json"), "utf8"),
) as string[];
const warnings = docMdWarnings(listDocMd(join(here, "..", "stages")), baseline);
for (const warning of warnings) console.warn(`[warning] ${warning}`);
console.log(`doc.md: 新しいファイルの警告 ${warnings.length} 件`);
