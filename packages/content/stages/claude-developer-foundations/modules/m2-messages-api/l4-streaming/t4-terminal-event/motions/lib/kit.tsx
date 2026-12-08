import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";

// 同じ名前は同じ色: 利用者の画面 = 青、Claude・stop_reason = 紫、強調 = ピンク。
export const colors = {
  user: "#2563EB",
  assistant: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  error: RED,
  ok: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';
export { GREEN, RED };

export function progress(time: number, delay = 0, duration = 0.6) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useBeats(beats: MotionProps["beats"], seconds: readonly number[] = []) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  // 短い音声でも文末までに動きを終え、続く term / think 中は完成した絵を保つ。
  return (index: number) => {
    const beat = beats[index];
    const scale = beat
      ? Math.max(1, (seconds[index] ?? 0) / Math.max(0.001, beat.end - beat.start))
      : 1;
    return elapsed(index) * scale;
  };
}

export function useTime() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      aria-hidden="true"
      style={{ background: "white", fontFamily: '"Noto Sans JP", sans-serif' }}
    >
      {children}
    </svg>
  );
}

/** 入るときだけ 0.94 → 1。消えるときは opacity だけを変える。 */
export function Appear({
  x = 0,
  y = 0,
  amount = 1,
  opacity = 1,
  children,
}: {
  x?: number;
  y?: number;
  amount?: number;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`} opacity={amount * opacity}>
      {children}
    </g>
  );
}

export type Point = { x: number; y: number };

/** 両端では静止し、中央で高くなる弧。 */
export function flight(from: Point, to: Point, amount: number, height = 0) {
  const p = amount * amount * (3 - 2 * amount);
  return {
    x: from.x + (to.x - from.x) * p,
    y: from.y + (to.y - from.y) * p - Math.sin(Math.PI * p) * height,
  };
}

export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 6,
}: {
  from: Point;
  to: Point;
  color?: string;
  draw?: number;
  width?: number;
}) {
  if (draw <= 0) return null;
  const end = { x: from.x + (to.x - from.x) * draw, y: from.y + (to.y - from.y) * draw };
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const head = 22;
  const p1 = {
    x: end.x - head * Math.cos(angle - 0.45),
    y: end.y - head * Math.sin(angle - 0.45),
  };
  const p2 = {
    x: end.x - head * Math.cos(angle + 0.45),
    y: end.y - head * Math.sin(angle + 0.45),
  };
  return (
    <g stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <line x1={from.x} y1={from.y} x2={end.x} y2={end.y} />
      <path d={`M ${p1.x} ${p1.y} L ${end.x} ${end.y} L ${p2.x} ${p2.y}`} />
    </g>
  );
}

const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;

export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  font = 28,
  amount = 1,
  opacity = 1,
  mono = false,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  amount?: number;
  opacity?: number;
  mono?: boolean;
}) {
  const w = widthOf(text, font) + 44;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-font * 0.95}
        width={w}
        height={font * 1.9}
        rx={14}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={4}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={mono ? MONO : undefined}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={170} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

export function Cross({
  x,
  y,
  amount = 1,
  size = 18,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
        fill="none"
        stroke={RED}
        strokeWidth={6}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Ring({
  x,
  y,
  amount = 1,
  r = 24,
}: {
  x: number;
  y: number;
  amount?: number;
  r?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={r} fill="none" stroke={GREEN} strokeWidth={6} />
    </Appear>
  );
}

export type ScreenLine = { text: string; n?: number; color?: string };

/** 利用者の画面。文字は n 字ぶんだけ出す。 */
export function Screen({
  x,
  y,
  w = 760,
  h = 300,
  amount = 1,
  title = "注文サポート",
  lines = [],
  note,
  noteColor = colors.ink,
  noteAmount = 1,
  frame = 0,
  font = 34,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  amount?: number;
  title?: string;
  lines?: readonly ScreenLine[];
  note?: string;
  noteColor?: string;
  noteAmount?: number;
  frame?: number;
  font?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={w} height={h} rx={20} fill="white" stroke={colors.user} strokeWidth={5} />
      <path
        d={`M 0 56 L 0 20 A 20 20 0 0 1 20 0 L ${w - 20} 0 A 20 20 0 0 1 ${w} 20 L ${w} 56 Z`}
        fill={colors.user}
      />
      <text x={28} y={39} fontSize={26} fontWeight={600} fill="white">
        {title}
      </text>
      {lines.map((line, i) => {
        const chars = Array.from(line.text);
        const shown = chars.slice(0, Math.floor(line.n ?? chars.length)).join("");
        return (
          <text
            key={line.text}
            x={30}
            y={118 + i * (font * 1.5)}
            fontSize={font}
            fontWeight={500}
            fill={line.color ?? colors.ink}
          >
            {shown}
          </text>
        );
      })}
      {note ? (
        <Appear x={w - 30} y={h - 46} amount={noteAmount}>
          <Chip
            x={-(widthOf(note, 28) + 44) / 2}
            y={0}
            text={note}
            color={noteColor}
            solid
            font={28}
          />
        </Appear>
      ) : null}
      <rect
        x={-8}
        y={-8}
        width={w + 16}
        height={h + 16}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

/** イベントを 1 件ずつ並べる札。 */
export function EventCard({
  x,
  y,
  w = 780,
  label,
  sub,
  color = colors.assistant,
  amount = 1,
  frame = 0,
  dim = 0,
  subColor = colors.ink,
}: {
  x: number;
  y: number;
  w?: number;
  label: string;
  sub?: string;
  color?: string;
  amount?: number;
  frame?: number;
  dim?: number;
  subColor?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={1 - dim * 0.6}>
      <rect width={w} height={84} rx={16} fill={colors.gray} />
      <rect width={14} height={84} rx={7} fill={color} />
      <text x={36} y={54} fontSize={30} fontWeight={700} fontFamily={MONO} fill={color}>
        {label}
      </text>
      {sub ? (
        <text
          x={w - 24}
          y={54}
          textAnchor="end"
          fontSize={28}
          fontWeight={600}
          fontFamily={MONO}
          fill={subColor}
        >
          {sub}
        </text>
      ) : null}
      <rect
        x={-6}
        y={-6}
        width={w + 12}
        height={96}
        rx={20}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

/** 文字の欠片 (text_delta が運ぶ 1 つぶん)。原点は左上。 */
export function Piece({
  x,
  y,
  text,
  amount = 1,
  color = colors.user,
  font = 30,
}: {
  x: number;
  y: number;
  text: string;
  amount?: number;
  color?: string;
  font?: number;
}) {
  const w = widthOf(text, font) + 36;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={w} height={font * 1.8} rx={12} fill="white" stroke={color} strokeWidth={4} />
      <text
        x={w / 2}
        y={font * 1.25}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fill={colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}
export const pieceWidth = (text: string, font = 30) => widthOf(text, font) + 36;

/** 返品の手順の、届く順の欠片。 */
export const PIECES = ["返品の", "手順は、", "まず注文番号を", "確認して、", "申込書を出します。"];

export type Option = { id: string; lines: readonly string[] };

/** 横長の選択肢 3 つ。x=210..1710。 */
export function WideChoices({
  options,
  amounts = [1, 1, 1],
  rejects = [0, 0, 0],
  y0 = 400,
}: {
  options: readonly Option[];
  amounts?: readonly number[];
  /** 選択肢ごとの ✕ の量。答えの選択肢は 0。 */
  rejects?: readonly number[];
  y0?: number;
}) {
  return (
    <g>
      {options.map((o, i) => (
        <Appear
          key={o.id}
          x={960}
          y={y0 + i * 190}
          amount={amounts[i]}
          opacity={1 - (rejects[i] ?? 0) * 0.55}
        >
          <rect x={-750} y={-80} width={1500} height={160} rx={20} fill={colors.gray} />
          <circle cx={-690} r={30} fill={colors.assistant} />
          <text x={-690} y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
            {o.id}
          </text>
          {o.lines.map((line, row) => (
            <text
              key={line}
              x={-630}
              y={12 + (row - (o.lines.length - 1) / 2) * 46}
              fontSize={34}
              fontWeight={600}
              fill={colors.ink}
            >
              {line}
            </text>
          ))}
        </Appear>
      ))}
    </g>
  );
}

export type QuizLine = { text: string; mono?: boolean };

/** 確認の問題。lines[i] は beat i で出し、選択肢は beat lines.length で順に出す。 */
export function QuizScene({
  at,
  lines,
  question,
  options,
}: {
  at: (i: number) => number;
  lines: readonly QuizLine[];
  question: string;
  options: readonly Option[];
}) {
  const ask = lines.length;
  return (
    <Stage>
      {lines.map((l, i) => (
        <Appear key={l.text} x={960} y={150 + i * 78} amount={progress(at(i), 0, 0.45)}>
          <text
            textAnchor="middle"
            fontSize={l.mono ? 36 : 40}
            fontWeight={l.mono ? 600 : 700}
            fontFamily={l.mono ? MONO : undefined}
            fill={l.mono ? colors.assistant : colors.ink}
          >
            {l.text}
          </text>
        </Appear>
      ))}
      <Appear x={960} y={150 + lines.length * 78 + 20} amount={progress(at(ask), 0, 0.45)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.accent}>
          {question}
        </text>
      </Appear>
      <WideChoices
        options={options}
        y0={480}
        amounts={[0, 1, 2].map((i) => progress(at(ask), 0.4 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}

/** 答えの場面。beat 0 で答えに丸、beat 2・3 で残りに ✕。 */
export function AnswerScene({
  at,
  lines,
  question,
  options,
  answer,
  rejectOrder,
}: {
  at: (i: number) => number;
  lines: readonly QuizLine[];
  question: string;
  options: readonly Option[];
  answer: number;
  /** beat 2・3 で ✕ を付ける選択肢の番号。 */
  rejectOrder: readonly [number, number];
}) {
  const rejects = [0, 0, 0];
  rejects[rejectOrder[0]] = progress(at(2), 0.9, 0.3);
  rejects[rejectOrder[1]] = progress(at(3), 0.9, 0.3);
  return (
    <Stage>
      {lines.map((l, i) => (
        <text
          key={l.text}
          x={960}
          y={150 + i * 78}
          textAnchor="middle"
          fontSize={l.mono ? 36 : 40}
          fontWeight={l.mono ? 600 : 700}
          fontFamily={l.mono ? MONO : undefined}
          fill={l.mono ? colors.assistant : colors.ink}
        >
          {l.text}
        </text>
      ))}
      <text
        x={960}
        y={150 + lines.length * 78 + 20}
        textAnchor="middle"
        fontSize={44}
        fontWeight={700}
        fill={colors.accent}
      >
        {question}
      </text>
      <WideChoices options={options} y0={480} rejects={rejects} />
      {options.map((o, i) => (
        <g key={o.id}>
          <Ring
            x={1660}
            y={480 + i * 190}
            r={26}
            amount={i === answer ? progress(at(0), 0.3, 0.4) : 0}
          />
          <Cross x={1660} y={480 + i * 190} amount={rejects[i]} />
        </g>
      ))}
    </Stage>
  );
}

const LINE_A = "返品の手順は、まず注文番号を";
const LINE_B = "確認して、申込書を出します。";
/** 画面に n 字まで出した返品の手順 (1 行 14 字、2 行)。 */
export function typed(n: number): ScreenLine[] {
  return [
    { text: LINE_A, n },
    { text: LINE_B, n: n - Array.from(LINE_A).length },
  ];
}
