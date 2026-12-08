// 場面 1・2 の共通部品 (色・位置の道具・札・値のマス・大きな枠)。文と動きの対応は各場面の先頭を参照。
// 場面 2 の図 (右半分、x 1030 以降) の文末の主な矩形 [x, y, 幅, 高さ]
// 灰の枠「OverdueNotice の中」[1030,250,530,410]、見出し (x 1060, y 282)。
// 小さな札「private」[1070,322,150,38]、青の札 overdueDays [1070,368,290,70]、青のマス「3」[1385,358,110,90]。
// 小さな札「public」[1390,494,150,38]、紫の札 needsReminder() [1390,538,370,70] (枠の右の辺 x=1560 をまたぐ)。
// 受付の見出し [1640,300,160,50]、マス「?」[1640,370,160,90]。

import type { CSSProperties, ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
export const white = "#FFFFFF";
export const monoStyle = { fontVariantLigatures: "none" } as const;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type Rect = { x: number; y: number; width: number; height: number };

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

export const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

/** 出る要素は 0.94 倍から等倍へのフェードイン (div 用)。 */
export function pop(p: number): CSSProperties {
  return { opacity: Math.min(1, p * 1.5), transform: `scale(${0.94 + 0.06 * Math.min(1, p)})` };
}

export function appear(x: number, y: number, progress: number) {
  return `translate(${x} ${y}) scale(${0.94 + 0.06 * progress}) translate(${-x} ${-y})`;
}

export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function useBeatProgress(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number, duration = 0.45, delay = 0) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 1.2) : 1;
    return interpolate(elapsed(index), [delay * pace, (delay + duration) * pace], [0, 1], clamp);
  };
}

/** from 秒から to 秒までのあいだ 1 になる (出入りは 0.25 秒)。to を省くと出たまま。 */
export function between(time: number, from: number, to?: number) {
  const inP = interpolate(time, [from, from + 0.25], [0, 1], clamp);
  const outP = to === undefined ? 0 : interpolate(time, [to, to + 0.25], [0, 1], clamp);
  return inP * (1 - outP);
}

export function Diagram({ children }: { children: ReactNode }) {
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

/** 名前の札 (色つきの塗り、白い識別子)。 */
export function NameTag({
  x,
  y,
  width,
  color,
  label,
  show,
}: {
  x: number;
  y: number;
  width: number;
  color: string;
  label: string;
  show: number;
}) {
  const cx = x + width / 2;
  const cy = y + 35;
  return (
    <g opacity={Math.min(1, show * 1.5)} transform={appear(cx, cy, show)}>
      <rect x={x} y={y} width={width} height={70} rx={18} fill={color} />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
        fontFamily={mono}
        style={monoStyle}
        fontSize={34}
      >
        {label}
      </text>
    </g>
  );
}

/** 小さな札 (private・public)。 */
export function SmallTag({
  x,
  y,
  color,
  label,
  show,
  focus = 0,
}: {
  x: number;
  y: number;
  color: string;
  label: string;
  show: number;
  focus?: number;
}) {
  const width = 150;
  const height = 38;
  return (
    <g opacity={Math.min(1, show * 1.5)} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x - 8}
        y={y - 8}
        width={width + 16}
        height={height + 16}
        rx={16}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={focus}
      />
      <rect x={x} y={y} width={width} height={height} rx={10} fill={color} />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
        fontFamily={mono}
        style={monoStyle}
        fontSize={24}
      >
        {label}
      </text>
    </g>
  );
}

/** 値のマス。 */
export function ValueBox({
  x,
  y,
  width,
  show,
  label,
  color = grey,
  textColor = ink,
}: {
  x: number;
  y: number;
  width: number;
  show: number;
  label: string;
  color?: string;
  textColor?: string;
}) {
  const height = 90;
  return (
    <g opacity={Math.min(1, show * 1.5)} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={18}
        fill={white}
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={44}
        fontWeight={700}
        fill={textColor}
      >
        {label}
      </text>
    </g>
  );
}

/** 矢印 (折れ線。最後の線分の向きに頭を付ける)。 */
export function Arrow({
  points,
  color,
  show,
}: {
  points: [number, number][];
  color: string;
  show: number;
}) {
  const [x, y] = points[points.length - 1];
  const [px, py] = points[points.length - 2];
  const dx = Math.sign(x - px);
  const dy = Math.sign(y - py);
  const head = `M ${x - dx * 22 - dy * 20} ${y - dy * 22 + dx * 20} L ${x} ${y} L ${x - dx * 22 + dy * 20} ${y - dy * 22 - dx * 20}`;
  return (
    <g opacity={Math.min(1, show * 1.5)}>
      <path
        d={`M ${points.map(([a, b]) => `${a} ${b}`).join(" L ")}`}
        stroke={color}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={head}
        stroke={color}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}
