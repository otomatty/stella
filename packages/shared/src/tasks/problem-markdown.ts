export const PROBLEM_FIGURE_MARKER = "（図は Web の問題ページにあります）";

const exampleStart = /^例(?:[:：][ \t　]*|[ \t　]+|$)/;
const condition = /^(条件|引数|入力|出力|戻り値)[:：][ \t　]*(.*)$/;
const listItem = /^([ \t]*)([-*+]|\d{1,9}\.)([ \t]+)(.*)$/;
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

function lessThanIsComparison(text: string, index: number) {
  if (text[index - 1] === " " || text[index + 1] === "=") return true;
  // 数値が来る場合も、型引数の区切りや閉じ括弧が続く数値リテラル型は残す。
  const right = text.slice(index + 1);
  const number = /^\s*[+-]?(?:\d[\w.]*|\.\d+)(?:[+-]\d+)?/.exec(right);
  if (!number) return false;
  const rest = right.slice(number[0].length);
  return !/^\s*(?:>|(?:,|[|&](?![|&])|extends\b)[^→]*?(?<!=)>(?![\w$]))/.test(rest);
}

/** 文字列の中の括弧・矢印と、型や例の区切りを見分ける。 */
function inspectCode(text: string, prose = false) {
  const brackets: string[] = [];
  let quote = "";
  let hasJapanese = false;
  const commas: number[] = [];
  const pipes: number[] = [];
  let lastArrow = -1;
  let firstArrow = -1;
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
    if (char === "|" && brackets.length === 0) pipes.push(i);
    if (char === "→" && text[i - 1] === " " && text[i + 1] === " ") {
      hasArrow = true;
      if (brackets.length === 0) {
        if (firstArrow === -1) firstArrow = i;
        lastArrow = i;
      }
    }
    // 比較演算子と => は型引数の括弧として数えない。
    if (char === "<" && lessThanIsComparison(text, i)) continue;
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
    firstArrow,
    commas,
    pipes,
  };
}

