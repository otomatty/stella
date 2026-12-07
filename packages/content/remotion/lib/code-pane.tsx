import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import { codePartOffset } from "../../src/scene-code";
import { codeColorsCss } from "../../src/scene-overlays";

hljs.registerLanguage("typescript", typescript);

/**
 * 動くイラスト (motion) の中でコードを見せる枠。
 * `code` の場面のコードの枠と見た目をそろえる (src/scene-code.ts と scripts/lib/scene-code-html.ts):
 * 地 #16161a・角の丸み 12px・内側の余白 28px 24px・文字色 #f4f4f6・JetBrains Mono 400・
 * 行の高さ ceil(文字の大きさ × 1.5)・構文の色は codeColorsCss (highlight.js の分類) をそのまま使う。
 * 絵は時刻 (秒) だけで決まる。
 */
export const CODE_PANE = {
  background: "#16161a",
  text: "#f4f4f6",
  radius: 12,
  paddingX: 24,
  paddingY: 28,
  /** JetBrains Mono の半角 1 字の幅 (文字の大きさに対する比)。 */
  advance: 0.6,
  /** 全角の文字 1 字の幅 (文字の大きさに対する比)。 */
  wide: 1,
  /** 強調していない行の明るさ。 */
  dim: 0.4,
  /** 強調の切り替わりにかける秒数。 */
  fade: 0.3,
  swapFade: 0.2,
  accent: "#E62F9A",
} as const;
const MONO = "'JetBrains Mono', 'Noto Sans JP'";

/** `at` 秒から、`lines` の行だけを明るくする。 */
export type CodeLit = { at: number; lines: number[] };
/** `line` 行 (0 始まり) の `text` (同じ文字列が複数あれば `nth` 番目) に色つきの下線を引く。 */
export type CodeUnderline = {
  line: number;
  text: string;
  color: string;
  nth?: number;
  from: number;
  to?: number;
};
/** `at` 秒に、`line` 行を `to` の文へ置き換える (古い行を消して新しい行を出す)。 */
export type CodeSwap = { line: number; to: string; at: number };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** `at` 秒から `seconds` 秒かけて 0 から 1 へ。 */
export function fadeAt(time: number, at: number, seconds: number = CODE_PANE.fade) {
  return clamp01((time - at) / seconds);
}

function interpolateLine(
  line: number,
  lit: readonly CodeLit[] | undefined,
  time: number,
  initial: number,
  unlit: number,
) {
  let level = initial;
  for (const segment of [...(lit ?? [])].sort((a, b) => a.at - b.at)) {
    const target = segment.lines.includes(line) ? 1 : unlit;
    level += (target - level) * fadeAt(time, segment.at);
  }
  return level;
}

/** 行の明るさ (CODE_PANE.dim 〜 1)。強調の指定が無ければ全行 1。切り替わりは 0.3 秒の補間。 */
export function lineLevel(line: number, lit: readonly CodeLit[] | undefined, time: number) {
  return interpolateLine(line, lit, time, 1, CODE_PANE.dim);
}

/** 行の背景とアクセント線の強調量 (0 〜 1)。最初の強調が始まるまでは全行 0。 */
export function lineGlow(line: number, lit: readonly CodeLit[] | undefined, time: number) {
  return interpolateLine(line, lit, time, 0, 0);
}

/** 行の入れ替え。置き換え前の文と後の文の不透明度。 */
export function swapOpacity(swap: Pick<CodeSwap, "at"> | undefined, time: number) {
  const next = swap ? fadeAt(time, swap.at, CODE_PANE.swapFade) : 0;
  return { previous: 1 - next, next };
}

/** 下線の不透明度。`from` から出て、`to` があればそこで消える。 */
export function underlineOpacity(u: Pick<CodeUnderline, "from" | "to">, time: number) {
  return fadeAt(time, u.from) * (u.to === undefined ? 1 : 1 - fadeAt(time, u.to));
}

/** 行の高さ。`code` の場面と同じ。 */
export const codeLineHeight = (fontSize: number) => Math.ceil(fontSize * 1.5);
/** 枠の高さ。 */
export const codePaneHeight = (lineCount: number, fontSize: number) =>
  lineCount * codeLineHeight(fontSize) + CODE_PANE.paddingY * 2;
/** 半角の行が収まるのに要る枠の幅。 */
export const codePaneWidth = (columns: number, fontSize: number) =>
  Math.ceil(columns * CODE_PANE.advance * fontSize) + CODE_PANE.paddingX * 2;

/** East Asian Wide / Fullwidth の文字か。 */
function isWide(cp: number) {
  return (
    (cp >= 0x1100 && cp <= 0x115f) ||
    (cp >= 0x2e80 && cp <= 0x303e) ||
    (cp >= 0x3041 && cp <= 0x33ff) ||
    (cp >= 0x3400 && cp <= 0x4dbf) ||
    (cp >= 0x4e00 && cp <= 0xa4cf) ||
    (cp >= 0xa960 && cp <= 0xa97f) ||
    (cp >= 0xac00 && cp <= 0xd7a3) ||
    (cp >= 0xf900 && cp <= 0xfaff) ||
    (cp >= 0xfe30 && cp <= 0xfe6f) ||
    (cp >= 0xff00 && cp <= 0xff60) ||
    (cp >= 0xffe0 && cp <= 0xffe6) ||
    (cp >= 0x1f300 && cp <= 0x1f64f) ||
    (cp >= 0x1f900 && cp <= 0x1f9ff) ||
    (cp >= 0x20000 && cp <= 0x3fffd)
  );
}

