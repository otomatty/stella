import { execFile } from "node:child_process";
import { lstat, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { afterEach, beforeEach, expect, it } from "vitest";
import { packSkill } from "./pack-skill";
import { readZip } from "./skill-zip";

const skillsRoot = fileURLToPath(new URL("../../../.claude/skills/", import.meta.url));
const exec = promisify(execFile);
let temp: string;
let output: string;

beforeEach(async () => {
  temp = await mkdtemp(join(tmpdir(), "stella-pack-skill-"));
  output = join(temp, "skill.zip");
});

afterEach(async () => {
  await rm(temp, { recursive: true, force: true });
});

it("スキルのファイルを stella-book/ 以下に入れ、展開した見本を Node.js で検査できる", async () => {
  const result = await packSkill({ skillsRoot, name: "stella-book", output });
  const zip = await readFile(output);
  const entries = readZip(zip);
  expect(result).toEqual({ output, files: entries.length, bytes: zip.length });
  expect(entries.map(({ path }) => path)).toEqual(
    expect.arrayContaining([
      "stella-book/SKILL.md",
      "stella-book/scripts/book.mjs",
      "stella-book/references/sample/book.json",
      "stella-book/references/sample/chapters/ch01.json",
    ]),
  );
  for (const { path, data } of entries) {
    expect(path.startsWith("stella-book/")).toBe(true);
    expect(data).toEqual(await readFile(join(skillsRoot, path)));
    const extracted = join(temp, path);
    await mkdir(dirname(extracted), { recursive: true });
    await writeFile(extracted, data);
  }

  const script = join(temp, "stella-book", "scripts", "book.mjs");
  const sample = join(temp, "stella-book", "references", "sample");
  const packed = join(temp, "sample.stellabook.json");
  const run = (...args: string[]) => exec(process.execPath, [script, ...args], { cwd: temp });
  await run("pack", sample, "--out", packed);
  await run("check", packed);
});

it("stella-article の ZIP を展開し、同梱の見本を Node.js で検査できる", async () => {
  const name = "stella-article";
  const script = `${name}/scripts/article.mjs`;
  const sample = `${name}/references/sample/return-shelf.stellaarticle.json`;
  const result = await packSkill({ skillsRoot, name, output });
  const zip = await readFile(output);
  const entries = readZip(zip);
  expect(result).toEqual({ output, files: 3, bytes: zip.length });
  expect(entries.map(({ path }) => path).sort()).toEqual([`${name}/SKILL.md`, sample, script]);
  for (const { path, data } of entries) {
    expect(data).toEqual(await readFile(join(skillsRoot, path)));
    const extracted = join(temp, path);
    await mkdir(dirname(extracted), { recursive: true });
    await writeFile(extracted, data);
  }
  await exec(process.execPath, [join(temp, script), "check", join(temp, sample)]);
});

const validSkill = "---\nname: sample\ndescription: 架空のスキル\n---\n";

async function writeSkill(content: string): Promise<string> {
  const dir = join(temp, "sample");
  await mkdir(dir);
  await writeFile(join(dir, "SKILL.md"), content);
  return dir;
}

async function expectPackError(name: string, message: string): Promise<void> {
  await expect(packSkill({ skillsRoot: temp, name, output })).rejects.toThrow(message);
  await expect(lstat(output)).rejects.toMatchObject({ code: "ENOENT" });
}

it("スキルのフォルダーが無いときに止まる", async () => {
  await expectPackError("sample", "スキルのフォルダーがありません");
});

it("SKILL.md が無いときに止まる", async () => {
  await mkdir(join(temp, "sample"));
  await expectPackError("sample", "SKILL.md がありません");
});

it("name がフォルダー名と違うときに止まる", async () => {
  await writeSkill(validSkill.replace("name: sample", "name: other"));
  await expectPackError("sample", "SKILL.md の name");
});

it("description が無いときに止まる", async () => {
  await writeSkill("---\nname: sample\n---\n");
  await expectPackError("sample", "description がありません");
});

const quoteStyles = [
  ["二重引用符", (text: string) => `"${text}"`],
  ["一重引用符", (text: string) => `'${text}'`],
  ["引用符なし", (text: string) => text],
] as const;

it.each(quoteStyles)("description が%sで 200 文字なら通る", async (_style, wrap) => {
  await writeSkill(`---\nname: sample\ndescription: ${wrap("あ".repeat(200))}\n---\n`);
  await expect(packSkill({ skillsRoot: temp, name: "sample", output })).resolves.toMatchObject({
    output,
    files: 1,
  });
});

it.each(quoteStyles)("description が%sで 201 文字なら止まる", async (_style, wrap) => {
  await writeSkill(`---\nname: sample\ndescription: ${wrap("あ".repeat(201))}\n---\n`);
  await expectPackError(
    "sample",
    "SKILL.md の description は 200 文字までです (いま 201 文字): sample",
  );
});

it("description の二重引用符ではエスケープを 1 文字として数える", async () => {
  // 199 文字の「あ」に、\\ と \" を戻した 2 文字を足して 201 文字になる。
  const inside = `${"あ".repeat(199)}\\${"\\"}\\"`;
  await writeSkill(`---\nname: sample\ndescription: "${inside}"\n---\n`);
  await expectPackError("sample", "いま 201 文字");
});

it("name が 65 文字なら止まる", async () => {
  const name = "a".repeat(65);
  await mkdir(join(temp, name));
  await writeFile(
    join(temp, name, "SKILL.md"),
    `---\nname: ${name}\ndescription: 架空のスキル\n---\n`,
  );
  await expectPackError(name, `SKILL.md の name は 64 文字までです (いま 65 文字): ${name}`);
});

it.each([
  ["ブロック", "description: |\n  複数行です"],
  ["折りたたみ", "description: >\n  複数行です"],
  ["続き行", "description: 一行目\n  続きです"],
])("description が%sのときは 1 行で書くよう止まる", async (_style, body) => {
  await writeSkill(`---\nname: sample\n${body}\n---\n`);
  await expectPackError("sample", "description は 1 行で書いてください");
});

it("中身の無いブロックの description は無いものとして止まる", async () => {
  await writeSkill("---\nname: sample\ndescription: |\n---\n");
  await expectPackError("sample", "description がありません");
});

it.each(["stella-book", "stella-course", "diagram-design"])("%s を ZIP にできる", async (name) => {
  const skillOutput = join(temp, `${name}.zip`);
  await expect(packSkill({ skillsRoot, name, output: skillOutput })).resolves.toMatchObject({
    output: skillOutput,
  });
});

it("シンボリックリンクがあるときに止まる", async (context) => {
  const dir = await writeSkill(validSkill);
  const link = join(dir, "link.md");
  try {
    await symlink(join(dir, "SKILL.md"), link);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EPERM") {
      context.skip();
      return;
    }
    throw error;
  }
  await expectPackError("sample", "シンボリックリンク");
});

