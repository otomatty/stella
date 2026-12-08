// 場面 2・3 の共通部品 (左にコード、右に型の札または値の札)。文と動きの対応は各場面の先頭を参照。
// 札の格子: 左の列 x=1068、列の間隔 266、幅 250、高さ 60。行は各パネルの上端から 62 と 138。
// パネルの幅は 832 (x=1044〜1876)。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
const white = "#FFFFFF";
const mute = "#6B6B75";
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

export type Key = "id" | "fullName" | "mail" | "pin" | "phone" | "joinedOn";
export const memberKeys: Key[] = ["id", "fullName", "mail", "pin", "phone", "joinedOn"];
const typeOf: Record<Key, string> = {
  id: "number",
  fullName: "string",
  mail: "string",
  pin: "string",
  phone: "string",
  joinedOn: "string",
};
export const baseValue: Record<Key, string> = {
  id: "7",
  fullName: '"山田"',
  mail: '"a@town.jp"',
  pin: '"4821"',
  phone: '"0120"',
  joinedOn: '"4月"',
};

/** 札の位置。col は 0〜2、row は 0〜1。 */
export function cell(col: number, row: number, top: number) {
  return { x: 1068 + col * 266, y: top + 62 + row * 76 };
}
/** Member の札の格子 (3 列 2 行)。 */
export function memberCell(key: Key, top: number) {
  const index = memberKeys.indexOf(key);
  return cell(index % 3, Math.floor(index / 3), top);
}

export function Panel({
  top,
  height,
  title,
  color,
  opacity = 1,
}: {
  top: number;
  height: number;
  title: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={1044}
        y={top}
        width={832}
        height={height}
        rx={24}
        fill="none"
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={1068}
        y={top + 34}
        fontSize={26}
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

/** 型の札。`optional` が 0.5 を超えると名前に「?」が付き、ピンクの「?」の印が出る。 */
export function TypeTag({
  name,
  x,
  y,
  opacity = 1,
  stroke = violet,
  optional = 0,
}: {
  name: Key;
  x: number;
  y: number;
  opacity?: number;
  stroke?: string;
  optional?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={60}
        rx={14}
        fill={white}
        stroke={stroke}
        strokeWidth={4}
      />
      <text
        x={x + 125}
        y={y + 30}
        fontSize={22}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={ink}
        style={monoStyle}
      >
        {`${name}${optional > 0.5 ? "?" : ""}: ${typeOf[name]}`}
      </text>
      <g opacity={optional} transform={`translate(${x + 250} ${y}) scale(${0.9 + 0.1 * optional})`}>
        <circle r={20} fill={pink} />
        <text
          fontSize={28}
          fontWeight={700}
          fill={white}
          textAnchor="middle"
          dominantBaseline="central"
        >
          ?
        </text>
      </g>
    </g>
  );
}

/** 値の札。`dashed` は渡していない項目。`hot` が 0 より大きいとピンクの枠が付く。 */
export function ValueTag({
  name,
  x,
  y,
  value,
  opacity = 1,
  dashed = false,
  hot = 0,
}: {
  name: Key;
  x: number;
  y: number;
  value?: string;
  opacity?: number;
  dashed?: boolean;
  hot?: number;
}) {
  const stroke = hot > 0 ? pink : dashed ? mute : blue;
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={60}
        rx={14}
        fill={white}
        stroke={stroke}
        strokeWidth={4}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <text
        x={x + 125}
        y={y + 30}
        fontSize={22}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={dashed ? mute : ink}
        style={monoStyle}
      >
        {dashed ? `${name}: なし` : `${name}: ${value ?? baseValue[name]}`}
      </text>
    </g>
  );
}
