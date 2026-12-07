// 場面 2・3・4 の共通部品 (左にコード、右に型の札と値の札)。文と動きの対応は各場面の先頭を参照。
// 右の図の矩形 [x, y, 幅, 高さ]
// 上のパネル [1044,200,832,220]、下のパネル [1044,490,832,220]、間の札 [1204,430,512,52]。
// 札の格子: 2 列 × 2 行。左の列 x=1118、右の列 x=1472 (間隔 354)、幅 330、高さ 60。行は上端から 62 と 138。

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

export const topY = 200;
export const bottomY = 490;
const panelX = 1044;
const panelWidth = 832;
const tagWidth = 330;

export type Field = "id" | "title" | "author" | "pages";
const cell: Record<Field, readonly [number, number]> = {
  id: [0, 0],
  title: [1, 0],
  author: [0, 1],
  pages: [1, 1],
};
const typeOf: Record<Field, string> = {
  id: "number",
  title: "string",
  author: "string",
  pages: "number",
};

export type Book = Record<Field, string>;
export const moonBook: Book = { id: "1", title: '"月の本"', author: '"山田"', pages: "320" };
export const hillBook: Book = { id: "2", title: '"丘の本"', author: '"森"', pages: "250" };

function origin(col: number, row: number, top: number) {
  return { x: 1118 + col * 354, y: top + 62 + row * 76 };
}

export function Panel({
  top,
  title,
  color,
  opacity = 1,
  nextTitle,
  swap = 0,
}: {
  top: number;
  title: string;
  color: string;
  opacity?: number;
  /** `swap` が 1 に近づくと、題が `nextTitle` に替わる。 */
  nextTitle?: string;
  swap?: number;
}) {
  const label = {
    x: panelX + 24,
    y: top + 34,
    fontSize: 28,
    fontFamily: mono,
    fill: color,
    fontWeight: 700,
    style: monoStyle,
  } as const;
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
      <text {...label} opacity={nextTitle ? 1 - swap : 1}>
        {title}
      </text>
      {nextTitle ? (
        <text {...label} opacity={swap}>
          {nextTitle}
        </text>
      ) : null}
    </g>
  );
}

/** 型の札 (項目名と型)。`dim` は 0〜1 で薄くする。`hot` はピンクの枠。 */
export function TypeTag({
  name,
  top,
  opacity = 1,
  dim = 0,
  hot = 0,
}: {
  name: Field;
  top: number;
  opacity?: number;
  dim?: number;
  hot?: number;
}) {
  const [col, row] = cell[name];
  const { x, y } = origin(col, row, top);
  return (
    <g opacity={opacity * (1 - 0.7 * dim)}>
      <rect
        x={x}
        y={y}
        width={tagWidth}
        height={60}
        rx={14}
        fill={`color-mix(in srgb, ${pink} ${hot * 100}%, ${white})`}
        stroke={hot > 0 ? pink : violet}
        strokeWidth={4}
      />
      <text
        x={x + tagWidth / 2}
        y={y + 30}
        fontSize={24}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={hot > 0.5 ? white : ink}
        style={monoStyle}
      >
        {`${name}: ${typeOf[name]}`}
      </text>
    </g>
  );
}

/** 型の名前だけの札 (`number` など)。`slot` は 0 か 1 で、パネルの左右。 */
export function TypeChip({
  text,
  slot,
  top,
  opacity = 1,
  hot = 0,
}: {
  text: string;
  slot: 0 | 1;
  top: number;
  opacity?: number;
  hot?: number;
}) {
  const { x, y } = origin(slot, 0, top);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={tagWidth}
        height={60}
        rx={14}
        fill={`color-mix(in srgb, ${pink} ${hot * 100}%, ${white})`}
        stroke={hot > 0 ? pink : violet}
        strokeWidth={4}
      />
      <text
        x={x + tagWidth / 2}
        y={y + 30}
        fontSize={24}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={hot > 0.5 ? white : ink}
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
}

/** 値の札。`hot` はピンクで強調する。 */
export function ValueTag({
  name,
  value,
  top,
  opacity = 1,
  hot = 0,
}: {
  name: Field;
  value: string;
  top: number;
  opacity?: number;
  hot?: number;
}) {
  const [col, row] = cell[name];
  const { x, y } = origin(col, row, top);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={tagWidth}
        height={60}
        rx={14}
        fill={`color-mix(in srgb, ${pink} ${hot * 100}%, ${white})`}
        stroke={hot > 0 ? pink : blue}
        strokeWidth={4}
      />
      <text
        x={x + tagWidth / 2}
        y={y + 30}
        fontSize={24}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={hot > 0.5 ? white : ink}
        style={monoStyle}
      >
        {`${name}: ${value}`}
      </text>
    </g>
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
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
}
