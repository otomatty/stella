import { closeOpenFence, fenceOpening } from "../reading/markdown-check.js";
import type { ArticlePackage } from "./article-package.js";

function listItem(text: string): string {
  return `- ${text.replace(/\r?\n/g, "\n  ")}`;
}

function optionItem(label: string, correct: boolean): string {
  const text = closeOpenFence(label);
  if (!correct) return listItem(text);
  const firstLine = label.split(/\r?\n/, 1)[0];
  return listItem(fenceOpening(firstLine) ? `✅\n\n${text}` : `✅ ${text}`);
}

export function renderArticlePreview(pkg: ArticlePackage): string {
  const title = pkg.title.replace(/\s*\r?\n\s*/g, " ");
  const sections = [
    `# ${title}`,
    "## 要約",
    closeOpenFence(pkg.summary),
    "## 要点",
    pkg.keyPoints.map((point) => listItem(closeOpenFence(point))).join("\n"),
    "## 本文",
    closeOpenFence(pkg.body.replace(/\r(?!\n)/g, "\n")),
    "## 問題",
  ];
  for (const [index, question] of pkg.questions.entries()) {
    const kind = question.kind === "single" ? "1 つ選ぶ" : "すべて選ぶ";
    sections.push(
      `### 問 ${index + 1} (${question.id} / ${kind})`,
      closeOpenFence(question.prompt),
    );
    sections.push(
      question.options.map(({ label, correct }) => optionItem(label, correct)).join("\n"),
    );
    sections.push(`**解説**\n\n${closeOpenFence(question.explanation)}`);
  }
  return `${sections.join("\n\n")}\n`;
}
