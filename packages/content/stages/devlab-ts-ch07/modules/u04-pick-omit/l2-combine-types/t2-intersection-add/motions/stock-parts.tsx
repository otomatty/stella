// 場面 2・3 の共通部品 (左にコード、右に型の札と値の札)。文と動きの対応は各場面の先頭を参照。
// 札は幅 180・高さ 54。型のパネルは x=1044、幅 832、高さ 140。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
const ink = "#0E0E10";
const white = "#FFFFFF";
const mono = "'JetBrains Mono', 'Noto Sans JP'";
const japanese = "Noto Sans JP";
const monoStyle = { fontVariantLigatures: "none" } as const;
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

export type Key = "id" | "title" | "author" | "pages" | "copies";
const typeOf: Record<Key, string> = {
  id: "number",
  title: "string",
  author: "string",
  pages: "number",
  copies: "number",
};
const sampleValue: Record<Key, string> = {
  id: "3",
  title: '"月の本"',
  author: '"森"',
  pages: "120",
  copies: "3",
};

export const tagWidth = 188;
export const tagHeight = 54;

/** パネルの枠と題。 */
export function Panel({
  x,
  y,
  width,
  title,
  color,
  opacity = 1,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={140}
        rx={24}
        fill="none"
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={x + 24}
        y={y + 34}
        fontSize={24}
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

/** 型の札。`color` は枠の色 (Book と Pick の結果は紫、足す項目はピンク)。 */
export function TypeTag({
  name,
  x,
  y,
  color = violet,
  opacity = 1,
  ring = 0,
}: {
  name: Key;
  x: number;
  y: number;
  color?: string;
  opacity?: number;
  ring?: number;
}) {
  return (
    <g opacity={opacity}>
      {ring > 0 && (
        <rect
          x={x - 6}
          y={y - 6}
          width={tagWidth + 12}
          height={tagHeight + 12}
          rx={18}
          fill="none"
          stroke={color}
          strokeWidth={6}
          opacity={ring}
        />
      )}
      <rect
        x={x}
        y={y}
        width={tagWidth}
        height={tagHeight}
        rx={14}
        fill={white}
        stroke={color}
        strokeWidth={4}
      />
      <text
        x={x + tagWidth / 2}
        y={y + tagHeight / 2}
        fontSize={20}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {`${name}: ${typeOf[name]}`}
      </text>
    </g>
  );
}

/** 値の札。 */
export function ValueTag({
  name,
  x,
  y,
  color = blue,
  opacity = 1,
}: {
  name: Key;
  x: number;
  y: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={tagWidth}
        height={tagHeight}
        rx={14}
        fill={white}
        stroke={color}
        strokeWidth={4}
      />
      <text
        x={x + tagWidth / 2}
        y={y + tagHeight / 2}
        fontSize={20}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {`${name}: ${sampleValue[name]}`}
      </text>
    </g>
  );
}

/** パネルの間の札。 */
export function Banner({
  text,
  color,
  opacity,
  y,
}: {
  text: string;
  color: string;
  opacity: number;
  y: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={1204} y={y} width={512} height={52} rx={26} fill={color} />
      <text
        x={1460}
        y={y + 26}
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
