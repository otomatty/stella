// 場面 2・3・4 の共通部品 (左にコード、右に型の札と値の札)。文と動きの対応は各場面の先頭を参照。
// 右の図の矩形 [x, y, 幅, 高さ]
// 上のパネル [1044,200,832,220]、下のパネル [1044,490,832,220]、間の札 [1044,424,832,60]。
// 札の格子: 左の列 x=1068、列の間隔 400、幅 370、高さ 60。行は上のパネルの上端から 62 と 138。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const white = "#FFFFFF";
export const mono = "'JetBrains Mono', 'Noto Sans JP'";
export const japanese = "Noto Sans JP";
export const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.4) =>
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

export const topY = 200;
export const bottomY = 490;
const panelX = 1044;
const panelWidth = 832;

export type Key = "id" | "title" | "author" | "pages";
const cell: Record<Key, readonly [number, number]> = {
  id: [0, 0],
  title: [1, 0],
  author: [0, 1],
  pages: [1, 1],
};
export const typeOf: Record<Key, string> = {
  id: "number",
  title: "string",
  author: "string",
  pages: "number",
};
export const allKeys: Key[] = ["id", "title", "author", "pages"];

export function cellOrigin(key: Key, top: number) {
  const [col, row] = cell[key];
  return { x: 1068 + col * 400, y: top + 62 + row * 76 };
}

export function Panel({
  top,
  title,
  color,
  opacity = 1,
}: {
  top: number;
  title: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={panelX}
        y={top}
        width={panelWidth}
        height={220}
        rx={24}
        fill="none"
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={panelX + 24}
        y={top + 34}
        fontSize={28}
        fontFamily={mono}
        fill={color}
        fontWeight={700}
        style={monoStyle}
      >
        {title}
      </text>
    </g>
  );
}

/** 札 1 枚。`hot` が 0 より大きいとピンクの枠で強調する。`ghost` はピンクの破線。 */
export function Tag({
  x,
  y,
  label,
  color,
  opacity = 1,
  hot = 0,
  ghost = false,
}: {
  x: number;
  y: number;
  label: string;
  color: string;
  opacity?: number;
  hot?: number;
  ghost?: boolean;
}) {
  const lit = hot > 0.5;
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={370}
        height={60}
        rx={14}
        fill={lit ? pink : white}
        stroke={ghost || lit ? pink : color}
        strokeWidth={4}
        strokeDasharray={ghost ? "10 8" : undefined}
      />
      <text
        x={x + 185}
        y={y + 30}
        fontSize={26}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={lit ? white : ghost ? pink : ink}
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

/** 型の札 (すみれ色)。 */
export function TypeTag({
  name,
  top,
  opacity = 1,
  hot = 0,
}: {
  name: Key;
  top: number;
  opacity?: number;
  hot?: number;
}) {
  const { x, y } = cellOrigin(name, top);
  return (
    <Tag
      x={x}
      y={y}
      label={`${name}: ${typeOf[name]}`}
      color={violet}
      opacity={opacity}
      hot={hot}
    />
  );
}

/** パネルの間の札。 */
export function Banner({ text, color, opacity }: { text: string; color: string; opacity: number }) {
  return (
    <g opacity={opacity}>
      <rect x={1204} y={430} width={512} height={52} rx={26} fill={color} />
      <text
        x={1460}
        y={456}
        fontSize={28}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
      >
        {text}
      </text>
    </g>
  );
}
