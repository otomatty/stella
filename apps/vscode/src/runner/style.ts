import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { parse as parseHtml, type DefaultTreeAdapterMap } from "parse5";
import { styleSyntax, withoutStyleLintDirectives } from "@stella/shared/grading/style-syntax";
import type { StyleCondition, StyleFinding } from "@stella/shared/tasks/problems";
import { isLintableFile, type LintFinding } from "@stella/shared/tasks/run-result";
import { parseOxlintReport } from "./parsers.js";
import type { StepContext } from "./steps.js";
import { resolvePackageBin } from "./toolchain.js";

type Source = { file: string; text: string };
type Location = StyleFinding["locations"][number];

function htmlSyntax({ file, text }: Source) {
  const locations = new Map<string, Location[]>();
  function visit(node: DefaultTreeAdapterMap["node"]) {
    if ("tagName" in node) {
      const start = node.sourceCodeLocation?.startTag;
      if (start) {
        const found = locations.get(node.tagName) ?? [];
        found.push({ file, line: start.startLine, column: start.startCol });
        locations.set(node.tagName, found);
      }
      if (node.tagName === "template" && "content" in node)
        visit(node.content as DefaultTreeAdapterMap["documentFragment"]);
    }
    if ("childNodes" in node) for (const child of node.childNodes) visit(child);
  }
  visit(parseHtml(text, { sourceCodeLocationInfo: true }));
  return locations;
}

export function matchStyle(
  conditions: readonly StyleCondition[],
  sources: readonly Source[],
  lint: readonly LintFinding[],
): StyleFinding[] {
  const syntax = conditions.some(({ kind }) => kind !== "lint")
    ? sources.flatMap((source) =>
        isLintableFile(source.file)
          ? [styleSyntax(source.text, source.file)]
          : source.file.endsWith(".html")
            ? [htmlSyntax(source)]
            : [],
      )
    : [];
  return conditions.map(({ kind, target }, condition) => {
    const locations =
      kind === "lint"
        ? lint
            .filter(({ ruleId }) => {
              const rule = ruleId?.replace(/^oxc_/, "").replace(/\(([^)]+)\)$/, "/$1");
              return rule === target || (!target.includes("/") && rule?.endsWith(`/${target}`));
            })
            .map(({ file, line, column }) => ({ file, line, column }))
        : syntax.flatMap((source) => source.get(target) ?? []);
    const matched = kind === "use" ? locations.length > 0 : locations.length === 0;
    return { condition, matched, locations: locations.slice(0, 20) };
  });
}

export async function lintStyle(
  ctx: StepContext,
  conditions: readonly StyleCondition[],
  sources: readonly Source[],
) {
  const rules = conditions.filter(({ kind }) => kind === "lint").map(({ target }) => target);
  if (!rules.length) return [];
  const bin = await resolvePackageBin(ctx.root, "oxlint", "oxlint");
  if (!ctx.node || !bin) throw new Error("書き方の照合には課題の依存に oxlint が必要です");
  const files = sources.filter(({ file }) => isLintableFile(file));
  if (!files.length) throw new Error("書き方の lint をかけるファイルがありません");
  const root = await mkdtemp(path.join(tmpdir(), "stella-style-"));
  try {
    // 判定するソースを一時領域に複製し、課題内の lint 設定や ignore は読み込まない。
    const config = path.join(root, ".oxlintrc.json");
    const plugins = [
      ...new Set([
        "typescript",
        "react",
        ...rules.filter((rule) => rule.includes("/")).map((rule) => rule.split("/")[0]),
      ]),
    ];
    await writeFile(
      config,
      JSON.stringify({
        plugins,
        categories: { correctness: "off" },
        rules: Object.fromEntries(rules.map((rule) => [rule, "error"])),
      }),
    );
    for (const { file, text } of files) {
      const dest = path.join(root, file);
      await mkdir(path.dirname(dest), { recursive: true });
      await writeFile(dest, withoutStyleLintDirectives(text, file));
    }
    const output = await ctx.exec({
      file: ctx.node,
      cwd: root,
      args: [
        bin.file,
        "-c",
        config,
        "-f",
        "json",
        "--no-ignore",
        "--disable-nested-config",
        "--",
        ...files.map(({ file }) => `./${file}`),
      ],
      timeoutMs: 30_000,
    });
    const findings = parseOxlintReport(output.stdout, root);
    if (
      (output.exitCode !== 0 && output.exitCode !== 1) ||
      !findings ||
      findings.some(({ ruleId }) => !ruleId)
    )
      throw new Error(
        "書き方の lint を実行できません。oxlint の規則名と対応する版を確認してください",
      );
    const report = JSON.parse(output.stdout) as {
      number_of_rules?: number;
      number_of_files?: number;
    };
    if (report.number_of_rules !== rules.length || report.number_of_files !== files.length)
      throw new Error("書き方の lint には型情報が不要な oxlint の規則を一つずつ指定してください");
    return findings;
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}
