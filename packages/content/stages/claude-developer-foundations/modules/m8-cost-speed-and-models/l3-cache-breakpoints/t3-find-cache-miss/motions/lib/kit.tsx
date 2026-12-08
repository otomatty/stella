import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";

// 名前と色の対応は動画 1 本で 2 色。毎回変わる値 (時刻・受付 ID) = violet、指示 = blue。強調はピンクの枠、区切りは黒、読み込みは緑。
export const colors = {
  violet: "#8330C7",
  blue: "#2563EB",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  green: GREEN,
  red: RED,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

export function progress(time: number, delay = 0, duration = 0.6) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useBeats(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number) => elapsed(index);
}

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

/** 位置は動かさず、不透明度だけを変える。 */
export function Fade({ amount = 1, children }: { amount?: number; children: ReactNode }) {
  return <g opacity={amount}>{children}</g>;
}

/** ピンクの強調枠。 */
export function Focus({
  x,
  y,
  width,
  height,
  amount,
  radius = 14,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  amount: number;
  radius?: number;
}) {
  return (
    <rect
      x={x - 6}
      y={y - 6}
      width={width + 12}
      height={height + 12}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 札。原点は札の中心。 */
export function Chip({
  x,
  y,
  text,
  fill = "white",
  color = colors.ink,
  stroke = colors.ink,
  font = 28,
  pad = 24,
  h = 48,
  amount = 1,
  opacity = 1,
  mono = false,
  dashed = false,
}: {
  x: number;
  y: number;
  text: string;
  fill?: string;
  color?: string;
  stroke?: string;
  font?: number;
  pad?: number;
  h?: number;
  amount?: number;
  opacity?: number;
  mono?: boolean;
  dashed?: boolean;
}) {
  const w = widthOf(text, font) + pad * 2;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={fill}
        stroke={stroke}
        strokeWidth={3}
        strokeDasharray={dashed ? "8 6" : undefined}
      />
      <text
        y={font * 0.36}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fill={color}
        fontFamily={mono ? MONO : undefined}
      >
        {text}
      </text>
    </Appear>
  );
}

/** 疑問の印。 */
export function Question({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={28} fill="white" stroke={colors.accent} strokeWidth={5} />
      <text y={12} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

export type Choice = { id: string; lines: string[] };

// x=1240..1840。本文は x=1332 から。○・✕ は x=1790..1830。
export function Choices({
  items,
  answerIndex,
  amounts = [1, 1, 1],
  answer = 0,
  reject = [0, 0, 0],
}: {
  items: readonly Choice[];
  answerIndex: number;
  amounts?: readonly number[];
  answer?: number;
  reject?: readonly number[];
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === answerIndex ? 1 : 1 - reject[i] * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.soft} />
            <circle cx={-252} r={25} fill={colors.ink} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 42}
                fontSize={28}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === answerIndex ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={reject[i]}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={RED}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}
