// 場面 1・2・3 の共通部品。文と動きの対応は各場面の先頭を参照。
// 色: 渡す値 (本・著者) = 青、型変数 T = 紫、強調 = ピンク。それ以外は灰色・黒。
// 図 (右側) の矩形 [x, y, 幅, 高さ]: T の札 [1180,80,330,80]、items の本 [1180,230,210,84] [1420,230,210,84] [1660,230,210,84]、
//   key の欄 [1260,350,150,60]、seen の箱 [1180,475,700,130]、result の箱 [1180,660,700,130]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const midGrey = "#C9C9D0";
export const mono = "JetBrains Mono";
export const monoStyle = { fontVariantLigatures: "none" } as const;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
export const easeInOut = (progress: number) => progress ** 2 * (3 - 2 * progress);
export const lerp = (a: number, b: number, progress: number) => a + (b - a) * progress;

/** 文内の時刻を、短い音声でも動きが終わるように縮めて進み具合 (0 〜 1) を返す。 */
export function useBeatProgress(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, seconds);
  return (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
}

export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

/** 1920×1080 の SVG の台。下 120px は字幕の領域。 */
export function Diagram({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#fff" }}
    >
      {children}
    </svg>
  );
}

export function appear(x: number, y: number, progress: number) {
  return `translate(${x} ${y}) scale(${0.94 + 0.06 * progress}) translate(${-x} ${-y})`;
}

/** 本の札 (青)。 */
export function BookChip({
  x,
  y,
  width = 210,
  height = 84,
  title,
  opacity = 1,
  fill = blue,
  fontSize = 34,
}: {
  x: number;
  y: number;
  width?: number;
  height?: number;
  title: string;
  opacity?: number;
  fill?: string;
  fontSize?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx={16} fill={fill} />
      <rect
        x={x}
        y={y}
        width={14}
        height={height}
        rx={7}
        fill="#1B4FC4"
        opacity={fill === blue ? 1 : 0}
      />
      <text
        x={x + width / 2 + 6}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={700}
        fontSize={fontSize}
        fill="#fff"
      >
        {title}
      </text>
    </g>
  );
}

/** 著者の札 (青い枠)。 */
export function KeyChip({
  x,
  y,
  width = 150,
  height = 60,
  label,
  opacity = 1,
}: {
  x: number;
  y: number;
  width?: number;
  height?: number;
  label: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={14}
        fill="#fff"
        stroke={blue}
        strokeWidth={5}
      />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={700}
        fontSize={32}
        fill={blue}
      >
        {label}
      </text>
    </g>
  );
}

/** 紫の型変数の札 (T)。 */
export function TypeChip({
  x,
  y,
  width,
  label,
  color = violet,
  fontSize = 40,
  opacity = 1,
  height = 60,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
  color?: string;
  fontSize?: number;
  opacity?: number;
  height?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx={14} fill={color} />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        fontWeight={700}
        fontSize={fontSize}
        fill="#fff"
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

export function MonoLabel({
  x,
  y,
  text,
  opacity = 1,
  fontSize = 32,
}: {
  x: number;
  y: number;
  text: string;
  opacity?: number;
  fontSize?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontFamily={mono}
      fontWeight={700}
      fontSize={fontSize}
      opacity={opacity}
      style={monoStyle}
    >
      {text}
    </text>
  );
}

/** 配列を入れる箱 (名前の札つき)。`frame` はピンクの枠の濃さ (0 〜 1)。 */
export function ArrayBox({
  x,
  y,
  width,
  height,
  name,
  show,
  frame = 0,
  nameAfter,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  show: number;
  frame?: number;
  nameAfter?: ReactNode;
}) {
  return (
    <g opacity={show} transform={appear(x + width / 2, y + height / 2, show)}>
      <MonoLabel x={x} y={y - 12} text={name} />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={20}
        fill="#F7F7F9"
        stroke={midGrey}
        strokeWidth={5}
        strokeDasharray="12 9"
      />
      <rect
        x={x - 8}
        y={y - 8}
        width={width + 16}
        height={height + 16}
        rx={26}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
      {nameAfter}
    </g>
  );
}

export function PinkFrame({
  x,
  y,
  width,
  height,
  opacity,
  radius = 22,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  radius?: number;
}) {
  return (
    <rect
      x={x - 8}
      y={y - 8}
      width={width + 16}
      height={height + 16}
      rx={radius}
      fill="none"
      stroke={pink}
      strokeWidth={5}
      opacity={opacity}
    />
  );
}

export function Cross({ cx, cy, opacity }: { cx: number; cy: number; opacity: number }) {
  return (
    <path
      d={`M${cx - 16} ${cy - 16} L${cx + 16} ${cy + 16} M${cx + 16} ${cy - 16} L${cx - 16} ${cy + 16}`}
      stroke={pink}
      strokeWidth={7}
      strokeLinecap="round"
      opacity={opacity}
    />
  );
}

/** 図の部品の位置。 */
export const itemX = [1180, 1420, 1660] as const;
export const itemY = 230;
export const keyAt = { x: 1260, y: 350 } as const;
export const seenBox = { x: 1180, y: 475, width: 700, height: 130 } as const;
export const resultBox = { x: 1180, y: 660, width: 700, height: 130 } as const;
/** seen の中の著者の札の位置。 */
export const seenSlot = (index: number) => ({ x: 1204 + index * 170, y: 510 });
/** result の中の本の札の位置。 */
export const resultSlot = (index: number) => ({ x: 1204 + index * 230, y: 683 });

export const titles = ["星の庭", "月の船", "海の地図"] as const;
export const authors = ["森田", "森田", "岡本"] as const;

/** 関数 firstOfEach の 13 行 (場面 2・3 のコード)。 */
export const firstOfEachLines = [
  "type Key = string | number;",
  "function firstOfEach<T>(items: T[], keyFn: (item: T) => Key): T[] {",
  "  const seen: Key[] = [];",
  "  const result: T[] = [];",
  "  for (const item of items) {",
  "    const key = keyFn(item);",
  "    if (!seen.includes(key)) {",
  "      seen.push(key);",
  "      result.push(item);",
  "    }",
  "  }",
  "  return result;",
  "}",
];
