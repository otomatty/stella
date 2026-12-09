import { lstat, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { articleSkillSourceHash } from "./article-skill-source";
import { articleQuizSkillSourceHash } from "./article-quiz-skill-source";
import { bookSkillSourceHash } from "./book-skill-source";
import { createZip, type ZipEntry } from "./skill-zip";

const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));
const defaultName = "stella-book";
const bundledSkills = new Map([
  ["stella-book", { script: "book", sourceHash: bookSkillSourceHash }],
  ["stella-article", { script: "article", sourceHash: articleSkillSourceHash }],
  ["stella-article-quiz", { script: "article-quiz", sourceHash: articleQuizSkillSourceHash }],
]);
const nameLimit = 64;
const descriptionLimit = 200;

async function collectEntries(dir: string, prefix: string, entries: ZipEntry[]): Promise<void> {
  for (const name of await readdir(dir)) {
    const source = join(dir, name);
    if (name.startsWith("."))
      throw new Error(`隠しファイルやフォルダーは含められません: ${source}`);
    const stat = await lstat(source);
    if (stat.isSymbolicLink()) throw new Error(`シンボリックリンクは含められません: ${source}`);
    const path = `${prefix}/${name}`;
    if (stat.isDirectory()) {
      await collectEntries(source, path, entries);
    } else if (stat.isFile()) {
      entries.push({ path, data: await readFile(source) });
    } else {
      throw new Error(`通常のファイルではありません: ${source}`);
    }
  }
}

type SkillDescription = { ok: false; reason: "missing" | "multiline" } | { ok: true; text: string };

function codePointLength(value: string): number {
  return [...value].length;
}

function readDeclaredName(fields: string): string | undefined {
  // リポジトリ内の SKILL.md と同じ、最上位にある 1 行の文字列を読みます。
  const declaredName = /^name:[ \t]*(?:"([^"]*)"|'([^']*)'|([^\s#]+))[ \t]*(?:#.*)?$/m.exec(fields);
  return declaredName?.[1] ?? declaredName?.[2] ?? declaredName?.[3];
}

/** 1 行の値から、前後の引用符を外す。二重引用符の \" と \\ は戻す。閉じられていなければ undefined。 */
function unquoteScalar(raw: string): string | undefined {
  if (raw.startsWith('"')) {
    const match = /^"((?:\\.|[^"\\])*)"[ \t]*(?:#.*)?$/.exec(raw);
    return match?.[1].replace(/\\(["\\])/g, "$1");
  }
  if (raw.startsWith("'")) {
    const match = /^'(.*)'[ \t]*(?:#.*)?$/.exec(raw);
    return match?.[1];
  }
  return raw.replace(/[ \t]+#.*$/, "");
}

function readDescription(fields: string): SkillDescription {
  const match = /^description:[ \t]*([^\r\n]*)/m.exec(fields);
  if (!match) return { ok: false, reason: "missing" };
  const raw = match[1].trim();
  const continued = /^\r?\n[ \t]+\S/.test(fields.slice(match.index + match[0].length));
  const empty = /^(?:#.*|""(?:\s+#.*)?|''(?:\s+#.*)?|null(?:\s+#.*)?|~(?:\s+#.*)?)$/i;
  const block = /^[|>][1-9+-]{0,2}(?:\s+#.*)?$/;
  if (!raw || empty.test(raw) || (block.test(raw) && !continued)) {
    return { ok: false, reason: "missing" };
  }
  if (block.test(raw) || continued) return { ok: false, reason: "multiline" };
  const text = unquoteScalar(raw);
  if (text === undefined) return { ok: false, reason: "multiline" };
  return { ok: true, text };
}

function validateSkill(name: string, entries: readonly ZipEntry[]): void {
  const skill = entries.find((entry) => entry.path === `${name}/SKILL.md`);
  if (!skill) throw new Error(`SKILL.md がありません: ${name}`);
  const decoder = new TextDecoder();
  const frontMatter = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m.exec(decoder.decode(skill.data));
  if (frontMatter?.index !== 0) throw new Error(`SKILL.md の front matter がありません: ${name}`);

  const fields = frontMatter[1];
  const declaredName = readDeclaredName(fields);
  if (declaredName !== name) {
    throw new Error(`SKILL.md の name をフォルダー名とそろえてください: ${name}`);
  }
  const nameLength = codePointLength(declaredName);
  if (nameLength > nameLimit) {
    throw new Error(
      `SKILL.md の name は ${nameLimit} 文字までです (いま ${nameLength} 文字): ${name}`,
    );
  }
  const description = readDescription(fields);
  if (!description.ok && description.reason === "missing") {
    throw new Error(`SKILL.md に description がありません: ${name}`);
  }
  if (!description.ok) {
    throw new Error(`SKILL.md の description は 1 行で書いてください: ${name}`);
  }
  const descriptionLength = codePointLength(description.text);
  if (descriptionLength > descriptionLimit) {
    throw new Error(
      `SKILL.md の description は ${descriptionLimit} 文字までです (いま ${descriptionLength} 文字): ${name}`,
    );
  }

  const bundled = bundledSkills.get(name);
  if (bundled) {
    const scriptPath = `scripts/${bundled.script}.mjs`;
    const bundle = entries.find((entry) => entry.path === `${name}/${scriptPath}`);
    const hashLine = bundle && decoder.decode(bundle.data).split(/\r?\n/, 2)[1];
    if (hashLine !== `// source-hash: ${bundled.sourceHash()}`) {
      throw new Error(`${scriptPath} を bun run ${bundled.script}:bundle で作り直してください`);
    }
  }
}

export async function packSkill({
  skillsRoot,
  name,
  output,
}: {
  skillsRoot: string;
  name: string;
  output: string;
}): Promise<{ output: string; files: number; bytes: number }> {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) {
    throw new Error(`スキル名は英小文字・数字・ハイフンにしてください: ${name}`);
  }
  const source = join(skillsRoot, name);
  const stat = await lstat(source).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return undefined;
    throw error;
  });
  if (stat?.isSymbolicLink()) throw new Error(`シンボリックリンクは含められません: ${source}`);
  if (!stat?.isDirectory()) throw new Error(`スキルのフォルダーがありません: ${source}`);

  const entries: ZipEntry[] = [];
  await collectEntries(source, name, entries);
  validateSkill(name, entries);
  const zip = createZip(entries);
  const path = resolve(output);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, zip);
  return { output: path, files: entries.length, bytes: zip.byteLength };
}

async function main(args: string[]): Promise<void> {
  let name: string | undefined;
  let out: string | undefined;
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    if (arg === "--out" && out === undefined) {
      out = args[++index];
      if (!out || out.startsWith("--")) throw new Error("--out にファイル名を指定してください");
    } else if (arg.startsWith("-") || name !== undefined) {
      throw new Error(`不明な引数です: ${arg}`);
    } else {
      name = arg;
    }
  }
  name ??= defaultName;
  const result = await packSkill({
    skillsRoot: join(repoRoot, ".claude", "skills"),
    name,
    output:
      out === undefined
        ? join(repoRoot, "dist", "skills", `${name}.zip`)
        : resolve(process.env.INIT_CWD ?? process.cwd(), out),
  });
  console.info(result.output);
  console.info(`${result.files} ファイル、${result.bytes} バイト`);
}

if (import.meta.main) {
  try {
    await main(process.argv.slice(2));
  } catch (error) {
    console.error(
      `スキルの ZIP を作れませんでした: ${error instanceof Error ? error.message : error}`,
    );
    process.exitCode = 1;
  }
}
