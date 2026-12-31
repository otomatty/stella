export const PROBLEM_FIGURE_MARKER = "（図は Web の問題ページにあります）";

const exampleStart = /^例(?:[:：][ \t　]*|[ \t　]+|$)/;
const condition = /^(条件|引数|入力|出力|戻り値)[:：][ \t　]*(.*)$/;
const listItem = /^([ \t]*)(-|\d{1,9}\.)([ \t]+)(.*)$/;
const review = /^復習[ \t　]+(.*)$/;
const functionName = /^([A-Za-z_$][\w$]*)(?=\(|<)/;
const declarationStart = /^(?:async\s+function|export|type|interface|const)\s+/;
const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const codeSymbols = /[{}[\]<>=?|&"']|\b[A-Za-z_$][\w$]*\(/;
const codeWord =
  /(?<![\w$])(?:[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+|__\w+__|null|undefined|true|false|[a-z][a-z0-9]*[A-Z]\w*)(?![\w$])/g;
const openBrackets = new Map([
  ["(", ")"],
  ["[", "]"],
  ["{", "}"],
  ["<", ">"],
]);

const proseBrackets = new Map([
  ["（", "）"],
  ["「", "」"],
  ["『", "』"],
  ["【", "】"],
]);

/** 文字列の中の括弧・矢印と、型や例の区切りを見分ける。 */
function inspectCode(text: string, prose = false) {
  const brackets: string[] = [];
  let quote = "";
  let hasJapanese = false;
  const commas: number[] = [];
  let lastArrow = -1;
  let hasArrow = false;
  let mismatched = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quote) {
      if (char === "\\") i++;
      else if (char === quote) quote = "";
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (japanese.test(char)) hasJapanese = true;
    if (char === "、" && brackets.length === 0) commas.push(i);
    if (char === "→" && text[i - 1] === " " && text[i + 1] === " ") {
      hasArrow = true;
      if (brackets.length === 0) lastArrow = i;
    }
    // 空白を挟む比較演算子と => は型引数の括弧として数えない。
    if (char === "<" && (text[i - 1] === " " || text[i + 1] === "=")) continue;
    if (char === ">" && (text[i - 1] === "=" || (text[i - 1] === " " && brackets.at(-1) !== ">"))) {
      continue;
    }
    const closer = openBrackets.get(char) ?? (prose ? proseBrackets.get(char) : undefined);
    if (closer) brackets.push(closer);
    else if ((prose ? ")]}>）」』】" : ")]}>").includes(char) && brackets.pop() !== char)
      mismatched = true;
  }
  return {
    open: brackets.length > 0 || quote !== "",
    mismatched,
    hasJapanese,
    hasArrow,
    lastArrow,
    commas,
  };
}

function inlineAscii(span: string): string {
  if (/(?:https?:\/\/|www\.)/i.test(span)) return span;
  const value = span.trim().replace(/^\d+\s+(?=[{[])/, "");
  const code = value.replace(/(?<!\?)[.,]+$|,+$/, "");
  const { open, mismatched } = inspectCode(code);
  if (open || mismatched) return span;
  if (codeSymbols.test(code)) {
    const ticks = backticks(code, 1);
    return span.replace(code, () => ticks + code + ticks);
  }
  return span.replace(codeWord, "`$&`");
}

/** 既存のコードスパンを避け、日本語の文中にあるコード断片を示す。 */
export function problemInlineCode(text: string): string {
  return text.replace(
    /(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)|(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[ -_a-~])+|`+/g,
    (span) => (span.startsWith("`") ? span : inlineAscii(span)),
  );
}

function nextFence(line: string, fence: string): string {
  const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
  if (!marker) return fence;
  if (!fence) return marker[1];
  return marker[1].startsWith(fence) && !marker[2].trim() ? "" : fence;
}

export function problemFigureMarkerLines(lines: readonly string[]): number[] {
  let fence = "";
  const markers: number[] = [];
  for (const [index, line] of lines.entries()) {
    if (!fence && line.trim() === PROBLEM_FIGURE_MARKER) markers.push(index);
    fence = nextFence(line, fence);
  }
  return markers;
}

/** 題名の補足が雛形の改行をまたぐ場合だけ、本文の先頭を補足に移す。 */
export function splitProblemIntroduction(introduction: string, details: readonly string[]) {
  let consumed = 0;
  while (introduction && details[consumed] !== undefined) {
    const line = details[consumed].trim();
    if (
      !line ||
      line === PROBLEM_FIGURE_MARKER ||
      exampleStart.test(line) ||
      condition.test(line) ||
      review.test(line) ||
      /^問(?:\d+\s|題$)/.test(line) ||
      /^(?:[-+*](?:\s|$)|\d+(?:[.)．](?!\d)|、)|#{1,6}(?:\s|$)|\||`{3,}|~{3,})|\|$/.test(line)
    )
      break;
    const { open } = inspectCode(introduction, true);
    const unfinishedEnd =
      /(?:[、,・をの]$|(?<!書き出|見出|な)し$|(?<![ごこ])と$|なら$|(?:宣言|定義)して$)/.test(
        introduction,
      );
    const continuationStart =
      /^(?:を|[がにへとも]、|し、|する[（(。]|ので[、。]|のどれでも|それ以外は|[はがにへでとのも](?=[\s「『"'`（(]))/.test(
        line,
      );
    if (!open && !unfinishedEnd && (/[。！？!?]$/.test(introduction) || !continuationStart)) break;

    const gap =
      /,$/.test(introduction) || (/[A-Za-z0-9]$/.test(introduction) && /^[A-Za-z0-9]/.test(line))
        ? " "
        : "";
    introduction += gap + line;
    consumed++;
  }
  return { introduction, consumed };
}

function authoredMarkdown(lines: readonly string[]): string {
  const output: string[] = [];
  let fence = "";
  let blank = false;
  let end = lines.length;
  while (end > 0 && !lines[end - 1].trim()) end--;
  for (const line of lines.slice(0, end)) {
    if (!fence && !line.trim()) {
      blank = output.length > 0;
      continue;
    }
    const figure = !fence && line.trim() === PROBLEM_FIGURE_MARKER;
    if ((blank || figure) && output.length) output.push("");
    output.push(figure ? PROBLEM_FIGURE_MARKER : line);
    blank = figure;
    fence = nextFence(line, fence);
  }
  return output.join("\n");
}

function backticks(code: string, minimum: number): string {
  const length = Math.max(minimum, ...Array.from(code.matchAll(/`+/g), (run) => run[0].length + 1));
  return "`".repeat(length);
}

function codeFence(code: string): string {
  const fence = backticks(code, 3);
  return fence + "ts\n" + code + "\n" + fence;
}

function readCode(text: string, lines: readonly string[], next: number, indentation = 0) {
  while (
    inspectCode(text).open &&
    lines[next]?.trim() &&
    lines[next].trim() !== PROBLEM_FIGURE_MARKER
  ) {
    const line = lines[next++];
    text += "\n" + line.slice(Math.min(indent(line), indentation));
  }
  return { text, next };
}

function exampleCode(text: string): string {
  const { lastArrow } = inspectCode(text);
  return lastArrow === -1
    ? text
    : text.slice(0, lastArrow).trimEnd() + "\n" + text.slice(lastArrow).trimEnd();
}

function isExampleCode(text: string): boolean {
  const sample = text.trim();
  const { hasArrow, hasJapanese } = inspectCode(sample);
  if (!hasArrow && hasJapanese && sample.endsWith("。")) return false;
  return hasArrow || codeSymbols.test(sample) || !japanese.test(sample);
}

function readExamples(lines: readonly string[], start: number) {
  const blocks: string[] = [];
  const examples: string[] = [];
  const flush = () => {
    if (examples.length) blocks.push("**例**\n\n" + codeFence(examples.splice(0).join("\n\n")));
  };
  const append = (text: string, next: number, indentation = 0) => {
    if (!isExampleCode(text)) {
      flush();
      blocks.push("**例**　" + problemInlineCode(text));
      return next;
    }
    const result = readCode(text, lines, next, indentation);
    examples.push(exampleCode(result.text));
    return result.next;
  };
  let next = start;
  while (lines[next] !== undefined) {
    const line = lines[next];
    const marker = exampleStart.exec(line.trimStart());
    if (!marker) break;
    next++;
    const value = line.trimStart().slice(marker[0].length);
    if (value) next = append(value, next);
    else {
      const firstChild = next;
      while (
        lines[next]?.trim() &&
        lines[next].trim() !== PROBLEM_FIGURE_MARKER &&
        indent(lines[next]) > indent(line)
      ) {
        next = append(lines[next].trimStart(), next + 1, indent(lines[next]));
      }
      if (next === firstChild) {
        flush();
        blocks.push("**例**");
      }
    }
  }
  flush();
  return { blocks, next };
}

function indent(line: string): number {
  return line.length - line.trimStart().length;
}

function inlineListDetail(line: string): string {
  const marker = exampleStart.exec(line);
  if (!marker) {
    const label = condition.exec(line);
    return label ? `**${label[1]}**　${problemInlineCode(label[2])}` : problemInlineCode(line);
  }
  const sample = line.slice(marker[0].length).trim();
  if (!sample) return "**例**";
  const { commas, hasJapanese } = inspectCode(sample);
  const starts = [0, ...commas.map((index) => index + 1)];
  const examples = starts.map((start, index) => sample.slice(start, commas[index]).trim());
  const pairs = examples.map((example) => ({ example, ...inspectCode(example) }));
  if (
    hasJapanese ||
    pairs.some(({ lastArrow, open, mismatched }) => lastArrow < 0 || open || mismatched)
  )
    return "**例**　" + problemInlineCode(sample);

  return (
    "**例**　" +
    pairs
      .map(({ example, lastArrow }) =>
        [example.slice(0, lastArrow).trimEnd(), example.slice(lastArrow + 1).trimStart()]
          .map((value) => {
            if (/^(`+).+\1$/.test(value)) return value;
            const ticks = backticks(value, 1);
            return ticks + value + ticks;
          })
          .join(" → "),
      )
      .join("、")
  );
}

function readList(lines: readonly string[], start: number) {
  const items: string[] = [];
  let next = start;
  while (lines[next] !== undefined) {
    const line = lines[next];
    const labeled = condition.exec(line.trimStart());
    if (labeled) {
      items.push("- **" + labeled[1] + "**　" + problemInlineCode(labeled[2]));
      next++;
      continue;
    }
    const item = listItem.exec(line);
    if (!item) break;
    const [, leading, marker, , content] = item;
    const checkbox = /^\[[ xX]\] /.exec(content)?.[0] ?? "";
    items.push(marker + " " + checkbox + problemInlineCode(content.slice(checkbox.length)));
    next++;
    const firstContinuation = next;
    while (
      lines[next]?.trim() &&
      lines[next].trim() !== PROBLEM_FIGURE_MARKER &&
      indent(lines[next]) > leading.length
    )
      next++;
    const continuation = lines.slice(firstContinuation, next);
    const base = Math.min(...continuation.map(indent));
    let previousWasList = false;
    for (const detail of continuation) {
      const text = detail.slice(base);
      const nestedItem = listItem.test(text);
      if (exampleStart.test(text) || condition.test(text) || (previousWasList && !nestedItem))
        items.push("");
      items.push(" ".repeat(marker.length + 1) + inlineListDetail(text));
      previousWasList = nestedItem;
    }
  }
  return { block: items.join("\n"), next };
}

function signature(line: string) {
  const name = functionName.exec(line)?.[1];
  const declaration = declarationStart.test(line);
  if (!name && !declaration) return;
  const code = inspectCode(line);
  if (code.hasJapanese || code.mismatched) return;
  if (name && (/>\s*\(/.test(line) || /\)\s*:/.test(line) || code.open)) return { name };
  if (declaration) return {};
}

/** 雛形のコメントを、レッスンと管理画面で表示する Markdown に変換する。 */
export function problemCommentMarkdown(details: readonly string[]): string {
  if (details.some((line) => /^(?:#{1,6} |\|.*\|$| {0,3}(?:`{3,}|~{3,}))/.test(line))) {
    return authoredMarkdown(details);
  }

  const blocks: string[] = [];
  const reviews: string[] = [];
  let paragraph = "";
  const flush = () => {
    if (paragraph) blocks.push(problemInlineCode(paragraph));
    paragraph = "";
  };
  let index = 0;
  while (index < details.length) {
    const raw = details[index];
    const line = raw.trim();
    const reminder = review.exec(line);
    const declaration = signature(line);
    if (!line) {
      flush();
      index++;
    } else if (line === PROBLEM_FIGURE_MARKER) {
      flush();
      blocks.push(line);
      index++;
    } else if (exampleStart.test(line)) {
      flush();
      const examples = readExamples(details, index);
      blocks.push(...examples.blocks);
      index = examples.next;
    } else if (condition.test(line) || listItem.test(raw)) {
      flush();
      const list = readList(details, index);
      blocks.push(list.block);
      index = list.next;
    } else if (reminder) {
      flush();
      reviews.push("復習　" + problemInlineCode(reminder[1]));
      index++;
    } else if (declaration) {
      flush();
      const code = readCode(line, details, index + 1);
      if (declaration.name) blocks.push("### `" + declaration.name + "`");
      blocks.push(codeFence(code.text));
      index = code.next;
    } else if (inspectCode(line).hasArrow) {
      flush();
      blocks.push(problemInlineCode(line));
      index++;
    } else {
      if (/[。」）)]$/.test(paragraph)) flush();
      if (/[A-Za-z0-9]$/.test(paragraph) && /^[A-Za-z0-9]/.test(line)) paragraph += " ";
      paragraph += line;
      index++;
    }
  }
  flush();
  return [...blocks, ...reviews].join("\n\n");
}
