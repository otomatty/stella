import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { isRunnerId } from "../../shared/src/tasks/runners.js";
import { lintConfig } from "../lint/config.js";

const root = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
if (args.some((arg) => arg !== "--check")) throw new Error(`不明な引数です: ${args.join(" ")}`);
const check = args.includes("--check");
const changed: string[] = [];
let total = 0;

function directories(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function configFor(manifest: string, stage?: string, unit?: string, task?: string) {
  const { runner, toolchain } = JSON.parse(readFileSync(manifest, "utf8")) as {
    runner?: unknown;
    toolchain?: unknown;
  };
  if (!isRunnerId(runner)) throw new Error(`runner が不正です: ${relative(root, manifest)}`);
  return toolchain === 2 ? lintConfig(runner, stage, unit, task) : undefined;
}

function sync(dir: string, config: NonNullable<ReturnType<typeof lintConfig>>) {
  const path = join(dir, ".oxlintrc.json");
  const expected = `${JSON.stringify(config, null, 2)}\n`;
  total++;
  if (existsSync(path) && readFileSync(path, "utf8") === expected) return;
  changed.push(relative(root, path));
  if (!check) writeFileSync(path, expected);
}

const stagesRoot = join(root, "stages");
for (const stage of directories(stagesRoot)) {
  const modulesRoot = join(stagesRoot, stage, "modules");
  for (const unit of directories(modulesRoot)) {
    const tasksRoot = join(modulesRoot, unit, "tasks");
    for (const task of directories(tasksRoot)) {
      const dir = join(tasksRoot, task);
      const manifest = join(dir, "task.json");
      if (!existsSync(manifest)) continue;
      const config = configFor(manifest, stage, unit, task);
      if (!config) continue;
      sync(join(dir, "starter"), config);
      const variants = join(dir, "private", "variants");
      for (const variant of directories(variants)) {
        sync(join(variants, variant, "starter"), config);
      }
      // テンプレートから作り直した類題にも、親の設定がそのまま入るようにする。
      const variantTemplates = join(dir, "private", "variant-templates");
      for (const template of directories(variantTemplates)) {
        sync(join(variantTemplates, template, "template", "starter"), config);
      }
    }
  }
}

const templates = join(root, "templates", "runners");
for (const template of directories(templates)) {
  const dir = join(templates, template);
  const config = configFor(join(dir, "task-fields.json"));
  if (config) sync(join(dir, "starter"), config);
}

const samples = join(root, "..", "..", "apps", "vscode", "samples");
for (const sample of directories(samples)) {
  const dir = join(samples, sample);
  const manifest = join(dir, ".stella", "task.json");
  if (!existsSync(manifest)) continue;
  const config = configFor(manifest);
  if (config) sync(dir, config);
}

if (check && changed.length > 0) {
  console.error(
    `生成結果と食い違う lint 設定があります (bun run --filter=@stella/content lint-configs:generate):\n  ${changed.join("\n  ")}`,
  );
  process.exitCode = 1;
} else {
  console.log(
    check
      ? `lint 設定: ${total} 件が生成結果と一致`
      : `lint 設定: ${total} 件のうち ${changed.length} 件を書き出しました`,
  );
}
