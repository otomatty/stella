// 場面 3・6 の共通部品 (左にコード、右に図)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 枠 [1044,190,832,190]、青の札 todayShelfCodes [1060,262,380,80]、青の箱 [1530,250,158,104]。
// 紫の札 sheet [1060,480,200,80]、紫の箱 [1530,468,158〜337,104]。
// 灰の札 recorded [1060,700,260,80]、灰の箱 [1530,688,158,104]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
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

export function ShelfCanvas({ children }: { children: ReactNode }) {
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

const boxX = 1530;
const boxHeight = 104;
const chipHeight = 72;
const chipWidth = [134, 169] as const;
const chipGap = 10;
const boxPad = 12;
const rows = {
  blue: { y: 302, name: "todayShelfCodes", color: blue, cardX: 1060, cardWidth: 380 },
  violet: { y: 520, name: "sheet", color: violet, cardX: 1060, cardWidth: 200 },
  grey: { y: 740, name: "recorded", color: grey, cardX: 1060, cardWidth: 260 },
} as const;
type RowName = keyof typeof rows;

function boxWidth(chips: number) {
  if (chips <= 0) return boxPad * 2 + chipWidth[0];
  return boxPad * 2 + chipWidth[0] + (chipWidth[1] + chipGap) * Math.min(1, chips - 1);
}

function Mono({
  x,
  y,
  size,
  fill = ink,
  children,
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily={mono}
      fontSize={size}
      fontWeight={700}
      textAnchor="middle"
      dominantBaseline="central"
      style={monoStyle}
    >
      {children}
    </text>
  );
}

function Chip({ x, y, kind, opacity }: { x: number; y: number; kind: 0 | 1; opacity: number }) {
  const width = chipWidth[kind];
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={chipHeight}
        rx={16}
        fill={white}
        stroke={ink}
        strokeWidth={3}
      />
      <text
        x={x + width / 2}
        y={y + chipHeight / 2}
        fontSize={44}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        <tspan>{'"'}</tspan>
        {kind === 0 ? <tspan>C3</tspan> : <tspan fontFamily={japanese}>控え</tspan>}
        <tspan>{'"'}</tspan>
      </text>
    </g>
  );
}

function ArrayRow({
  row,
  card,
  arrow,
  box,
  first,
  second = 0,
  focus = 0,
}: {
  row: RowName;
  card: number;
  arrow: number;
  box: number;
  first: number;
  second?: number;
  focus?: number;
}) {
  const { y, name, color, cardX, cardWidth } = rows[row];
  const width = boxWidth(1 + second);
  const grow = boxWidth(1) + (boxWidth(2) - boxWidth(1)) * second;
  const boxY = y - boxHeight / 2;
  const arrowFrom = cardX + cardWidth + 8;
  const arrowTo = boxX - 8;
  const arrowColor = row === "grey" ? "#9A9AA4" : color;
  void width;
  return (
    <>
      <g opacity={card}>
        <rect x={cardX} y={y - 40} width={cardWidth} height={80} rx={22} fill={color} />
        <Mono x={cardX + cardWidth / 2} y={y} size={36} fill={row === "grey" ? ink : white}>
          {name}
        </Mono>
      </g>
      <g opacity={arrow} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d={`M${arrowFrom} ${y} H${arrowTo} M${arrowTo - 16} ${y - 11} L${arrowTo} ${y} L${arrowTo - 16} ${y + 11}`}
          stroke={arrowColor}
          strokeWidth={6}
        />
      </g>
      <g opacity={box}>
        <rect
          x={boxX - 10}
          y={boxY - 10}
          width={grow + 20}
          height={boxHeight + 20}
          rx={26}
          fill="none"
          stroke={pink}
          strokeWidth={6}
          opacity={focus}
        />
        <rect
          x={boxX}
          y={boxY}
          width={grow}
          height={boxHeight}
          rx={20}
          fill={white}
          stroke={grey}
          strokeWidth={6}
        />
        <g opacity={1 - first}>
          <Mono x={boxX + boxWidth(0) / 2} y={y} size={44}>
            {"[ ]"}
          </Mono>
        </g>
        <Chip x={boxX + boxPad} y={y - chipHeight / 2} kind={0} opacity={first} />
        <g transform={`translate(${24 * (1 - second)} 0)`}>
          <Chip
            x={boxX + boxPad + chipWidth[0] + chipGap}
            y={y - chipHeight / 2}
            kind={1}
            opacity={second}
          />
        </g>
      </g>
    </>
  );
}

/** 配列の要素を写す動き (青の箱の "C3" → 紫の箱の "C3")。 */
function CopyGhost({ copy }: { copy: number }) {
  const from = rows.blue.y - chipHeight / 2;
  const to = rows.violet.y - chipHeight / 2;
  const ghost = copy > 0 && copy < 1 ? 1 : 0;
  return <Chip x={boxX + boxPad} y={from + (to - from) * copy} kind={0} opacity={ghost * 0.9} />;
}

export function ShelfDiagram({
  frame = 1,
  blueChip = 1,
  blueFocus = 0,
  copy = 0,
  boxB = 0,
  cardB = 0,
  arrowB = 0,
  second = 0,
  recorded = 0,
  recordedChip = 0,
}: {
  frame?: number;
  blueChip?: number;
  blueFocus?: number;
  /** 0 → 1 で青の "C3" が紫の箱へ写る。1 で紫の箱に "C3" が入る。 */
  copy?: number;
  boxB?: number;
  cardB?: number;
  arrowB?: number;
  second?: number;
  recorded?: number;
  recordedChip?: number;
}) {
  const copied = interpolate(copy, [0.85, 1], [0, 1], clamp);
  return (
    <>
      <g opacity={frame}>
        <rect
          x={1044}
          y={190}
          width={832}
          height={190}
          rx={24}
          fill="none"
          stroke={ink}
          strokeWidth={4}
          strokeDasharray="12 12"
        />
        <text x={1080} y={226} fontSize={32}>
          <tspan fontFamily={mono} fontWeight={700}>
            openShelfLog
          </tspan>
          {" の中"}
        </text>
      </g>
      <ArrayRow
        row="blue"
        card={frame}
        arrow={frame}
        box={frame}
        first={blueChip}
        focus={blueFocus}
      />
      <ArrayRow
        row="violet"
        card={cardB}
        arrow={arrowB}
        box={boxB}
        first={copied}
        second={second}
      />
      <CopyGhost copy={copy} />
      <ArrayRow row="grey" card={recorded} arrow={recorded} box={recorded} first={recordedChip} />
    </>
  );
}
