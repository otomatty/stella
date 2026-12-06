import { type BookPackage, fenceOpening } from "./book-package";

function inline(text: string): string {
  return text.replace(/\s*\r?\n\s*/g, " ");
}

function listItem(text: string): string {
  return `- ${text.replace(/\r?\n/g, "\n  ")}`;
}

// 開いたままのコードフェンスを閉じる。後ろの項目がコードブロックに入らないようにする。
function closeOpenFence(text: string): string {
  let fence: string | undefined;
  for (const line of text.split(/\r?\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker?.[1].startsWith(fence) && !marker[2].trim()) fence = undefined;
      continue;
    }
    fence = fenceOpening(line);
  }
  return fence ? `${text}\n${fence}` : text;
}

function summaryBelowHeading(summary: string): string {
  const lines = summary.split(/\r?\n/);
  const blocks: (string | { level: number; text: string })[] = [];
  let shallowest = 6;
  let fence: string | undefined;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker?.[1].startsWith(fence) && !marker[2].trim()) fence = undefined;
      blocks.push(line);
      continue;
    }
    const opening = fenceOpening(line);
    if (opening) {
      fence = opening;
      blocks.push(line);
      continue;
    }
    const heading = /^ {0,3}(#{1,6})(?=\s|$)(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      blocks.push({ level, text: heading[2] });
      shallowest = Math.min(shallowest, level);
      continue;
    }
    const underline = /^ {0,3}(=+|-+)\s*$/.exec(lines[index + 1] ?? "");
    const blockMarker =
      /^ {0,3}(?:(?:[-+*>]|\d+[.)])\s|(?:-\s*){3,}$|(?:\*\s*){3,}$|(?:_\s*){3,}$)/;
    if (underline && /^ {0,3}\S/.test(line) && !blockMarker.test(line)) {
      const level = underline[1].startsWith("=") ? 1 : 2;
      blocks.push({ level, text: ` ${line.trim()}` });
      shallowest = Math.min(shallowest, level);
      index++;
      continue;
    }
    blocks.push(line);
  }
  if (fence) blocks.push(fence);
  return blocks
    .map((block) =>
      typeof block === "string"
        ? block
        : `${"#".repeat(Math.min(6, block.level - shallowest + 4))}${block.text}`,
    )
    .join("\n");
}

export function renderBookPreview(pkg: BookPackage): string {
  const sections = [`# ${inline(pkg.title)}`];
  const metadata: string[] = [];
  if (pkg.authors.length) metadata.push(`- 著者 ${pkg.authors.map(inline).join("、")}`);
  if (pkg.edition) metadata.push(`- 版 ${inline(pkg.edition)}`);
  if (pkg.isbn) metadata.push(`- ISBN ${pkg.isbn}`);
  if (metadata.length) sections.push(metadata.join("\n"));

  for (const chapter of pkg.chapters) {
    const pages = chapter.pages ? ` (${inline(chapter.pages)})` : "";
    sections.push(`## ${inline(chapter.title)}${pages}`);
    sections.push("### 要点", chapter.keyPoints.map(listItem).join("\n"));
    sections.push("### 要約", summaryBelowHeading(chapter.summary));
    sections.push("### 問題");
    for (const [index, question] of chapter.questions.entries()) {
      const kind = question.kind === "single" ? "1 つ選ぶ" : "すべて選ぶ";
      sections.push(
        `#### 問 ${index + 1} (${question.id} / ${kind})`,
        closeOpenFence(question.prompt),
      );
      sections.push(
        question.options
          .map(({ label, correct }) => listItem(`${correct ? "✅ " : ""}${label}`))
          .join("\n"),
      );
      sections.push(`**解説**\n\n${closeOpenFence(question.explanation)}`);
      if (question.page) sections.push(`**ページ** ${inline(question.page)}`);
    }
  }
  return `${sections.join("\n\n")}\n`;
}
