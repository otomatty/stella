// 場面 4・7 の共通部品 (左にコード、右に図)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// カード (幅 300・高さ 200): 窓口 1 [1090,330,300,200]、窓口 2 [1530,330,300,200]、窓口 (同じ) [1310,380,300,200]。
// 結果の札 [1310,640,300,90] (場面 7 は [1310,710,300,90])。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
const grey = "#DDDDE2";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const cardW = 300;
export const cardH = 200;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export function CompareCanvas({ children }: { children: ReactNode }) {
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

/** 窓口のカード。中は値の名前 ReturnDesk (小さく)。frame が 0 より大きいとピンクの枠で強調する。 */
export function DeskCard({
  x,
  y,
  color,
  p,
  frame = 0,
  label,
}: {
  x: number;
  y: number;
  color: string;
  p: number;
  frame?: number;
  label?: string;
}) {
  return (
    <g style={popGroup(p, x + cardW / 2, y + cardH / 2)}>
      <rect
        x={x - 14}
        y={y - 14}
        width={cardW + 28}
        height={cardH + 28}
        rx={26}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={frame}
      />
      <rect
        x={x}
        y={y}
        width={cardW}
        height={cardH}
        rx={18}
        fill={white}
        stroke={color}
        strokeWidth={8}
      />
      <text
        x={x + cardW / 2}
        y={y + cardH / 2}
        fontSize={32}
        fontFamily={mono}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        ReturnDesk
      </text>
      {label ? (
        <text
          x={x + cardW / 2}
          y={y + cardH + 46}
          fontSize={38}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

/** 小さな札。 */
export function MiniTag({
  x,
  y,
  w,
  h,
  color,
  text,
  p,
  mono: isMono = false,
  size = 40,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  text: string;
  p: number;
  mono?: boolean;
  size?: number;
}) {
  return (
    <g style={popGroup(p, x + w / 2, y + h / 2)}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={white} stroke={color} strokeWidth={5} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 1}
        fontSize={size}
        fontFamily={isMono ? mono : japanese}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        style={isMono ? monoStyle : undefined}
      >
        {text}
      </text>
    </g>
  );
}

/** 結果の札 (false / true)。 */
export function ResultTag({ x, y, text, p }: { x: number; y: number; text: string; p: number }) {
  return (
    <g style={popGroup(p, x + cardW / 2, y + 45)}>
      <rect
        x={x}
        y={y}
        width={cardW}
        height={90}
        rx={16}
        fill={white}
        stroke={grey}
        strokeWidth={5}
      />
      <text
        x={x + cardW / 2}
        y={y + 46}
        fontSize={52}
        fontFamily={mono}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {text}
      </text>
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
