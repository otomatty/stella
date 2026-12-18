/**
 * 整形前と整形後のテキストから、受講者に出す行の指摘を作る。
 * vscode には依存しない。改行は CRLF と LF を区別しない。
 */

import type { LintFinding } from "@stella/shared/tasks/run-result";

const MAX_LINES = 2000;
const SPECIAL_SPACE = /[\u00A0\u3000]/;
const INDENT = /^[ \t\u00A0\u3000]*/;

interface SplitText {
  lines: string[];
  trailingNewline: boolean;
}

interface Hunk {
  origStart: number;
  origEnd: number;
  fmtStart: number;
  fmtEnd: number;
}

/** 整形の差を、元の文の位置つきの指摘にする。行が多すぎるときは計算しない。 */
export function formatFindings(
  file: string,
  original: string,
  formatted: string,
  limit = 20,
): LintFinding[] {
  const orig = splitText(original);
  const fmt = splitText(formatted);
  if (orig.lines.length > MAX_LINES || fmt.lines.length > MAX_LINES) return [];

  const findings: LintFinding[] = [];
  // 空のファイルに改行 1 つだけ入る差は、最後の改行の指摘 1 件だけにする。
  const onlyNewline = orig.lines.length === 0 && fmt.lines.length === 1 && fmt.lines[0] === "";
  const hunks = onlyNewline ? [] : diffHunks(orig.lines, fmt.lines);
  for (const hunk of hunks) {
    if (findings.length >= limit) break;
    for (const item of classifyHunk(file, orig.lines, fmt.lines, hunk)) {
      if (findings.length >= limit) break;
      findings.push(item);
    }
  }
  if (findings.length < limit && !orig.trailingNewline && fmt.trailingNewline) {
    findings.push(
      finding(
        file,
        Math.max(1, orig.lines.length),
        (orig.lines[orig.lines.length - 1]?.length ?? 0) + 1,
        "format/final-newline",
        "ファイルの最後に改行を入れてください",
      ),
    );
  }
  return findings;
}

function splitText(text: string): SplitText {
  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (normalized.length === 0) return { lines: [], trailingNewline: false };
  const trailingNewline = normalized.endsWith("\n");
  const body = trailingNewline ? normalized.slice(0, -1) : normalized;
  return { lines: body.split("\n"), trailingNewline };
}

function diffHunks(original: readonly string[], formatted: readonly string[]): Hunk[] {
  const n = original.length;
  const m = formatted.length;
  const width = m + 1;
  const dp = new Uint32Array((n + 1) * width);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      const index = i * width + j;
      if (original[i] === formatted[j]) {
        dp[index] = (dp[(i + 1) * width + (j + 1)] ?? 0) + 1;
      } else {
        dp[index] = Math.max(dp[(i + 1) * width + j] ?? 0, dp[i * width + (j + 1)] ?? 0);
      }
    }
  }

  const hunks: Hunk[] = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && original[i] === formatted[j]) {
      i += 1;
      j += 1;
      continue;
    }
    const origStart = i;
    const fmtStart = j;
    while (i < n || j < m) {
      if (i < n && j < m && original[i] === formatted[j]) break;
      const dropOrig =
        i < n && (j === m || (dp[(i + 1) * width + j] ?? 0) >= (dp[i * width + (j + 1)] ?? 0));
      if (dropOrig) i += 1;
      else j += 1;
    }
    hunks.push({ origStart, origEnd: i, fmtStart, fmtEnd: j });
  }
  return hunks;
}

function classifyHunk(
  file: string,
  original: readonly string[],
  formatted: readonly string[],
  hunk: Hunk,
): LintFinding[] {
  const origLines = original.slice(hunk.origStart, hunk.origEnd);
  const fmtLines = formatted.slice(hunk.fmtStart, hunk.fmtEnd);
  const line = positionLine(hunk.origStart, original.length);
  const column = 1;

  if (isBlankHunk(origLines, fmtLines)) {
    return [
      finding(
        file,
        line,
        column,
        "format/blank-lines",
        "空行が続いています。空行は 1 行にしてください",
      ),
    ];
  }

  if (origLines.length === fmtLines.length && origLines.length > 0) {
    const findings: LintFinding[] = [];
    for (let index = 0; index < origLines.length; index++) {
      const origLine = origLines[index] ?? "";
      const fmtLine = fmtLines[index] ?? "";
      if (origLine === fmtLine) continue;
      findings.push(classifyLine(file, line + index, origLine, fmtLine));
    }
    return findings;
  }

  if (fmtLines.length === 0) {
    return [finding(file, line, column, "format/line-break", "この行は整形後に無くなります")];
  }
  if (origLines.length === 0) {
    return [
      finding(
        file,
        line,
        column,
        "format/line-break",
        `整形後はここに行が入ります: ${preview(fmtLines[0] ?? "")}`,
      ),
    ];
  }
  const head = fmtLines[0] ?? "";
  return [
    finding(
      file,
      line,
      column,
      "format/line-break",
      `行の折り返し方が整形後と違います。整形後: ${preview(head)}`,
    ),
  ];
}

