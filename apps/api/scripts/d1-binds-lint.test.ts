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

it("reports D1 bind risks only on the intended calls and paths", async () => {
  const cwd = mkdtempSync(join(tmpdir(), "stella-biome-d1-"));
  const cases = "apps/api/src/cases.ts";
  const sqlIn = "apps/api/src/lib/sql-in.ts";
  try {
    cpSync(pluginDir, join(cwd, "apps/api/biome-plugins"), { recursive: true });
    cpSync(join(root, "apps/web/biome-plugins"), join(cwd, "apps/web/biome-plugins"), {
      recursive: true,
    });
    copyFileSync(join(root, "biome.json"), join(cwd, "biome.json"));
    copyFileSync(join(root, ".gitignore"), join(cwd, ".gitignore"));
    for (const path of [
      cases,
      sqlIn,
      "apps/api/src/cases.test.ts",
      "apps/api/src/testing/cases.ts",
      "apps/api/src/cases.js",
      "apps/api/scripts/cases.ts",
    ]) {
      const target = join(cwd, path);
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(join(pluginDir, "fixtures/d1-binds.ts.txt"), target);
    }

    const args = [
      biome,
      "lint",
      "--only=plugin",
      "--max-diagnostics=none",
      "--reporter=json",
      "apps/api",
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
      const rule = message.includes("inIds / notInIds")
        ? "A"
        : message.includes("rowsPerInsert")
          ? "B"
          : message;
      return `${location.path.replaceAll("\\", "/")}:${location.start.line} ${rule}`;
    });
    expect(actual.sort()).toEqual(
      [
        `${cases}:1 A`,
        `${cases}:2 A`,
        `${cases}:3 A`,
        ...[9, 10, 11, 12].map((line) => `${cases}:${line} B`),
      ].sort(),
    );
  } finally {
    rmSync(cwd, { force: true, recursive: true });
  }
}, 35_000);
