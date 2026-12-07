// 場面 1〜4 の共通部品。文と動きの対応は各場面の先頭を参照。
// 色: 貼り紙 (Readonly) = 紫、鍵 (Object.freeze) = 青、強調と疑問 = ピンク。中身の値は黒。
// 掲示ケース [幅 640, 高さ 470]。中の札は 2 枠 (日数・冊数)、貼り紙は札の下、鍵はケースの下端の中央に付く。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const paper = "#F4F4F7";
export const mute = "#595961";
export const midGrey = "#C9C9D0";
export const white = "#FFFFFF";
export const mono = "JetBrains Mono";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export const easeOut = (p: number) => 1 - (1 - p) ** 3;

export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      <title>掲示ケースの図</title>
      {children}
    </svg>
  );
}

export function Mono({
  x,
  y,
  size = 30,
  fill = ink,
  anchor = "start",
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle";
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily="JetBrains Mono"
      fontSize={size}
      fontWeight={700}
      opacity={opacity}
      textAnchor={anchor}
      dominantBaseline="central"
      style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
    >
      {children}
    </text>
  );
}

export function Frame({
  x,
  y,
  width,
  height,
  opacity,
  color = pink,
  rx = 20,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  color?: string;
  rx?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill="none"
      stroke={color}
      strokeWidth={6}
      opacity={opacity}
    />
  );
}

/** 錠前。(x, y) は左上、幅 120・高さ 150。 */
export function Padlock({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g opacity={opacity} transform={`translate(${x} ${y})`}>
      <path
        d="M24 62 L24 44 C24 -8 96 -8 96 44 L96 62"
        fill="none"
        stroke={blue}
        strokeWidth={14}
        strokeLinecap="round"
      />
      <rect x={0} y={58} width={120} height={92} rx={18} fill={blue} />
      <circle cx={60} cy={96} r={12} fill={white} />
      <rect x={55} y={100} width={10} height={28} rx={4} fill={white} />
    </g>
  );
}

/** 「触らないでください」の貼り紙。中心 (cx, cy)、幅 360・高さ 84。 */
export function Notice({ cx, cy, opacity = 1 }: { cx: number; cy: number; opacity?: number }) {
  return (
    <g opacity={opacity} transform={`translate(${cx} ${cy}) rotate(-3)`}>
      <rect
        x={-180}
        y={-42}
        width={360}
        height={84}
        rx={10}
        fill={white}
        stroke={violet}
        strokeWidth={5}
      />
      <text
        x={0}
        y={2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={36}
        fontWeight={700}
        fill={violet}
      >
        触らないでください
      </text>
    </g>
  );
}

export const caseW = 640;
export const caseH = 470;

/** 掲示ケース。中の札に「貸出日数」と「貸出冊数」の 2 枠。open は扉の開き具合 (0〜1)。 */
export function Display({
  x,
  y,
  days = "14日",
  daysColor = ink,
  daysOpacity = 1,
  newDays,
  newDaysOpacity = 0,
  open = 0,
  opacity = 1,
  cardOpacity = 1,
  children,
}: {
  x: number;
  y: number;
  days?: string;
  daysColor?: string;
  daysOpacity?: number;
  newDays?: string;
  newDaysOpacity?: number;
  open?: number;
  opacity?: number;
  cardOpacity?: number;
  children?: ReactNode;
}) {
  const hinge = x + 16;
  const scaleX = 1 - 0.86 * open;
  const slotW = 245;
  const slots = [
    { x: x + 60, label: "貸出日数" },
    { x: x + 60 + slotW + 30, label: "貸出冊数" },
  ];
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={caseW}
        height={caseH}
        rx={28}
        fill={paper}
        stroke={midGrey}
        strokeWidth={8}
      />
      <rect
        x={x + 40}
        y={y + 40}
        width={caseW - 80}
        height={250}
        rx={16}
        fill={white}
        stroke={grey}
        strokeWidth={3}
      />
      <g opacity={cardOpacity}>
        {slots.map((slot, index) => (
          <g key={slot.label}>
            <text
              x={slot.x + slotW / 2}
              y={y + 84}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={34}
              fontWeight={700}
              fill={mute}
            >
              {slot.label}
            </text>
            <text
              x={slot.x + slotW / 2}
              y={y + 190}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={84}
              fontWeight={700}
              fill={index === 0 ? daysColor : ink}
              opacity={index === 0 ? daysOpacity : 1}
            >
              {index === 0 ? days : "5冊"}
            </text>
            {index === 0 && newDays ? (
              <text
                x={slot.x + slotW / 2}
                y={y + 190}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={84}
                fontWeight={700}
                fill={pink}
                opacity={newDaysOpacity}
              >
                {newDays}
              </text>
            ) : null}
          </g>
        ))}
      </g>
      <g transform={`translate(${hinge} 0) scale(${scaleX} 1) translate(${-hinge} 0)`}>
        <rect
          x={hinge}
          y={y + 16}
          width={caseW - 32}
          height={caseH - 32}
          rx={20}
          fill="rgba(160,200,235,0.22)"
          stroke="#8FB4D3"
          strokeWidth={4}
        />
      </g>
      {children}
    </g>
  );
}