function inlineAscii(span: string, names?: ReadonlySet<string>, tail = ""): string {
  if (/(?:https?:\/\/|www\.)/i.test(span)) return span;
  const value = span.trim().replace(/^\d+\s+(?=[{[])/, "");
  const code = value.replace(/(?<!\?)[.,]+$|,+$/, "");
  const { open, mismatched } = inspectCode(code);
  if (!open && !mismatched && codeSymbols.test(code)) {
    const ticks = backticks(code, 1);
    return span.replace(code, () => ticks + code + ticks);
  }
  if (names) {
    return span.replace(asciiToken, (token, offset: number) => {
      if (token.startsWith('"') || token.startsWith("'")) return token;
      const typeSyntax =
        token === "type" &&
        !span.slice(offset + token.length).trim() &&
        /^(?:で|と\s*`?\|)/.test(tail);
      const known = names.has(token) || /^(?:as[ \t]+const)$/.test(token) || typeSyntax;
      const code = !open && !mismatched && token.replace(codeWord, "`$&`") !== token;
      return known || code ? "`" + token + "`" : token;
    });
  }
  if (open || mismatched) return span;
  return span.replace(codeWord, "`$&`");
}

const asciiToken =
  /"(?:\\.|[^"\\])*(?:"|$)|'(?:\\.|[^'\\])*(?:'|$)|(?<![\w$])(?:as[ \t]+const|[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)(?![\w$])/g;

/** 既存のコードスパンを避け、日本語の文中にあるコード断片を示す。 */
export function problemInlineCode(text: string): string {
  return inlineCode(text);
}

function inlineCode(text: string, names?: ReadonlySet<string>): string {
  return text.replace(
    /(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)|(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[ -_a-~])+|`+/g,
    (span, _ticks, offset: number) =>
      span.startsWith("`")
        ? span
        : inlineAscii(span, names, names ? text.slice(offset + span.length) : ""),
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
      objectHeading(details, consumed) ||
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
  const item = inlineListItem(line, problemInlineCode);
  if (item !== undefined) return item;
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

function inlineListItem(line: string, inline: Inline) {
  const item = listItem.exec(line);
  if (!item) return;
  const [, leading, marker, space, content] = item;
  return leading + marker + space + inlineListContent(content, inline);
}

function inlineListContent(content: string, inline: Inline) {
  const checkbox = /^\[[ xX]\][ \t]+/.exec(content)?.[0] ?? "";
  return checkbox + inline(content.slice(checkbox.length));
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
    items.push(marker + " " + inlineListContent(content, problemInlineCode));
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
  if (details.some((line) => /^ {0,3}(?:#{1,6} |\|.*\|[ \t]*$|`{3,}|~{3,})/.test(line))) {
    return authoredMarkdown(details);
  }
  return structuredComment(details) ?? legacyComment(details);
}

function legacyComment(details: readonly string[]): string {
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

const sectionHeading = /^(\d+\.\s+)?(?:(型|定数)\s+)?([A-Za-z_$][\w$]*)$/;
const classHeading =
  /^(\d+\.\s+)?(抽象クラス|クラス|インターフェース)\s+([A-Za-z_$][\w$]*)((?:<.+>)?(?:\s+extends\s+[A-Za-z_$][\w$]*(?:<.+>)?(?:,\s*[A-Za-z_$][\w$]*)*)?(?:\s+implements\s+[A-Za-z_$][\w$]*(?:<.+>)?(?:,\s*[A-Za-z_$][\w$]*)*)?)$/;
const methodHeading =
  /^(\d+\.\s+)?(上書きするメソッド|abstract メソッド|static メソッド|メソッド|getter|setter)\s+([A-Za-z_$][\w$]*)$/;
const sectionLabel = /^(引数|戻り値|値|型|条件|補足|例)[:：][ \t　]*(.*)$/;
const classLabel = /^(コンストラクタの引数|フィールド)[:：][ \t　]*(.*)$/;
const interfaceLabel = /^(プロパティ|メソッド)[:：][ \t　]*(.*)$/;
const argument =
  /^((?:\.\.\.)?[A-Za-z_$][\w$]*|\{.*?\}|\[.*?\])(\?)?（(.+?)）(?:[ \t　]*※[ \t　]*(.*))?$/;
const member = /^((?:(?:private|protected|readonly|static)\s+)*)(.+?)（(.+?)）(?:\s*※\s*(.*))?$/;
const inheritedConstructor = /^([A-Za-z_$][\w$]*)\s+と同じ$/;
const constructorExample = /^(?:const\s+[A-Za-z_$][\w$]*\s*=\s*)?new\s+[A-Za-z_$][\w$]*\s*\(/;
const unionIntroduction = /^次の(?:どちら|どれ)か$/;
const inferredReturn = /^型注釈は書かない/;
const typeKeywords = new Set(["readonly", "typeof", "keyof", "extends", "infer", "is", "new"]);

type Inline = (text: string) => string;
type Heading = { number: string; kind: string; name: string; heritage: string; level: 2 | 3 };

function isClass(kind: string) {
  return kind === "クラス" || kind === "抽象クラス";
}

function matchSectionLabel(line: string, kind: string) {
  return (
    sectionLabel.exec(line) ??
    (isClass(kind) ? classLabel : kind === "インターフェース" ? interfaceLabel : undefined)?.exec(
      line,
    )
  );
}

function objectHeading(lines: readonly string[], index: number): Heading | undefined {
  const line = lines[index].trimEnd();
  const heading = classHeading.exec(line) ?? methodHeading.exec(line);
  if (!heading) return;
  const [, number = "", kind, name, heritage = ""] = heading;
  // 旧形式にも「クラス Name」の下に説明文だけを置く書き方がある。
  for (const body of lines.slice(index + 1)) {
    if (!body.trim()) continue;
    if (!indent(body)) break;
    if (matchSectionLabel(body.trimStart(), kind)) {
      return {
        number,
        kind,
        name,
        heritage,
        level: isClass(kind) || kind === "インターフェース" ? 2 : 3,
      };
    }
  }
}

function structuredHeading(lines: readonly string[], index: number): Heading | undefined {
  const heading = sectionHeading.exec(lines[index].trimEnd());
  if (!heading) return objectHeading(lines, index);
  const [, number = "", kind = "", name] = heading;
  const section: Heading = { number, kind, name, heritage: "", level: 2 };
  if (kind === "型") return section;
  for (const line of lines.slice(index + 1)) {
    if (!line.trim()) continue;
    if (!indent(line)) break;
    if (/^(引数|戻り値|値|型)[:：]/.test(line.trimStart())) return section;
  }
}

function structuredFields(lines: readonly string[], kind: string) {
  const fields: { label: string; value: string; children: string[] }[] = [];
  const base = Math.min(
    ...lines
      .filter((line) => indent(line) && matchSectionLabel(line.trimStart(), kind))
      .map(indent),
  );
  for (let index = 0; index < lines.length; ) {
    const raw = lines[index++];
    const line = raw.trim();
    const field = indent(raw) === base ? matchSectionLabel(line, kind) : null;
    if (!field) {
      const start = index;
      if (listItem.test(raw)) {
        while (
          lines[index]?.trim() &&
          indent(lines[index]) > indent(raw) &&
          lines[index].trim() !== PROBLEM_FIGURE_MARKER &&
          !review.test(lines[index].trim())
        ) {
          index++;
        }
      }
      fields.push({ label: "", value: raw, children: lines.slice(start, index) });
      continue;
    }
    const start = index;
    while (
      index < lines.length &&
      (!lines[index].trim() || indent(lines[index]) > base) &&
      lines[index].trim() !== PROBLEM_FIGURE_MARKER &&
      !review.test(lines[index].trim())
    ) {
      index++;
    }
    const children = lines.slice(start, index);
    while (children.length && !children.at(-1)?.trim()) children.pop();
    fields.push({ label: field[1], value: field[2], children });
  }
  return fields;
}

function returnType(value: string, children: readonly string[]) {
  if (unionIntroduction.test(value)) {
    const alternatives: string[] = [];
    let index = 0;
    while (index < children.length) {
      if (!children[index].trim()) {
        index++;
        continue;
      }
      if (!children[index].trimStart().startsWith("{")) break;
      const base = indent(children[index]);
      let type = children[index].trim();
      let next = index + 1;
      while (next < children.length && inspectCode(type).open) {
        const line = children[next++];
        if (line.trim()) type += "\n" + line.slice(Math.min(base, indent(line)));
      }
      const { open, mismatched } = inspectCode(type);
      if (open || mismatched || !type.trimEnd().endsWith("}")) break;
      alternatives.push(type.trimEnd());
      index = next;
    }
    if (alternatives.length)
      return { type: alternatives.join(" | "), notes: children.slice(index) };
  }
  if (inferredReturn.test(value) || inspectCode(value).hasJapanese) {
    const base = Math.min(...children.filter((line) => line.trim()).map(indent));
    return {
      type: "",
      notes: [Number.isFinite(base) ? " ".repeat(base) + value : value, ...children],
    };
  }
  return { type: value, notes: children };
}

function call(name: string, args: readonly string[], suffix = ""): string {
  const oneLine = `${name}(${args.join(", ")})${suffix}`;
  if (!oneLine.includes("\n") && oneLine.length <= 80) return oneLine;
  if (!args.length) return `${name}()${suffix}`;
  return `${name}(\n${args.map((value) => value.replace(/^(?=.)/gm, "  ")).join(",\n")}\n)${suffix}`;
}

function functionDeclaration(name: string, args: readonly string[], type: string): string {
  if (!type) return call(name, args);
  const suffix = ": " + type;
  const declaration = call(name, args, suffix);
  if (declaration.split("\n").every((line) => line.length <= 80)) return declaration;
  const { pipes } = inspectCode(type);
  if (!pipes.length) return declaration;
  const alternatives = [0, ...pipes.map((pipe) => pipe + 1)].map((start, index) =>
    type.slice(start, pipes[index]).trim(),
  );
  return (
    declaration.slice(0, -suffix.length) +
    ":\n" +
    alternatives.map((part) => "  | " + part).join("\n")
  );
}

function arrowPair(text: string): [string, string] | undefined {
  const { firstArrow } = inspectCode(text, true);
  if (firstArrow > 0) return [text.slice(0, firstArrow).trim(), text.slice(firstArrow + 1).trim()];
}

function tableCell(text: string, inline: Inline) {
  if (/^-?\d+(?:\.\d+)?$/.test(text)) return "`" + text + "`";
  return inline(text).replace(/\\*\|/g, (pipe) =>
    pipe.length % 2 === 1 ? pipe.slice(0, -1) + "\\|" : pipe,
  );
}

function labeledNotes(
  lines: readonly string[],
  columns: readonly [string, string],
  inline: Inline,
  label = "",
): string[] {
  const blocks: string[] = [];
  const entries = lines.map((line) => line.trim()).filter(Boolean);
  let index = 0;
  while (index < entries.length) {
    const pair = arrowPair(entries[index]);
    if (pair) {
      const rows = [`| ${columns[0]} | ${columns[1]} |`, "| --- | --- |"];
      for (
        let row: [string, string] | undefined = pair;
        row;
        row = arrowPair(entries[index] ?? "")
      ) {
        rows.push(`| ${tableCell(row[0], inline)} | ${tableCell(row[1], inline)} |`);
        index++;
      }
      blocks.push(rows.join("\n"));
    } else {
      const start = index++;
      while (index < entries.length && !arrowPair(entries[index])) index++;
      const prose = entries.slice(start, index).map(inline);
      if (label) {
        blocks.push("**" + label + "**");
        blocks.push(prose.length === 1 ? prose[0] : prose.map((line) => "- " + line).join("\n"));
      } else {
        blocks.push(...prose);
      }
    }
  }
  return blocks;
}

function nestedNotes(
  lines: readonly string[],
  inline: Inline,
  columnsFor: (lines: readonly string[]) => readonly [string, string],
  nestedColumnsFor = columnsFor,
  label = "",
): string[] {
  const entries = lines.filter((line) => line.trim());
  const base = Math.min(...entries.map(indent));
  const blocks: string[] = [];
  let start = 0;
  let index = 0;
  const flush = () => {
    const chunk = entries.slice(start, index);
    blocks.push(...labeledNotes(chunk, columnsFor(chunk), inline, label));
  };
  while (index < entries.length) {
    if (indent(entries[index]) === base) {
      index++;
      continue;
    }
    flush();
    const parent = index > start && arrowPair(entries[index - 1].trim());
    if (parent) blocks.push("**" + inline(parent[0]) + "**");
    const child = index++;
    while (index < entries.length && indent(entries[index]) > base) index++;
    blocks.push(...nestedNotes(entries.slice(child, index), inline, nestedColumnsFor));
    start = index;
  }
  flush();
  return blocks;
}

function dedent(lines: readonly string[]) {
  const base = Math.min(...lines.filter((line) => line.trim()).map(indent));
  return lines.map((line) => line.slice(base));
}

type Parameter = { name: string; optional: boolean };

function isExampleResult(line: string) {
  return /^結果[:：]/.test(line.trimStart());
}

function longExample(name: string, parameters: readonly Parameter[], lines: readonly string[]) {
  const fields: { key: string; lines: string[] }[] = [];
  for (const line of lines) {
    const field = /^([A-Za-z_$][\w$]*|結果)[:：][ \t　]*(.*)$/.exec(line);
    const current = fields.at(-1);
    if (field) fields.push({ key: field[1], lines: [field[2]] });
    else if (
      current &&
      (!line.trim() || indent(line) || inspectCode(current.lines.join("\n")).open)
    ) {
      current.lines.push(line);
    } else return;
  }
  const result = fields.pop();
  if (
    result?.key !== "結果" ||
    fields.some(({ key }, index) => key !== parameters[index]?.name) ||
    parameters.slice(fields.length).some(({ optional }) => !optional)
  )
    return;
  const fieldValue = ({ lines: [first, ...rest] }: { lines: string[] }) =>
    (first ? [first, ...rest] : dedent(rest)).join("\n").trimEnd();
  const values = fields.map(fieldValue);
  if (values.some((value) => !value.trim()) || !fieldValue(result).trim()) return;
  return call(name, values) + "\n→ " + fieldValue(result);
}

function identifiers(type: string) {
  return Array.from(type.matchAll(asciiToken), ([token]) => token).filter(
    (token) => /^[A-Za-z_$]/.test(token) && !typeKeywords.has(token),
  );
}

function withoutStrings(text: string) {
  return text.replace(asciiToken, (token) => (/^["']/.test(token) ? "" : token));
}

function returnColumns(type: string, lines: readonly string[]): [string, string] {
  const properties = new Set(
    Array.from(
      withoutStrings(type).matchAll(/[{;,]\s*(?:readonly\s+)?([A-Za-z_$][\w$]*)\??\s*:/g),
      ([, property]) => property,
    ),
  );
  // 名前付きの型の定義はコメントにないこともある。その場合は名前だけの左欄を項目として扱う。
  const namedType = /^[A-Z][\w$]*(?:\b|$)/.test(type);
  const keys = lines.flatMap((line) => arrowPair(line.trim())?.[0] ?? []);
  return keys.length &&
    keys.every((key) => properties.has(key) || (namedType && /^[A-Za-z_$][\w$]*$/.test(key)))
    ? ["返す項目", "中身"]
    : ["場合", "返す値"];
}

function readArgument(value: string) {
  const match = argument.exec(value);
  if (!match) return;
  const [, name, optional, type, note = ""] = match;
  return { name, optional: optional === "?", type, note };
}

function renderArgument(arg: NonNullable<ReturnType<typeof readArgument>>) {
  return `${arg.name}${arg.optional ? "?" : ""}: ${arg.type}`;
}

function appendNotes(
  entries: readonly { name: string; note: string }[],
  inline: Inline,
  blocks: string[],
) {
  const notes = entries.flatMap(({ name, note }) =>
    note ? [`- \`${name}\`: ${inline(note)}`] : [],
  );
  if (notes.length) blocks.push(notes.join("\n"));
}

function readMember(label: string, value: string) {
  if (label === "メソッド") {
    const [declaration, note = ""] = value.split(/\s*※\s*/, 2);
    const name = functionName.exec(declaration)?.[1];
    if (name) return { name, declaration: declaration.trimEnd().replace(/;$/, ""), note };
  }
  if (label === "フィールド" || label === "プロパティ") {
    const match = member.exec(value);
    if (!match) return;
    const [, modifiers, name, type, note = ""] = match;
    const declaration = `${modifiers}${name}: ${type}`;
    const field = /^[A-Za-z_$][\w$]*$/.test(name)
      ? `\`${declaration}\``
      : `${modifiers}${name}（\`${type}\`）`;
    return { name, declaration, field, note };
  }
}

const methodPrefixes = new Map([
  ["getter", "get "],
  ["setter", "set "],
  ["static メソッド", "static "],
  ["abstract メソッド", "abstract "],
]);

function renderStructuredSection(
  heading: Heading,
  fields: ReturnType<typeof structuredFields>,
  inline: Inline,
  prose: (line: string) => void,
  blocks: string[],
  hasClassSections: boolean,
  className: string | undefined,
) {
  const { number, kind, name, heritage, level } = heading;
  blocks.push(`${"#".repeat(level)} ${number}${kind ? kind + " " : ""}\`${name}${heritage}\``);
  const argLabel = isClass(kind) ? "コンストラクタの引数" : "引数";
  const parameters = fields.filter(({ label }) => label === argLabel);
  const args = parameters.flatMap(({ value }) => readArgument(value) ?? []);
  const returns = fields.find((field) => field.label === "戻り値");
  const result = returns && returnType(returns.value, returns.children);
  const callable = !kind || level === 3;
  if (callable && (parameters.length || result || level === 3)) {
    blocks.push(
      codeFence(
        functionDeclaration(
          (methodPrefixes.get(kind) ?? "") + name,
          args.map(renderArgument),
          kind === "setter" ? "" : (result?.type ?? ""),
        ),
      ),
    );
    appendNotes(args, inline, blocks);
  }
  if (isClass(kind)) {
    if (args.length || parameters.some(({ value }) => value === "なし")) {
      blocks.push(codeFence(call("new " + name, args.map(renderArgument))));
      appendNotes(args, inline, blocks);
    }
    const members = fields.flatMap(({ label, value }) => {
      const field = label === "フィールド" ? readMember(label, value) : undefined;
      return field?.field ? [`- ${field.field}${field.note ? ": " + inline(field.note) : ""}`] : [];
    });
    if (members.length) blocks.push("**フィールド**", members.join("\n"));
  }
  if (kind === "インターフェース") {
    const members = fields.flatMap(({ label, value }) => readMember(label, value) ?? []);
    const declarations = members.map(({ declaration }) => `  ${declaration};`);
    blocks.push(codeFence([`interface ${name}${heritage} {`, ...declarations, "}"].join("\n")));
    appendNotes(members, inline, blocks);
  }

  let hasExamples = false;
  let typeNotes: string[] = [];
  const flushTypeNotes = () => {
    blocks.push(
      ...nestedNotes(
        typeNotes,
        inline,
        () => ["場合", "プロパティ"],
        (lines) => returnColumns("", lines),
      ),
    );
    typeNotes = [];
  };
  for (const field of fields) {
    const { label, value, children } = field;
    const line = value.trim();
    if (
      kind === "型" &&
      !label &&
      line &&
      line !== PROBLEM_FIGURE_MARKER &&
      !review.test(line) &&
      !listItem.test(value)
    ) {
      typeNotes.push(value);
      continue;
    }
    flushTypeNotes();
    switch (label) {
      case "引数":
        if (!callable || (value !== "なし" && !argument.test(value))) {
          blocks.push("**引数**" + (value ? "　" + inline(value) : ""));
        }
        children.forEach(prose);
        break;
      case "コンストラクタの引数": {
        const inherited = inheritedConstructor.exec(value);
        if (inherited) blocks.push(`**${label}**　\`${inherited[1]}\` と同じ`);
        else if (value !== "なし" && !argument.test(value))
          blocks.push(`**${label}**　${inline(value)}`);
        children.forEach(prose);
        break;
      }
      case "フィールド":
      case "プロパティ":
      case "メソッド":
        if (!readMember(label, value)) blocks.push(`**${label}**　${inline(value)}`);
        children.forEach(prose);
        break;
      case "戻り値": {
        const notes =
          callable && field === returns && result ? result.notes : [value, ...dedent(children)];
        if (notes.some((line) => line.trim()) || !value) {
          const columnsFor = (lines: readonly string[]) => returnColumns(result?.type ?? "", lines);
          blocks.push(...nestedNotes(notes, inline, columnsFor, columnsFor, "戻り値"));
        }
        break;
      }
      case "値":
      case "型": {
        const code = value ? [value, ...dedent(children)].join("\n") : dedent(children).join("\n");
        if (label === "値" && !value && children.some((line) => arrowPair(line.trim()))) {
          blocks.push(...labeledNotes(children, ["名前", "値"], inline, label));
        } else {
          blocks.push("**" + label + "**");
          if (code) blocks.push(codeFence(code));
        }
        break;
      }
      case "条件":
      case "補足": {
        blocks.push("**" + label + "**");
        const items = [value, ...children].map((line) => line.trim()).filter(Boolean);
        if (items.length)
          blocks.push(
            items
              .map((item) => "- " + inlineListContent(listItem.exec(item)?.[4] ?? item, inline))
              .join("\n"),
          );
        break;
      }
      case "例": {
        if (!hasExamples) blocks.push("**例**");
        hasExamples = true;
        if (value) {
          const sample = [value, ...dedent(children)].join("\n");
          const { lastArrow, hasJapanese } = inspectCode(sample);
          if (lastArrow === -1 && hasJapanese) {
            blocks.push(inline(value));
            children.forEach(prose);
          } else {
            blocks.push(codeFence(exampleCode(sample)));
          }
        } else {
          const lines = dedent(children);
          const sample = lines.join("\n");
          const hasResultField = lines.some(isExampleResult);
          if (level === 3 && hasResultField) {
            const code =
              kind === "static メソッド" && className
                ? longExample(className + "." + name, args, lines)
                : undefined;
            blocks.push(codeFence(code ?? sample));
            break;
          }
          const code =
            level === 2 && longExample(isClass(kind) ? "new " + name : name, args, lines);
          if (code) blocks.push(codeFence(code));
          else if (lines.length) {
            // 改行直後の矢印も区切りとして調べ、表示には元の改行と字下げを使う。
            const hasCallResult = inspectCode(sample.replaceAll("\n→ ", "\n → ")).firstArrow >= 0;
            const startsWithConstructor = hasClassSections && constructorExample.test(sample);
            blocks.push(
              (hasCallResult || startsWithConstructor) && !hasResultField
                ? codeFence(sample)
                : sample,
            );
          }
        }
        break;
      }
      default:
        if (listItem.test(value)) {
          const [item, ...continuation] = dedent([value, ...children]);
          blocks.push(
            [item, ...continuation]
              .map((raw) => inlineListItem(raw, inline) ?? inline(raw))
              .join("\n"),
          );
        } else {
          prose(value);
        }
    }
  }
  flushTypeNotes();
}

function structuredComment(lines: readonly string[]): string | undefined {
  const sections: { heading: Heading; index: number; className: string | undefined }[] = [];
  let className: string | undefined;
  for (const index of lines.keys()) {
    const heading = structuredHeading(lines, index);
    if (!heading) continue;
    if (heading.level === 2) className = isClass(heading.kind) ? heading.name : undefined;
    if (heading.level === 3 && !className) {
      // クラス見出しがなくても、引数と結果を並べた例はそのまま表示する。
      const end = lines.findIndex((line, i) => i > index && line.trim() && !indent(line));
      const fields = structuredFields(
        lines.slice(index + 1, end < 0 ? undefined : end),
        heading.kind,
      );
      if (
        !fields.some(
          ({ label, value, children }) =>
            label === "例" && !value && children.some(isExampleResult),
        )
      )
        continue;
    }
    sections.push({ heading, index, className });
  }
  if (!sections.length) return;
  const parsed = sections.map(({ heading, index, className }, position) => ({
    heading,
    className,
    fields: structuredFields(lines.slice(index + 1, sections[position + 1]?.index), heading.kind),
  }));
  const names = new Set(["export", "satisfies", "typeof", "enum", "readonly", "switch", "case"]);
  const hasClassSections = parsed.some(({ heading }) => isClass(heading.kind));
  if (hasClassSections) {
    for (const keyword of [
      "private",
      "protected",
      "static",
      "constructor",
      "abstract",
      "override",
    ]) {
      names.add(keyword);
    }
  }
  const introduction = lines.slice(0, sections[0].index);
  for (const line of introduction.map(withoutStrings)) {
    for (const [, type, constant, discriminant] of line.matchAll(
      /(?<![\w$])([A-Za-z_$][\w$]*)\s+型|定数\s+([A-Za-z_$][\w$]*)|（([A-Za-z_$][\w$]*)\s+で[^）]*を見分ける）/g,
    )) {
      names.add(type ?? constant ?? discriminant);
    }
  }
  for (const { heading, fields } of parsed) {
    names.add(heading.name);
    for (const token of identifiers(heading.heritage)) {
      if (token !== "implements") names.add(token);
    }
    for (const { label, value, children } of fields) {
      const arg =
        label === "引数" || label === "コンストラクタの引数" ? readArgument(value) : undefined;
      if (arg) {
        names.add(arg.name);
        for (const token of identifiers(arg.name)) names.add(token);
        for (const token of identifiers(arg.type)) names.add(token);
      }
      const member = readMember(label, value);
      if (member) names.add(member.name);
      const inherited = label === "コンストラクタの引数" && inheritedConstructor.exec(value);
      if (inherited) names.add(inherited[1]);
      if (label === "戻り値" || label === "型") {
        const type =
          label === "戻り値" ? returnType(value, children).type : [value, ...children].join("\n");
        for (const token of identifiers(type)) names.add(token);
      }
      for (const line of [value, ...children]) {
        const pair = arrowPair(line.trim());
        const discriminant =
          pair && /^([A-Za-z_$][\w$]*)\s+が\s+(?:["']|true(?![\w$])|false(?![\w$]))/.exec(pair[0]);
        if (discriminant) names.add(discriminant[1]);
        if (label === "値") {
          if (pair && /^[A-Za-z_$][\w$]*$/.test(pair[0])) names.add(pair[0]);
          for (const [, key] of withoutStrings(pair?.[1] ?? line).matchAll(
            /[{,]\s*([A-Za-z_$][\w$]*)\s*:/g,
          )) {
            names.add(key);
          }
        }
      }
      if (!label && heading.kind === "型") {
        const description = withoutStrings(value.trim());
        const discriminant = /^([A-Za-z_$][\w$]*)\s+(?:が|は)\s/.exec(description);
        if (discriminant) names.add(discriminant[1]);
        for (const [, property, type] of description.matchAll(/([A-Za-z_$][\w$]*)（([^）]+)）/g)) {
          names.add(property);
          for (const token of identifiers(type)) names.add(token);
        }
      }
    }
  }

  const inline: Inline = (text) => inlineCode(text, names);
  const blocks: string[] = [];
  const reviews: string[] = [];
  const prose = (raw: string) => {
    const line = raw.trim();
    const reminder = review.exec(line);
    if (reminder) reviews.push("復習　" + inline(reminder[1]));
    else if (line === PROBLEM_FIGURE_MARKER) blocks.push(line);
    else if (line) blocks.push(inline(line));
  };
  introduction.forEach(prose);
  for (const { heading, fields, className } of parsed) {
    renderStructuredSection(heading, fields, inline, prose, blocks, hasClassSections, className);
  }
  return [...blocks, ...reviews].join("\n\n");
}
