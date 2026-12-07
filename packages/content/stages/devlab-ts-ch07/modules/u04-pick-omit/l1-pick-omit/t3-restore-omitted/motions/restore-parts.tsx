// 場面 2・3 の共通部品 (左にコード、右に型の札と値の札)。文と動きの対応は各場面の先頭を参照。
// 右の図の矩形 [x, y, 幅, 高さ]
// 上のパネル [1044,200,832,220]、下のパネル [1044,490,832,220]、間の札 [1044,424,832,60]。
// 札・値の札の格子: 左の列 x=1068、列の間隔 266、幅 250、高さ 60。行は上のパネルの上端から 62 と 138。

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

export type Key = "id" | "fullName" | "pin" | "phone" | "joinedOn";
const cell: Record<Key, readonly [number, number]> = {
  id: [0, 0],
  fullName: [1, 0],
  pin: [2, 0],
  phone: [0, 1],
  joinedOn: [1, 1],
};
const typeOf: Record<Key, string> = {
  id: "number",
  fullName: "string",
  pin: "string",
  phone: "string",
  joinedOn: "string",
};
const sampleValue: Record<Key, string> = {
  id: "7",
  fullName: '"山田"',
  pin: '"4821"',
  phone: '"0120"',
  joinedOn: '"4月"',
};

function cellOrigin(key: Key, top: number) {
  const [col, row] = cell[key];
  return { x: 1068 + col * 266, y: top + 62 + row * 76 };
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

/** 型の札。`ghost` は除かれた項目の跡 (ピンクの破線)。 */
export function TypeTag({
  name,
  top,
  opacity = 1,
  ghost = false,
}: {
  name: Key;
  top: number;
  opacity?: number;
  ghost?: boolean;
}) {
  const { x, y } = cellOrigin(name, top);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={60}
        rx={14}
        fill={white}
        stroke={ghost ? pink : violet}
        strokeWidth={4}
        strokeDasharray={ghost ? "10 8" : undefined}
      />
      <text
        x={x + 125}
        y={y + 30}
        fontSize={22}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={ghost ? pink : ink}
        style={monoStyle}
      >
        {ghost ? `${name}  ✕` : `${name}: ${typeOf[name]}`}
      </text>
    </g>
  );
}

/** 値の札。`move` が 0〜1 のとき、`fromTop` のパネルから `top` のパネルへ写っていく。 */
export function ValueTag({
  name,
  top,
  opacity = 1,
  hot = 0,
  fromTop,
  fromY,
  move = 1,
  accent = false,
}: {
  name: Key;
  top: number;
  opacity?: number;
  hot?: number;
  fromTop?: number;
  fromY?: number;
  move?: number;
  accent?: boolean;
}) {
  const target = cellOrigin(name, top);
  const origin = fromTop === undefined ? target : cellOrigin(name, fromTop);
  const startY = fromY ?? origin.y;
  const y = startY + (target.y - startY) * move;
  const x = target.x;
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={60}
        rx={14}
        fill={
          accent
            ? pink
            : name === "pin"
              ? `color-mix(in srgb, ${pink} ${hot * 100}%, ${white})`
              : white
        }
        stroke={accent || (name === "pin" && hot > 0) ? pink : blue}
        strokeWidth={4}
      />
      <text
        x={x + 125}
        y={y + 30}
        fontSize={22}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={accent || (name === "pin" && hot > 0.5) ? white : ink}
        style={monoStyle}
      >
        {`${name}: ${sampleValue[name]}`}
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
      >
        {text}
      </text>
    </g>
  );
}

/** 札の周りのピンクの枠。 */
export function Ring({ name, top, opacity }: { name: Key; top: number; opacity: number }) {
  const { x, y } = cellOrigin(name, top);
  return (
    <rect
      x={x - 8}
      y={y - 8}
      width={266}
      height={76}
      rx={20}
      fill="none"
      stroke={pink}
      strokeWidth={6}
      opacity={opacity}
    />
  );
}