/** 型の札 (名前と値の枠 2 つ)。右の図用。 */
export const cardX = 1080;
export const cardY = 360;
export const slotRects = [
  { x: cardX + 30, y: cardY + 90, width: 340, height: 210 },
  { x: cardX + 410, y: cardY + 90, width: 340, height: 210 },
] as const;

export function RulesCard({
  title,
  titleOpacity = 1,
  titleAlt,
  titleAltOpacity = 0,
  days,
  daysAlt,
  daysAltOpacity = 0,
  altColor = pink,
  opacity = 1,
  stroke = ink,
}: {
  title: string;
  titleOpacity?: number;
  titleAlt?: string;
  titleAltOpacity?: number;
  days: string;
  daysAlt?: string;
  daysAltOpacity?: number;
  altColor?: string;
  opacity?: number;
  stroke?: string;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={cardX}
        y={cardY}
        width={780}
        height={330}
        rx={24}
        fill={white}
        stroke={stroke}
        strokeWidth={stroke === ink ? 4 : 8}
      />
      <Mono x={cardX + 30} y={cardY + 42} opacity={titleOpacity}>
        {title}
      </Mono>
      {titleAlt ? (
        <Mono x={cardX + 30} y={cardY + 42} opacity={titleAltOpacity}>
          {titleAlt}
        </Mono>
      ) : null}
      {[
        { name: "days", value: days },
        { name: "limit", value: "5" },
      ].map((slot, index) => {
        const rect = slotRects[index];
        return (
          <g key={slot.name}>
            <rect
              x={rect.x}
              y={rect.y}
              width={rect.width}
              height={rect.height}
              rx={16}
              fill={paper}
              stroke={grey}
              strokeWidth={2}
            />
            <Mono x={rect.x + 24} y={rect.y + 40} size={32} fill={mute}>
              {slot.name}
            </Mono>
            <Mono
              x={rect.x + 24}
              y={rect.y + 130}
              size={84}
              opacity={index === 0 ? 1 - daysAltOpacity : 1}
            >
              {slot.value}
            </Mono>
            {index === 0 && daysAlt ? (
              <Mono
                x={rect.x + 24}
                y={rect.y + 130}
                size={84}
                fill={altColor}
                opacity={daysAltOpacity}
              >
                {daysAlt}
              </Mono>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

export const readonlyLines = [
  "type Rules = { days: number; limit: number };",
  "const RULES: Rules = { days: 14, limit: 5 };",
  "const board: Readonly<Rules> = { ...RULES };",
  "const loose: Rules = board;",
  "try { loose.days = 21; } catch {}",
  "console.log(board.days); // => 21",
];
