import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";

// 名前と色: 答え (text ブロック) = 紫、考える過程 (thinking ブロック) = 青。強調はピンクの枠だけ。
export const colors = {
  input: "#8330C7",
  count: "#2563EB",
  answer: "#8330C7",
  think: "#2563EB",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.5) {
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

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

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
      x={x - 5}
      y={y - 5}
      width={width + 10}
      height={height + 10}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 札。原点は中心。lines は行ごとの文字、mono は識別子の書体。 */
export function Chip({
  x = 0,
  y = 0,
  lines,
  w,
  fill = colors.input,
  color = "white",
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
  focus = 0,
  stroke,
}: {
  x?: number;
  y?: number;
  lines: readonly string[];
  w?: number;
  fill?: string;
  color?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  focus?: number;
  stroke?: string;
}) {
  const step = font * 1.35;
  const width = w ?? Math.max(...lines.map((l) => widthOf(l, font))) + 48;
  const height = lines.length * step + 26;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={16}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 4 : 0}
      />
      {lines.map((line, row) => (
        <text
          key={line}
          x={0}
          y={-height / 2 + 13 + step * row + font * 1.0}
          textAnchor="middle"
          fontFamily={mono ? MONO : undefined}
          fontSize={font}
          fontWeight={600}
          fill={color}
        >
          {line}
        </text>
      ))}
      <Focus
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        radius={20}
        amount={focus}
      />
    </Appear>
  );
}

export function Arrow({
  from,
  to,
  amount = 1,
  color = colors.ink,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  amount?: number;
  color?: string;
}) {
  const x = from.x + (to.x - from.x) * amount;
  const y = from.y + (to.y - from.y) * amount;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const hx = (d: number) => x - Math.cos(angle + d) * 24;
  const hy = (d: number) => y - Math.sin(angle + d) * 24;
  return (
    <g opacity={Math.min(1, amount * 4)} stroke={color} strokeWidth={6} strokeLinecap="round">
      <line x1={from.x} y1={from.y} x2={x} y2={y} />
      <path d={`M ${hx(0.5)} ${hy(0.5)} L ${x} ${y} L ${hx(-0.5)} ${hy(-0.5)}`} fill="none" />
    </g>
  );
}

export function Question({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={44} fill={colors.accent} />
      <text y={22} textAnchor="middle" fontSize={64} fontWeight={700} fill="white">
        ?
      </text>
    </Appear>
  );
}

export type Option = { id: string; lines: readonly string[] };

/** 3 択。x=1240..1840。answer は正解の番号 (0 始まり)。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  answer = 0,
  right = 0,
  rejects = [0, 0, 0],
  top = 330,
  gap = 215,
  h = 180,
}: {
  items: readonly Option[];
  amounts?: readonly number[];
  answer?: number;
  right?: number;
  rejects?: readonly number[];
  top?: number;
  gap?: number;
  h?: number;
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={top + i * gap} amount={amounts[i] ?? 1}>
          <g opacity={i === answer ? 1 : 1 - (rejects[i] ?? 0) * 0.4}>
            <rect x={-300} y={-h / 2} width={600} height={h} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.input} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 40}
                fontSize={27}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === answer ? (
            <Appear x={262} amount={right}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={262} amount={rejects[i] ?? 0}>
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

/** 部品の画像。原点は画像の中心。 */
export function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x - size / 2} y={y - size / 2} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}
