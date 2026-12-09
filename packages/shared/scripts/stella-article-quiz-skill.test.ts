import { spawnSync } from "node:child_process";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { isBuiltin } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { articleQuizSkillSourceHash } from "./article-quiz-skill-source";
import { packSkill } from "./pack-skill";

const skills = fileURLToPath(new URL("../../../.claude/skills/", import.meta.url));
const skill = join(skills, "stella-article-quiz");
const script = join(skill, "scripts", "article-quiz.mjs");
const samplePath = join("references", "sample", "questions.json");

function runQuiz(cwd: string, entry: string, ...args: string[]) {
  const result = spawnSync(process.execPath, [entry, ...args], { cwd, encoding: "utf8" });
  if (result.error) throw result.error;
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

it("同梱の article-quiz.mjs は生成元と一致する", async () => {
  const bundle = await readFile(script, "utf8");
  expect(bundle.split(/\r?\n/)[1], "bun run article-quiz:bundle で作り直してください").toBe(
    `// source-hash: ${articleQuizSkillSourceHash()}`,
  );
});

it("同梱の article-quiz.mjs は node: の組み込みだけを import する", async () => {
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

it("リポジトリの外に写したスキルで check が動く", async () => {
  const temp = await mkdtemp(join(tmpdir(), "stella-article-quiz-skill-"));
  try {
    const copied = join(temp, "stella-article-quiz");
    await cp(skill, copied, { recursive: true });
    const copiedScript = join(copied, "scripts", "article-quiz.mjs");
    const run = (...args: string[]) => runQuiz(temp, copiedScript, ...args);
    const { questions } = JSON.parse(await readFile(join(copied, samplePath), "utf8"));

    await writeFile(join(temp, "ok.json"), JSON.stringify({ questions }));
    expect(run("check", "ok.json")).toMatchObject({ status: 0, stderr: "" });
    await writeFile(join(temp, "array.json"), JSON.stringify(questions));
    expect(run("check", "array.json").status).toBe(0);

    await writeFile(join(temp, "few.json"), JSON.stringify({ questions: questions.slice(0, 2) }));
    const few = run("check", "few.json");
    expect(few.status).toBe(1);
    expect(few.stderr).toContain("questions");

    await writeFile(join(temp, "broken.json"), "{");
    expect(run("check", "broken.json").status).toBe(1);
    expect(run("check").status).toBe(1);
    expect(run("--help").status).toBe(0);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

it("正解が長いだけの問題は警告にして、終了コードは 0 のままにする", async () => {
  const temp = await mkdtemp(join(tmpdir(), "stella-article-quiz-warn-"));
  try {
    const question = (id: string) => ({
      id,
      kind: "single",
      prompt: `問題 ${id}`,
      options: [
        { label: "長い長い正解の選択肢", correct: true },
        { label: "誤答 A" },
        { label: "誤答 B" },
      ],
      explanation: "解説です。",
    });
    const questions = ["q01", "q02", "q03", "q04", "q05"].map(question);
    await writeFile(join(temp, "warn.json"), JSON.stringify({ questions }));
    const { status, stderr } = runQuiz(temp, script, "check", "warn.json");
    expect(status).toBe(0);
    expect(stderr).toContain("警告");
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

it("架空の問題の見本は警告なしで check に通る", () => {
  const { status, stdout, stderr } = runQuiz(skill, script, "check", join(skill, samplePath));
  expect(status).toBe(0);
  expect(stdout).toContain("3 問");
  expect(stderr).toBe("");
});

it("スクリプトの無い stella-article-outline も、同梱のある stella-article-quiz も梱包できる", async () => {
  const temp = await mkdtemp(join(tmpdir(), "stella-article-pack-"));
  try {
    for (const name of ["stella-article-outline", "stella-article-quiz"]) {
      const output = join(temp, `${name}.zip`);
      const result = await packSkill({ skillsRoot: skills, name, output });
      expect(result.files).toBeGreaterThan(1);
      const bytes = await readFile(output);
      expect(bytes.includes(Buffer.from(`${name}/SKILL.md`))).toBe(true);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
