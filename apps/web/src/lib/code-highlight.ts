import { createLowlight } from "lowlight";
import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import markdown from "highlight.js/lib/languages/markdown";
import powershell from "highlight.js/lib/languages/powershell";
import python from "highlight.js/lib/languages/python";
import sql from "highlight.js/lib/languages/sql";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import yaml from "highlight.js/lib/languages/yaml";

const lowlight = createLowlight({
  bash,
  css,
  java,
  javascript,
  json,
  markdown,
  powershell,
  python,
  sql,
  typescript,
  xml,
  yaml,
});
const LANGUAGES: Record<string, string> = {
  html: "xml",
  htm: "xml",
  svg: "xml",
  xml: "xml",
  js: "javascript",
  javascript: "javascript",
  jsx: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  ts: "typescript",
  typescript: "typescript",
  tsx: "typescript",
  mts: "typescript",
  cts: "typescript",
  css: "css",
  json: "json",
  py: "python",
  python: "python",
  sql: "sql",
  sh: "bash",
  bash: "bash",
  shell: "bash",
  zsh: "bash",
  console: "bash",
  ps1: "powershell",
  powershell: "powershell",
  apex: "java",
  java: "java",
  yml: "yaml",
  yaml: "yaml",
  md: "markdown",
  markdown: "markdown",
};
export const MAX_HIGHLIGHT_CHARS = 200_000;
export interface CodeSegment {
  text: string;
  className: string;
}
type HighlightNode = ReturnType<typeof lowlight.highlight>["children"][number];

export function codeLanguage(filename?: string, language?: string): string | undefined {
  const name = (language ?? /\.([^./\\]+)$/.exec(filename ?? "")?.[1])?.toLowerCase();
  return name && Object.hasOwn(LANGUAGES, name) ? LANGUAGES[name] : undefined;
}

/** ファイル全体を解析してから行に分け、複数行コメントやタグの色を保つ。HTML は挿入しない。 */
export function highlightCode(
  code: string,
  { filename, language }: { filename?: string; language?: string } = {},
): CodeSegment[][] {
  const grammar = codeLanguage(filename, language);
  const plain = () => code.split("\n").map((text) => [{ text, className: "" }]);
  if (!grammar || code.length > MAX_HIGHLIGHT_CHARS) return plain();
  try {
    const lines: CodeSegment[][] = [[]];
    const visit = (node: HighlightNode, inherited: string): void => {
      if (node.type === "text") {
        const parts = node.value.split("\n");
        for (const [index, text] of parts.entries()) {
          if (index > 0) lines.push([]);
          if (text) lines[lines.length - 1]?.push({ text, className: inherited });
        }
      } else if (node.type === "element") {
        const classes = Array.isArray(node.properties.className)
          ? node.properties.className.join(" ")
          : "";
        const scope = [inherited, classes].filter(Boolean).join(" ");
        for (const child of node.children) visit(child, scope);
      }
    };
    for (const child of lowlight.highlight(grammar, code).children) visit(child, "");
    return lines;
  } catch {
    return plain();
  }
}
