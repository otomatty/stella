// フェンスの開始行か。バッククォートのフェンスは、開始行の残りにバッククォートを含められない。
export function fenceOpening(line: string): string | undefined {
  const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
  if (!marker) return undefined;
  return !marker[1].startsWith("`") || !marker[2].includes("`") ? marker[1] : undefined;
}

// 開いたままのコードフェンスを閉じる。後ろの項目がコードブロックに入らないようにする。
export function closeOpenFence(text: string): string {
  let fence: string | undefined;
  for (const line of text.split(/\r\n?|\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker?.[1].startsWith(fence) && !marker[2].trim()) fence = undefined;
      continue;
    }
    fence = fenceOpening(line);
  }
  return fence ? `${text}\n${fence}` : text;
}

function stripFencedCode(text: string): string {
  let fence: string | undefined;
  return text
    .split(/\r\n?|\n/)
    .map((line) => {
      const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line);
      if (fence) {
        if (marker?.[1].startsWith(fence) && !line.slice(marker[0].length).trim()) {
          fence = undefined;
        }
        return " ";
      }
      const opening = fenceOpening(line);
      if (opening) {
        fence = opening;
        return " ";
      }
      return line;
    })
    .join("\n");
}

function stripInlineCode(text: string): string {
  const runs = [...text.matchAll(/`+/g)];
  const nextByLength = new Map<number, number>();
  const closingRuns: (number | undefined)[] = [];
  for (let index = runs.length - 1; index >= 0; index--) {
    const length = runs[index][0].length;
    closingRuns[index] = nextByLength.get(length);
    nextByLength.set(length, index);
  }
  const parts: string[] = [];
  let start = 0;
  for (let index = 0; index < runs.length; index++) {
    const closing = closingRuns[index];
    if (closing === undefined) continue;
    parts.push(text.slice(start, runs[index].index), " ");
    start = runs[closing].index + runs[closing][0].length;
    index = closing;
  }
  parts.push(text.slice(start));
  return parts.join("");
}

function normalizeLabel(label: string): string {
  return label.trim().replace(/\s+/g, " ").toLowerCase();
}

function referenceLabels(paragraphs: string[]): Set<string> {
  const labels = new Set<string>();
  for (const paragraph of paragraphs) {
    for (const line of paragraph.split("\n")) {
      const definition = /^ {0,3}\[((?:[^[\]\\]|\\.)+)\]:/.exec(line);
      if (definition) labels.add(normalizeLabel(definition[1]));
    }
  }
  return labels;
}

// 角かっこの対応とエスケープを 1 回の走査で追い、`[` の位置から対応する `]` の位置への表を返す。
function bracketPairs(prose: string): Map<number, number> {
  const pairs = new Map<number, number>();
  const open: number[] = [];
  for (let index = 0; index < prose.length; index++) {
    const char = prose[index];
    if (char === "\\") index++;
    else if (char === "[") open.push(index);
    else if (char === "]") {
      const start = open.pop();
      if (start !== undefined) pairs.set(start, index);
    }
  }
  return pairs;
}

export function hasMarkdownImage(text: string): boolean {
  if (!text.includes("![")) return false;
  const paragraphs = stripFencedCode(text)
    .split(/\n[ \t]*\n/)
    .map(stripInlineCode);
  const labels = referenceLabels(paragraphs);
  for (const prose of paragraphs) {
    const pairs = bracketPairs(prose);
    const lastParen = prose.lastIndexOf(")");
    const lastBracket = prose.lastIndexOf("]");
    for (let index = 0; index < prose.length; index++) {
      const char = prose[index];
      if (char === "\\") {
        index++;
        continue;
      }
      if (char !== "!" || prose[index + 1] !== "[") continue;
      const close = pairs.get(index + 1);
      if (close === undefined) continue;
      const delimiter = prose[close + 1];
      if (delimiter === "(") {
        if (lastParen >= close + 2) return true;
      } else if (delimiter === "[") {
        if (lastBracket >= close + 2) return true;
      } else if (labels.has(normalizeLabel(prose.slice(index + 2, close)))) {
        return true;
      }
    }
  }
  return false;
}
