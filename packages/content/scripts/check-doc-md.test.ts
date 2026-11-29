import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { sortNatural } from "../src/natural-order.mjs";
import { docMdWarning, docMdWarnings, listDocMd } from "./lib/doc-md.js";

const here = dirname(fileURLToPath(import.meta.url));
const stages = join(here, "..", "stages");
const baseline = JSON.parse(
  readFileSync(join(here, "lib/doc-md-baseline.json"), "utf8"),
) as string[];
const temps: string[] = [];
afterEach(() => {
  for (const dir of temps.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe("doc.md の台帳", () => {
  it("台帳に無いパスだけを警告にし、消えたファイルは返さない", () => {
    const message = docMdWarning("new/modules/m1/l1/doc.md");
    expect(message).toBe(
      "新しい doc.md (まとめ) は足しません (#278)。OS 別の手順は課題文 (tasks/<課題>/README.md) か、課題文の無い単元では手順 (steps.md) に書きます。解答の解説は課題の private/explanation.md に書きます: new/modules/m1/l1/doc.md",
    );
    expect(docMdWarnings(["kept/doc.md", "new/doc.md"], ["kept/doc.md"])).toEqual([
      docMdWarning("new/doc.md"),
    ]);
    expect(docMdWarnings(["kept/doc.md"], ["kept/doc.md", "gone/doc.md"])).toEqual([]);
  });

  it("tasks と private の下は数えず、自然順に並べる", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-doc-md-"));
    temps.push(root);
    for (const rel of [
      "demo/modules/m10/l1/doc.md",
      "demo/modules/m2/l1/doc.md",
      "demo/modules/m1/l1/doc.md",
      "demo/modules/m1/tasks/q01/doc.md",
      "demo/modules/m1/l1/private/doc.md",
    ]) {
      const path = join(root, rel);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, "# まとめ\n");
    }
    expect(listDocMd(root)).toEqual([
      "demo/modules/m1/l1/doc.md",
      "demo/modules/m2/l1/doc.md",
      "demo/modules/m10/l1/doc.md",
    ]);
  });

  it("今の stages に台帳外の doc.md は無い", () => {
    expect(baseline).toHaveLength(199);
    expect(baseline).toEqual(sortNatural(baseline));
    expect(baseline.some((path) => path.includes("/tasks/") || path.includes("/private/"))).toBe(
      false,
    );
    expect(baseline).toContain("devlab-ts-ch00/modules/u00-setup/l1-how-to/doc.md");
    expect(docMdWarnings(listDocMd(stages), baseline)).toEqual([]);
  });
});
