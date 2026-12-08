import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";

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

/** 場面の頭からの秒数。CodePane の `time` に使う。 */
export function useSeconds() {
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

export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

// 色は 3 色まで。安いモデル = 青、強いモデル = 紫、費用 = 橙。強調の枠だけピンク。
export const colors = {
  speed: "#2563EB",
  power: "#8330C7",
  cost: "#C2410C",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  pale: "#F1F1F4",
  ink: "#0E0E10",
  good: "#16A34A",
  bad: "#E5342B",
};

/** 半角を 0.6、全角を 1 として、文字の幅を見積もる。 */
export function textWidth(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

/** 文字を載せた角丸の札。中心が (x, y)。`frame` が 1 のとき、ピンクの枠で囲む。 */
export function Pill({
  x,
  y,
  text,
  font = 28,
  fill = colors.gray,
  color = colors.ink,
  mono = false,
  frame = 0,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  fill?: string;
  color?: string;
  mono?: boolean;
  frame?: number;
  amount?: number;
  opacity?: number;
}) {
  const width = textWidth(text, font) + 40;
  const height = font + 26;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={14} fill={fill} />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={mono ? MONO : undefined}
        fill={color}
      >
        {text}
      </text>
      <rect
        x={-width / 2 - 6}
        y={-height / 2 - 6}
        width={width + 12}
        height={height + 12}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 白地の札。中心が (x, y)。`lines` は 1 行ずつ。`frame` が 1 のとき、ピンクの枠で囲む。 */
export function Card({
  x,
  y,
  w,
  h,
  lines,
  font = 34,
  color = colors.ink,
  fill = colors.pale,
  mono = false,
  frame = 0,
  amount = 1,
  opacity = 1,
  align = "middle",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: readonly string[];
  font?: number;
  color?: string;
  fill?: string;
  mono?: boolean;
  frame?: number;
  amount?: number;
  opacity?: number;
  align?: "middle" | "start";
}) {
  const gap = font * 1.4;
  const tx = align === "middle" ? 0 : -w / 2 + 30;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} />
      {lines.map((line, row) => (
        <text
          key={line}
          x={tx}
          y={font * 0.35 + (row - (lines.length - 1) / 2) * gap}
          textAnchor={align}
          fontSize={font}
          fontWeight={600}
          fontFamily={mono ? MONO : undefined}
          fill={color}
        >
          {line}
        </text>
      ))}
      <rect
        x={-w / 2 - 7}
        y={-h / 2 - 7}
        width={w + 14}
        height={h + 14}
        rx={25}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

/** ○ (good) と ✕ (bad)。中心が (x, y)。 */
export function Mark({
  x,
  y,
  kind,
  amount = 1,
  size = 26,
}: {
  x: number;
  y: number;
  kind: "good" | "bad";
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {kind === "good" ? (
        <circle r={size} fill="none" stroke={colors.good} strokeWidth={7} />
      ) : (
        <path
          d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
          fill="none"
          stroke={colors.bad}
          strokeWidth={7}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

/** 直線の矢印。`draw` が 0 から 1 で線が伸び、矢じりは伸び切ってから出る。 */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  draw = 1,
  color = colors.ink,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  draw?: number;
  color?: string;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (d: number) => `${x2 - 24 * Math.cos(angle - d)} ${y2 - 24 * Math.sin(angle - d)}`;
  return (
    <g opacity={Math.min(1, draw * 6)}>
      <line
        x1={x1}
        y1={y1}
        x2={x1 + (x2 - x1) * draw}
        y2={y1 + (y2 - y1) * draw}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d={`M ${head(0.5)} L ${x2} ${y2} L ${head(-0.5)}`}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={draw > 0.97 ? 1 : 0}
      />
    </g>
  );
}

/** 疑問の印。中心が (x, y)。 */
export function Question({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={44} fill={colors.accent} />
      <text y={18} textAnchor="middle" fontSize={56} fontWeight={700} fill="white">
        ?
      </text>
    </Appear>
  );
}

export type Choice = { id: string; lines: readonly string[]; tag?: string };

/** 問題の選択肢。中心 x=960、1 件の高さ 160、y は 330 から 200 おき。○・✕ は左の外 x=130 に出る。 */
export function ChoiceList({
  choices,
  amounts = [1, 1, 1],
  marks = [0, 0, 0],
  tags = [0, 0, 0],
  dim = [0, 0, 0],
  answer,
}: {
  choices: readonly Choice[];
  amounts?: readonly number[];
  marks?: readonly number[];
  tags?: readonly number[];
  dim?: readonly number[];
  answer: number;
}) {
  return (
    <g>
      {choices.map((c, i) => (
        <Appear
          key={c.id}
          x={960}
          y={350 + i * 210}
          amount={amounts[i]}
          opacity={1 - dim[i] * 0.55}
        >
          <rect x={-760} y={-80} width={1520} height={160} rx={20} fill={colors.pale} />
          <circle cx={-700} r={30} fill={colors.power} />
          <text x={-700} y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
            {c.id}
          </text>
          {c.lines.map((line, row) => (
            <text
              key={line}
              x={-640}
              y={12 + (row - (c.lines.length - 1) / 2) * 50}
              fontSize={36}
              fontWeight={600}
              fill={colors.ink}
            >
              {line}
            </text>
          ))}
          {c.tag ? (
            <g opacity={tags[i]}>
              <text
                x={740}
                y={10}
                textAnchor="end"
                fontSize={28}
                fontWeight={700}
                fill={colors.ink}
              >
                {c.tag}
              </text>
            </g>
          ) : null}
          <Mark x={-830} y={0} kind={i === answer ? "good" : "bad"} amount={marks[i]} />
        </Appear>
      ))}
    </g>
  );
}
