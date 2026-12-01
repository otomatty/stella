/**
 * 知識問題の選択肢の公開前検査。`content:check` が使う。
 *
 * 選択肢は画面で毎回並び替わる。他の選択肢を記号や位置で指す文はエラー。
 * 単一選択で正解だけが極端に長いときは警告 (終了コードは変えない)。
 * `kind: boolean` は対象外。パースに失敗したファイルは build 側が落とすので、ここでは飛ばす。
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative } from "node:path";

import { maskFencedCode, parseKnowledge } from "./parse-knowledge.js";

export interface KnowledgeOptionDiagnostic {
  /** stages/ からの相対パス。文字列だけの検査では空。 */
  file: string;
  /** "Q4" のように、見出しの番号。 */
  question: string;
  severity: "error" | "warning";
  message: string;
}

const CROSS_MESSAGE =
  "選択肢は表示のたびに並び替わるので、他の選択肢を記号や位置 (A と B、上記など) で指さないでください。両方を選ばせたいときは kind: multiple にしてください";

const POSITION_PHRASES = [
  "上記の選択肢",
  "上記のいずれ",
  "上記のどれ",
  "上記のすべて",
  "上記すべて",
  "上記以外",
  "前述の選択肢",
  "他の選択肢",
  "ほかの選択肢",
] as const;

interface QuestionSlice {
  id: string;
  letters: string[];
}

/** 設問見出しと、選択肢の記号 (A, B, C…)。パース済みの options と同じ順。 */
function questionSlices(source: string): QuestionSlice[] {
  return source
    .replace(/\r\n/g, "\n")
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const heading = /^Q(\d+)\./.exec(block);
      const id = heading !== null && heading.index === 0 ? `Q${heading[1] ?? ""}` : "";
      const prompt = /^Q(\d+)\.[ \t]*(.+)$/m.exec(block);
      if (prompt?.index !== 0) return { id, letters: [] };
      const content = block.slice(prompt[0].length);
      const delimiters = maskFencedCode(content);
      const details = /^<details\b[^>]*>/im.exec(delimiters);
      if (!details) return { id, letters: [] };
      const rows = [...delimiters.slice(0, details.index).matchAll(/^- ([A-Z])\. ([^\n]+)$/gm)];
      return { id, letters: rows.map((row) => row[1] ?? "") };
    });
}

function symbolsOf(letters: readonly string[], count: number): Set<string> {
  const source =
    letters.length === count
      ? letters
      : Array.from({ length: count }, (_, index) => String.fromCharCode(65 + index));
  return new Set(source);
}

function withoutInlineCode(label: string): string {
  return label.replace(/`[^`]*`/g, "");
}

function pointsAtAnotherOption(label: string, letters: ReadonlySet<string>): boolean {
  const text = withoutInlineCode(label);
  if (POSITION_PHRASES.some((phrase) => text.includes(phrase))) return true;
  const pattern =
    /(?<![A-Za-z0-9_])([A-Z])\s*(?:と|・|、|,|や|か|または|および|及び)\s*([A-Z])(?![A-Za-z0-9_])/g;
  for (const match of text.matchAll(pattern)) {
    const left = match[1];
    const right = match[2];
    if (left !== undefined && right !== undefined && letters.has(left) && letters.has(right)) {
      return true;
    }
  }
  return false;
}

function optionLength(label: string): number {
  return [...label.replace(/`/g, "")].length;
}

function lengthWarning(options: { label: string; isCorrect: boolean }[]): string | null {
  if (options.length < 2) return null;
  const lengths = options.map((option) => optionLength(option.label));
  const correctIndexes = options.flatMap((option, index) => (option.isCorrect ? [index] : []));
  if (correctIndexes.length !== 1) return null;
  const correctIndex = correctIndexes[0];
  if (correctIndex === undefined) return null;
  const correctLength = lengths[correctIndex];
  if (correctLength === undefined) return null;
  const longest = Math.max(...lengths);
  if (correctLength !== longest || lengths.filter((length) => length === longest).length !== 1) {
    return null;
  }
  const second = Math.max(...lengths.filter((_, index) => index !== correctIndex));
  if (correctLength >= second * 1.5 && correctLength - second >= 10) {
    return `正解の選択肢だけが長く (正解 ${correctLength} 文字 / 他の最長 ${second} 文字)、長さで正解が分かります。選択肢の長さをそろえてください`;
  }
  return null;
}

/** 知識問題 1 ファイル分の本文を検査する。パースできないときは空。 */
export function checkKnowledgeOptions(source: string, file = ""): KnowledgeOptionDiagnostic[] {
  let questions: ReturnType<typeof parseKnowledge>;
  try {
    questions = parseKnowledge(source);
  } catch {
    return [];
  }
  const slices = questionSlices(source);
  const diagnostics: KnowledgeOptionDiagnostic[] = [];
  for (const [index, question] of questions.entries()) {
    if (question.kind === "boolean") continue;
    const slice = slices[index];
    const questionId = slice?.id ? slice.id : `Q${index + 1}`;
    const letters = symbolsOf(slice?.letters ?? [], question.options.length);
    if (question.options.some((option) => pointsAtAnotherOption(option.label, letters))) {
      diagnostics.push({
        file,
        question: questionId,
        severity: "error",
        message: CROSS_MESSAGE,
      });
    }
    if (question.kind !== "single") continue;
    const message = lengthWarning(question.options);
    if (message) diagnostics.push({ file, question: questionId, severity: "warning", message });
  }
  return diagnostics;
}

function walk(dir: string, visit: (file: string) => void): void {
  for (const entry of readdirSync(dir).sort()) {
    if (entry === "node_modules" || entry === ".git") continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, visit);
    else visit(full);
  }
}

/** `stagesRoot` 以下の knowledge.md を検査する。 */
export function checkKnowledgeOptionStages(stagesRoot: string): KnowledgeOptionDiagnostic[] {
  if (!existsSync(stagesRoot)) return [];
  const diagnostics: KnowledgeOptionDiagnostic[] = [];
  walk(stagesRoot, (full) => {
    if (basename(full) !== "knowledge.md") return;
    const file = relative(stagesRoot, full).split("\\").join("/");
    diagnostics.push(...checkKnowledgeOptions(readFileSync(full, "utf8"), file));
  });
  return diagnostics;
}