function classifyLine(
  file: string,
  line: number,
  original: string,
  formatted: string,
): LintFinding {
  if (trailingSpaceOnly(original, formatted)) {
    return finding(
      file,
      line,
      trailingSpaceColumn(original),
      "format/trailing-space",
      "行の最後に空白があります。消してください",
    );
  }
  if (indentOnly(original, formatted)) {
    return finding(file, line, 1, "format/indent", indentMessage(original, formatted));
  }
  if (quotesOnly(original, formatted)) {
    const quote = firstQuoteChange(original, formatted);
    return finding(file, line, quote.column, "format/quotes", quote.message);
  }

  const special = hasSpecialOutsideIndent(original);
  const shown = preview(formatted);
  const message = special ? `特殊な空白が入っています。整形後: ${shown}` : `整形後: ${shown}`;
  return finding(file, line, firstDiffColumn(original, formatted), "format/other", message);
}

function finding(
  file: string,
  line: number,
  column: number,
  ruleId: string,
  message: string,
): LintFinding {
  return { file, line, column, ruleId, message, severity: "warning" };
}

function positionLine(origStart: number, origLength: number): number {
  if (origLength === 0) return 1;
  return Math.min(origStart + 1, origLength);
}

function isBlankLine(text: string): boolean {
  return text.trim() === "";
}

function isBlankHunk(origLines: readonly string[], fmtLines: readonly string[]): boolean {
  // 元に行が無い (整形後だけに空行が入る) 差は、空行が続いている指摘にしない。
  if (origLines.length === 0) return false;
  return origLines.every(isBlankLine) && fmtLines.every(isBlankLine);
}

function trailingSpaceOnly(original: string, formatted: string): boolean {
  return original !== formatted && original.trimEnd() === formatted.trimEnd();
}

function trailingSpaceColumn(text: string): number {
  const trimmed = text.trimEnd();
  return trimmed.length + 1;
}

function indentOf(text: string): string {
  return INDENT.exec(text)?.[0] ?? "";
}

function indentOnly(original: string, formatted: string): boolean {
  return (
    original !== formatted &&
    original.slice(indentOf(original).length) === formatted.slice(indentOf(formatted).length)
  );
}

function indentMessage(original: string, formatted: string): string {
  const indent = indentOf(original);
  if (indent.includes("\t")) return "字下げにタブが使われています。半角スペースにしてください";
  if (SPECIAL_SPACE.test(indent)) {
    return "字下げに特殊な空白が入っています。半角スペースで打ち直してください";
  }
  return `字下げを半角スペース ${indentOf(formatted).length} 個にしてください`;
}

function quotesOnly(original: string, formatted: string): boolean {
  if (original.length !== formatted.length || original === formatted) return false;
  let changed = false;
  for (let index = 0; index < original.length; index++) {
    const left = original[index];
    const right = formatted[index];
    if (left === right) continue;
    if ((left === "'" && right === '"') || (left === '"' && right === "'")) {
      changed = true;
      continue;
    }
    return false;
  }
  return changed;
}

function firstQuoteChange(
  original: string,
  formatted: string,
): { column: number; message: string } {
  for (let index = 0; index < original.length; index++) {
    const left = original[index];
    const right = formatted[index];
    if (left === right) continue;
    if (left === "'" && right === '"') {
      return { column: index + 1, message: "' ではなく \" を使ってください" };
    }
    if (left === '"' && right === "'") {
      return { column: index + 1, message: "\" ではなく ' を使ってください" };
    }
  }
  return { column: 1, message: "' ではなく \" を使ってください" };
}

function preview(text: string): string {
  return clip(text.trimStart());
}

function clip(text: string, max = 80): string {
  return text.length > max ? `${text.slice(0, max)}…` : text;
}

function hasSpecialOutsideIndent(text: string): boolean {
  return SPECIAL_SPACE.test(text.slice(indentOf(text).length));
}

function firstDiffColumn(original: string, formatted: string): number {
  const max = Math.min(original.length, formatted.length);
  for (let index = 0; index < max; index++) {
    if (original[index] !== formatted[index]) return index + 1;
  }
  return max + 1;
}
