import { spawnSync } from "node:child_process";
import { cp, mkdtemp, open, readFile, rm, writeFile } from "node:fs/promises";
import { isBuiltin } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { articleSkillSourceHash } from "./article-skill-source";

const skill = fileURLToPath(new URL("../../../.claude/skills/stella-article/", import.meta.url));
const script = join(skill, "scripts", "article.mjs");
const samplePath = join("references", "sample", "return-shelf.stellaarticle.json");

async function runArticle(cwd: string, entry: string, ...args: string[]) {
  const stdoutPath = join(cwd, "stdout.txt");
  const stderrPath = join(cwd, "stderr.txt");
  const stdoutFile = await open(stdoutPath, "w");
  try {
    const stderrFile = await open(stderrPath, "w");
    try {
      const result = spawnSync(process.execPath, [entry, ...args], {
        cwd,
        stdio: ["ignore", stdoutFile.fd, stderrFile.fd],
      });
      if (result.error) throw result.error;
      const [stdout, stderr] = await Promise.all([
        readFile(stdoutPath, "utf8"),
        readFile(stderrPath, "utf8"),
      ]);
      return { status: result.status, stdout, stderr };
    } finally {
      await stderrFile.close();
    }
  } finally {
    await stdoutFile.close();
  }
}

it("同梱の article.mjs は生成元と一致する", async () => {
  const bundle = await readFile(script, "utf8");
  expect(bundle.split(/\r?\n/)[1], "bun run article:bundle で作り直してください").toBe(
    `// source-hash: ${articleSkillSourceHash()}`,
  );
});

it("同梱の article.mjs は node: の組み込みだけを import する", async () => {
  const bundle = await readFile(script, "utf8");
  const imports = bundle.matchAll(
    /(?:^\s*(?:import\s+(?:[^;]*?\sfrom\s+)?|export\s+[^;]*?\sfrom\s+)|\bimport\s*\(\s*)["']([^"']+)["']/gm,
  );
  const specifiers = Array.from(imports, (match) => match[1]);
  expect(specifiers.length).toBeGreaterThan(0);
  for (const specifier of specifiers) {
    expect(specifier.startsWith("node:") && isBuiltin(specifier), specifier).toBe(true);
  }
  expect(bundle).not.toMatch(/\bBun\s*\./);
});

it("リポジトリの外に写したスキルで new、check、preview が動く", async () => {
  const temp = await mkdtemp(join(tmpdir(), "stella-article-skill-"));
  try {
    const copiedSkill = join(temp, "stella-article");
    await cp(skill, copiedSkill, { recursive: true });
    const copiedScript = join(copiedSkill, "scripts", "article.mjs");
    const run = (...args: string[]) => runArticle(temp, copiedScript, ...args);
    const filename = "library.stellaarticle.json";
    const path = join(temp, filename);
    const title = "図書室の使い方";
    expect((await run("new", filename, "--title", title)).status).toBe(0);
    const draftText = await readFile(path, "utf8");
    const draft = JSON.parse(draftText);
    expect(draft).toMatchObject({
      format: "stella-article",
      version: 1,
      id: expect.stringMatching(/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/),
      title,
      questions: [],
    });
    expect((await run("new", filename, "--title", "別の記事")).status).toBe(1);
    expect(await readFile(path, "utf8")).toBe(draftText);
    expect(await run("check", filename)).toMatchObject({
      status: 1,
      stderr: expect.stringMatching(/\.keyPoints:.*\n[\s\S]*\.questions:/),
    });
    const previewFile = join(temp, "library.stellaarticle.preview.md");
    expect((await run("preview", filename)).status).toBe(1);
    await expect(readFile(previewFile)).rejects.toMatchObject({ code: "ENOENT" });

    const { summary, keyPoints, tags, questions } = JSON.parse(
      await readFile(join(copiedSkill, samplePath), "utf8"),
    );
    const body = "短い本文です。";
    await writeFile(path, JSON.stringify({ ...draft, summary, keyPoints, body, tags, questions }));
    const { status, stdout, stderr } = await run("check", filename);
    expect(status).toBe(0);
    expect(stdout).toContain(`${title} — ${questions.length} 問・本文 ${body.length} 文字`);
    expect(stderr).toContain("警告");
    expect((await run("preview", filename)).status).toBe(0);
    const preview = await readFile(previewFile, "utf8");
    expect(preview).toContain(`# ${title}`);
    expect(preview).toContain(body);
    expect(preview).toContain("✅");
    expect((await run("preview", filename, "--out", "review.md")).status).toBe(0);
    expect(await readFile(join(temp, "review.md"), "utf8")).toBe(preview);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

it("架空の記事の見本は警告なしで check に通る", async () => {
  const temp = await mkdtemp(join(tmpdir(), "stella-article-sample-"));
  try {
    const { status, stdout, stderr } = await runArticle(
      temp,
      script,
      "check",
      join(skill, samplePath),
    );
    expect(status).toBe(0);
    expect(stdout).toContain("風見図書室の返却棚");
    expect(stderr).toBe("");
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
