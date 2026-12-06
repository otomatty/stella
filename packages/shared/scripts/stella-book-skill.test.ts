import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { cp, lstat, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { isBuiltin } from "node:module";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { expect, it } from "vitest";
import { bookSkillSourceHash } from "./book-skill-source";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const skill = join(root, ".claude", "skills", "stella-book");
const script = join(skill, "scripts", "book.mjs");
const exec = promisify(execFile);

it("同梱の book.mjs は生成元と一致する", async () => {
  const bundle = await readFile(script, "utf8");
  expect(bundle.split("\n")[1], "bun run book:bundle で作り直してください").toBe(
    `// source-hash: ${bookSkillSourceHash()}`,
  );
});

it("同梱の book.mjs は node: の組み込みだけを import する", async () => {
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

it("リポジトリの外に写したスキルを Node で実行し、pack と unpack が往復する", async () => {
  const temp = await mkdtemp(join(tmpdir(), "stella-book-skill-"));
  try {
    const copiedSkill = join(temp, basename(skill));
    await cp(skill, copiedSkill, { recursive: true });
    const copiedScript = join(copiedSkill, "scripts", "book.mjs");
    const run = (...args: string[]) =>
      exec(process.execPath, [copiedScript, ...args], { cwd: temp, encoding: "utf8" });
    const folder = join(temp, "tea");
    await run("new", folder, "--title", "架空の紅茶の本");
    const bookPath = join(folder, "book.json");
    const metadata = JSON.parse(await readFile(bookPath, "utf8"));
    await writeFile(bookPath, JSON.stringify({ ...metadata, chapters: ["ch01"] }));
    await cp(
      join(copiedSkill, "references", "sample", "chapters", "ch01.json"),
      join(folder, "chapters", "ch01.json"),
    );

    const packed = join(folder, "tea.stellabook.json");
    await run("pack", folder);
    await run("check", packed);
    await run("preview", packed);
    expect(await readFile(join(folder, "tea.stellabook.preview.md"), "utf8")).toContain(
      "架空の紅茶の本",
    );

    const restored = join(temp, "restored");
    await run("unpack", packed, restored);
    await run("pack", restored);
    expect(await readFile(join(restored, "restored.stellabook.json"), "utf8")).toBe(
      await readFile(packed, "utf8"),
    );
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

it("リポジトリ内の book.mjs は new のリポジトリ内への書き出しを拒む", async () => {
  const folder = join(root, `stella-book-test-${randomUUID()}`);
  try {
    await expect(
      exec(process.execPath, [script, "new", folder, "--title", "架空の本"], { encoding: "utf8" }),
    ).rejects.toMatchObject({ code: 1 });
    await expect(lstat(folder)).rejects.toMatchObject({ code: "ENOENT" });
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});

it("SKILL.md の name はフォルダー名と一致し、description は 1024 文字以内", async () => {
  const text = await readFile(join(skill, "SKILL.md"), "utf8");
  const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1];
  expect(frontMatter).toBeDefined();
  expect(/^name: (.+)$/m.exec(frontMatter ?? "")?.[1]).toBe(basename(skill));
  const description = /^description: (".+")$/m.exec(frontMatter ?? "")?.[1];
  expect(description).toBeDefined();
  expect(JSON.parse(description ?? '""').length).toBeLessThanOrEqual(1024);
});
