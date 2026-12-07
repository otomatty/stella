import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import robot from "../../assets/art/robot.png";

// 名前と色の対応は動画 1 本で 2〜3 色。強調はピンクの枠だけ。
export const colors = {
  skill: "#8330C7",
  mcp: "#2563EB",
  other: "#5C5C66",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  muted: "#5C5C66",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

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
  return (index: number) => {
    const beat = beats[index];
    const scale = beat
      ? Math.max(1, (seconds[index] ?? 0) / Math.max(0.001, beat.end - beat.start))
      : 1;
    return elapsed(index) * scale;
  };
}

/** 絵を決める時刻 (秒)。コードの枠の強調や下線に渡す。 */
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

export function Robot({
  x,
  y,
  size = 380,
  amount = 1,
}: {
  x: number;
  y: number;
  size?: number;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
        <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
    </Appear>
  );
}

/** 札。原点は中心。lines は中央ぞろえ。 */
export function Card({
  x,
  y,
  w,
  h,
  lines,
  fill = colors.soft,
  stroke,
  color = colors.ink,
  font = 30,
  mono = false,
  amount = 1,
  opacity = 1,
  dashed = false,
  weight = 600,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: readonly string[];
  fill?: string;
  stroke?: string;
  color?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  dashed?: boolean;
  weight?: number;
}) {
  const gap = font * 1.4;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill={fill}
        stroke={stroke ?? "none"}
        strokeWidth={stroke ? 5 : 0}
        strokeDasharray={dashed ? "12 10" : undefined}
      />
      {lines.map((line, i) => (
        <text
          key={line}
          y={font * 0.36 + (i - (lines.length - 1) / 2) * gap}
          textAnchor="middle"
          fontFamily={mono ? MONO : undefined}
          fontSize={font}
          fontWeight={weight}
          fill={color}
        >
          {line}
        </text>
      ))}
    </Appear>
  );
}

/** ピンクの強調の枠。 */
export function Focus({
  x,
  y,
  w,
  h,
  amount,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount: number;
}) {
  return (
    <rect
      x={x - w / 2 - 6}
      y={y - h / 2 - 6}
      width={w + 12}
      height={h + 12}
      rx={22}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 矢印。amount で端から伸びる。 */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  amount = 1,
  color = colors.muted,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  amount?: number;
  color?: string;
}) {
  const ex = x1 + (x2 - x1) * amount;
  const ey = y1 + (y2 - y1) * amount;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 20;
  const p = (a: number) => `${ex - head * Math.cos(angle + a)} ${ey - head * Math.sin(angle + a)}`;
  return (
    <g opacity={amount > 0 ? 1 : 0}>
      <path
        d={`M ${x1} ${y1} L ${ex} ${ey}`}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d={`M ${p(0.45)} L ${ex} ${ey} L ${p(-0.45)}`}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={amount > 0.85 ? 1 : 0}
      />
    </g>
  );
}

export function Cross({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d="M -18 -18 L 18 18 M 18 -18 L -18 18"
        fill="none"
        stroke={RED}
        strokeWidth={6}
        strokeLinecap="round"
      />
    </Appear>
  );
}

/** やりたいことの場所。ピンクの破線の枠と ?。 */
export function Ask({
  x,
  y,
  w,
  h,
  amount,
  mark = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount: number;
  mark?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        strokeDasharray="12 10"
      />
      <text
        y={h * 0.18}
        textAnchor="middle"
        fontSize={Math.min(84, h * 0.7)}
        fontWeight={700}
        fill={colors.accent}
        opacity={mark}
      >
        ?
      </text>
    </Appear>
  );
}

/** 小さな見出し (図の上の名前)。 */
export function Label({
  x,
  y,
  text,
  color = colors.muted,
  font = 26,
  amount = 1,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  font?: number;
  amount?: number;
  anchor?: "middle" | "start";
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor={anchor} fontSize={font} fontWeight={600} fill={color}>
        {text}
      </text>
    </Appear>
  );
}

export type Choice = { id: string; lines: readonly string[] };

// 選択肢は x=1240..1840。本文は x=1332 から。○・✕ は x=1790..1830。
export function Choices({
  items,
  correct,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
}: {
  items: readonly Choice[];
  correct: number;
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === correct ? 1 : 1 - (rejects[i] ?? 0) * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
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
          {i === correct ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Cross x={270} y={0} amount={rejects[i] ?? 0} />
          )}
        </Appear>
      ))}
    </g>
  );
}
