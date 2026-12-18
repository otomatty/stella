import { execFile } from "node:child_process";
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { expect, it } from "vitest";

const pluginDir = join(import.meta.dirname, "../biome-plugins");
const root = join(import.meta.dirname, "../../..");
const biome = createRequire(import.meta.url).resolve("@biomejs/biome/bin/biome");

type Diagnostic = {
  category: string;
  severity: string;
  message: string;
  location: { path: string; start: { line: number } };
};

it("reports raw z-index classes only on the intended strings and paths", async () => {
  const cwd = mkdtempSync(join(tmpdir(), "stella-biome-z-"));
  const casesTs = "apps/web/src/cases.ts";
  const casesTsx = "apps/web/src/cases.tsx";
  try {
    cpSync(pluginDir, join(cwd, "apps/web/biome-plugins"), { recursive: true });
    cpSync(join(root, "apps/api/biome-plugins"), join(cwd, "apps/api/biome-plugins"), {
      recursive: true,
    });
    copyFileSync(join(root, "biome.json"), join(cwd, "biome.json"));
    copyFileSync(join(root, ".gitignore"), join(cwd, ".gitignore"));
    const casesJsx = "apps/web/src/cases-jsx.tsx";
    for (const path of [
      casesTs,
      casesTsx,
      "apps/web/src/cases.test.ts",
      "apps/web/src/cases.test.tsx",
      "apps/web/scripts/cases.ts",
      "apps/web/src/cases.js",
    ]) {
      const target = join(cwd, path);
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(join(pluginDir, "fixtures/z-index.tsx.txt"), target);
    }
    for (const path of [casesJsx, "apps/web/src/cases-jsx.test.tsx"]) {
      const target = join(cwd, path);
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(join(pluginDir, "fixtures/z-index-jsx.tsx.txt"), target);
    }

    const args = [
      biome,
      "lint",
      "--only=plugin",
      "--max-diagnostics=none",
      "--reporter=json",
      "apps/web",
    ];
    const result = await new Promise<{
      code: string | number | undefined;
      stdout: string;
      stderr: string;
    }>((resolve) => {
      execFile(process.execPath, args, { cwd, timeout: 30_000 }, (error, stdout, stderr) => {
        resolve({ code: error?.code, stdout, stderr });
      });
    });
    expect(result.code, result.stderr).toBe(1);
    expect(result.stdout, result.stderr).not.toBe("");

    const report: { diagnostics: Diagnostic[] } = JSON.parse(result.stdout);
    const actual = report.diagnostics.map(({ category, severity, message, location }) => {
      expect([category, severity]).toEqual(["plugin", "error"]);
      expect(message).toContain("z-chrome");
      expect(message).toContain("z-0〜z-29");
      return `${location.path.replaceAll("\\", "/")}:${location.start.line}`;
    });
    const detected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
    const detectedJsx = [4, 5, 6];
    expect(actual.sort()).toEqual(
      [
        ...detected.map((line) => `${casesTs}:${line}`),
        ...detected.map((line) => `${casesTsx}:${line}`),
        ...detectedJsx.map((line) => `${casesJsx}:${line}`),
      ].sort(),
    );
  } finally {
    rmSync(cwd, { force: true, recursive: true });
  }
}, 35_000);