/** 文字列の幅を、半角 1 字 = 1 として数える。全角の文字は CODE_PANE.wide / CODE_PANE.advance。 */
export function codeCells(text: string): number {
  let cells = 0;
  for (const ch of Array.from(text))
    cells += isWide(ch.codePointAt(0) ?? 0) ? CODE_PANE.wide / CODE_PANE.advance : 1;
  return cells;
}

const syntaxColors = new Map<string, string>(
  [...codeColorsCss.matchAll(/([^{}]+)\{color:(#[0-9a-f]{6})\}/g)].flatMap((m) =>
    m[1].split(",").map((selector) => [selector.trim().slice(1), m[2]] as const),
  ),
);
const entities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#x27;": "'",
};
export type CodeToken = { text: string; color: string; offset: number };

/** highlight.js の出力を、色つきの断片にする。色の無い分類は外側の色を引き継ぐ。 */
export function tokenize(line: string): CodeToken[] {
  const html = hljs.highlight(line, { language: "typescript" }).value;
  const tokens: CodeToken[] = [];
  const stack: string[] = [CODE_PANE.text];
  let offset = 0;
  for (const part of html.split(/(<span class="[^"]*">|<\/span>)/)) {
    const open = part.match(/^<span class="([^"]*)">$/);
    if (open) {
      const color = open[1]
        .split(" ")
        .map((c) => syntaxColors.get(c))
        .find(Boolean);
      stack.push(color ?? stack[stack.length - 1]);
    } else if (part === "</span>") stack.pop();
    else if (part) {
      const text = part.replace(/&(?:amp|lt|gt|quot|#x27);/g, (e) => entities[e]);
      tokens.push({ text, color: stack[stack.length - 1], offset });
      offset += codeCells(text);
    }
  }
  return tokens;
}

function Line({ text, x, centerY, fontSize, opacity }: LineProps) {
  const advance = CODE_PANE.advance * fontSize;
  return (
    <g opacity={opacity}>
      {tokenize(text)
        .filter((t) => t.text.trim())
        .map((t) => {
          const lead = codeCells(t.text.slice(0, t.text.length - t.text.trimStart().length));
          return (
            <text
              key={t.offset}
              x={x + (t.offset + lead) * advance}
              y={centerY}
              dominantBaseline="central"
              fontFamily={MONO}
              fontSize={fontSize}
              fill={t.color}
              style={{ fontVariantLigatures: "none", whiteSpace: "pre" }}
            >
              {t.text.trim()}
            </text>
          );
        })}
    </g>
  );
}
type LineProps = { text: string; x: number; centerY: number; fontSize: number; opacity: number };

export type CodePaneProps = {
  lines: readonly string[];
  /** 枠の左上と幅 (SVG の座標)。高さは行数から決まる (`codePaneHeight`)。 */
  x: number;
  y: number;
  width: number;
  time: number;
  /** 既定 30。`code` の場面の下限と同じ。 */
  fontSize?: number;
  lit?: readonly CodeLit[];
  underlines?: readonly CodeUnderline[];
  swaps?: readonly CodeSwap[];
};

/** SVG の中に置く。1920×1080 の座標でそのまま描く。 */
export function CodePane({
  lines,
  x,
  y,
  width,
  time,
  fontSize = 30,
  lit,
  underlines = [],
  swaps = [],
}: CodePaneProps) {
  const lineHeight = codeLineHeight(fontSize);
  const advance = CODE_PANE.advance * fontSize;
  const left = x + CODE_PANE.paddingX;
  const rowTop = (i: number) => y + CODE_PANE.paddingY + i * lineHeight;
  // 入れ替え後の文は、置き換えが始まったあとの下線・文字の幅に使う。
  const current = (i: number) => {
    const swap = swaps.find((s) => s.line === i);
    return swap && time >= swap.at ? swap.to : lines[i];
  };
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={codePaneHeight(lines.length, fontSize)}
        rx={CODE_PANE.radius}
        fill={CODE_PANE.background}
      />
      {lines.map((text, i) => {
        const level = lineLevel(i, lit, time);
        const glow = lineGlow(i, lit, time);
        const swap = swaps.find((s) => s.line === i);
        const { previous, next } = swapOpacity(swap, time);
        const centerY = rowTop(i) + lineHeight / 2;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: 行の位置が識別子
          <g key={i}>
            <rect
              x={x + 6}
              y={rowTop(i)}
              width={width - 12}
              height={lineHeight}
              fill="#ffffff"
              opacity={0.12 * glow}
            />
            <rect
              x={x}
              y={rowTop(i) + 3}
              width={6}
              height={lineHeight - 6}
              fill={CODE_PANE.accent}
              opacity={glow}
            />
            {swap ? (
              <>
                <Line
                  text={text}
                  x={left}
                  centerY={centerY}
                  fontSize={fontSize}
                  opacity={level * previous}
                />
                <Line
                  text={swap.to}
                  x={left}
                  centerY={centerY}
                  fontSize={fontSize}
                  opacity={level * next}
                />
              </>
            ) : (
              <Line text={text} x={left} centerY={centerY} fontSize={fontSize} opacity={level} />
            )}
          </g>
        );
      })}
      {underlines.map((u) => {
        const source = current(u.line) ?? "";
        const index = codePartOffset(source, u.text, u.nth ?? 1);
        if (index < 0) return null;
        const offset = codeCells(source.slice(0, index));
        return (
          <rect
            key={`${u.line}-${u.text}-${u.nth ?? 1}-${u.color}`}
            x={left + offset * advance}
            y={rowTop(u.line) + lineHeight - 8}
            width={codeCells(u.text) * advance}
            height={5}
            rx={2.5}
            fill={u.color}
            opacity={underlineOpacity(u, time) * lineLevel(u.line, lit, time)}
          />
        );
      })}
    </g>
  );
}
