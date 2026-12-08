// 場面 2 の共通部品 (左にコード、右に図)。文と動きの対応は各場面の先頭を参照。
// コードの枠は [24,257,976,446] (10 行、1 行 39px、fontSize 26)。
// 図 上の段: 札 DeskHours [1030,230,260,60]、メソッドの札 [1030,310,780,110]、戻り値のマス [1480,327,300,76]。
// 図 下の段: 札 WeekendHours [1030,560,330,60]、メソッドの札 [1030,640,780,110]、戻り値のマス [1480,657,300,76]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
export const white = "#FFFFFF";
export const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = (p: number) => 1 - (1 - p) ** 3;
export const easeInOut = (p: number) => p ** 2 * (3 - 2 * p);

export const codeLines = [
  "class DeskHours {",
  "  closingHour(): number {",
  "    return 17;",
  "  }",
  "}",
  "class WeekendHours extends DeskHours {",
  "  override closingHour(): number {",
  "    return super.closingHour() + 1;",
  "  }",
  "}",
];
export const codePane = { x: 24, y: 257, width: 976, fontSize: 26 };

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily={japanese}
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

/** 出る要素は 0.94 倍から等倍へのフェードイン (中心 cx, cy)。 */
export function popGroup(p: number, cx: number, cy: number) {
  const s = 0.94 + 0.06 * Math.min(1, p);
  return {
    opacity: Math.min(1, p * 1.5),
    transform: `translate(${cx * (1 - s)}px, ${cy * (1 - s)}px) scale(${s})`,
  };
}

/** 塗りつぶしの名前の札。 */
export function NameTag({
  x,
  y,
  w,
  h = 60,
  color,
  label,
  p,
  fontSize = 32,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  color: string;
  label: string;
  p: number;
  fontSize?: number;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g style={popGroup(p, cx, cy)}>
      <g transform={`rotate(-3 ${cx} ${cy})`}>
        <rect x={x} y={y} width={w} height={h} rx={10} fill={color} />
        <text
          x={cx}
          y={cy + 1}
          fontSize={fontSize}
          fontFamily={mono}
          fontWeight={700}
          fill={white}
          textAnchor="middle"
          dominantBaseline="central"
          style={monoStyle}
        >
          {label}
        </text>
      </g>
    </g>
  );
}

/** 型の札 (白地に枠)。 */
export function TypeTag({
  x,
  y,
  w,
  h = 60,
  color,
  label,
  p,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  color: string;
  label: string;
  p: number;
}) {
  return (
    <g style={popGroup(p, x + w / 2, y + h / 2)}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={white} stroke={color} strokeWidth={5} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 1}
        fontSize={30}
        fontFamily={mono}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

/** 角かっこ付きの配列の枠。focus はピンクの枠の濃さ。 */
export function ArrayFrame({
  x,
  y,
  w,
  h,
  p = 1,
  focus = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  p?: number;
  focus?: number;
}) {
  const bracket = {
    fill: "none",
    stroke: ink,
    strokeWidth: 6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  return (
    <g style={popGroup(p, x + w / 2, y + h / 2)}>
      <rect
        x={x - 12}
        y={y - 12}
        width={w + 24}
        height={h + 24}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
      <rect x={x} y={y} width={w} height={h} rx={22} fill={white} stroke={grey} strokeWidth={6} />
      <path d={`M ${x + 38} ${y + 18} H ${x + 20} V ${y + h - 18} H ${x + 38}`} {...bracket} />
      <path
        d={`M ${x + w - 38} ${y + 18} H ${x + w - 20} V ${y + h - 18} H ${x + w - 38}`}
        {...bracket}
      />
    </g>
  );
}

/** 配列のマス。色つきの縁で、中は文字。sub は小さな添え書き。 */
export function Cell({
  x,
  y,
  w,
  h,
  color,
  label,
  sub,
  p,
  fontSize = 32,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label: string;
  sub?: string;
  p: number;
  fontSize?: number;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g style={popGroup(p, cx, cy)}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={white} stroke={color} strokeWidth={5} />
      <text
        x={cx}
        y={sub ? cy - 14 : cy + 1}
        fontSize={fontSize}
        fontFamily={mono}
        fontWeight={700}
        fill={color}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {label}
      </text>
      {sub ? (
        <text
          x={cx}
          y={cy + 22}
          fontSize={22}
          fontFamily={mono}
          fill="#6B6B76"
          textAnchor="middle"
          dominantBaseline="central"
          style={monoStyle}
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

export function Arrow({
  from,
  to,
  color,
  p,
  width = 6,
}: {
  from: [number, number];
  to: [number, number];
  color: string;
  p: number;
  width?: number;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (turn: number) =>
    `${x2 - 18 * Math.cos(angle + turn)} ${y2 - 18 * Math.sin(angle + turn)}`;
  return (
    <path
      d={`M${x1} ${y1} L${x2} ${y2} M${head(0.45)} L${x2} ${y2} L${head(-0.45)}`}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={p}
    />
  );
}