it.each(["ファイル", "フォルダー"])("隠し%sがあるときに名前を示して止まる", async (kind) => {
  const dir = await writeSkill(validSkill);
  const hidden = join(dir, ".hidden");
  if (kind === "ファイル") await writeFile(hidden, "");
  else await mkdir(hidden);
  await expectPackError("sample", ".hidden");
});

it("名前の形が不正なときに止まる", async () => {
  await expectPackError("../sample", "スキル名は英小文字・数字・ハイフン");
});

it("stella-book の生成元のハッシュが違うときに止まる", async () => {
  const dir = join(temp, "stella-book");
  await mkdir(join(dir, "scripts"), { recursive: true });
  await writeFile(join(dir, "SKILL.md"), validSkill.replace("name: sample", "name: stella-book"));
  await writeFile(join(dir, "scripts", "book.mjs"), "#!/usr/bin/env node\n// source-hash: old\n");
  await expectPackError("stella-book", "bun run book:bundle で作り直してください");
});

it("stella-article の生成元のハッシュが違うときに止まる", async () => {
  const dir = join(temp, "stella-article");
  await mkdir(join(dir, "scripts"), { recursive: true });
  await writeFile(
    join(dir, "SKILL.md"),
    validSkill.replace("name: sample", "name: stella-article"),
  );
  await writeFile(join(dir, "scripts", "article.mjs"), "// generated\n// source-hash: old\n");
  await expectPackError("stella-article", "bun run article:bundle で作り直してください");
});
