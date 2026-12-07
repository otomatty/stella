// 場面 2・3 の共通部品 (左にコード、右に図)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 青の札 rows [1160,226,150,60]、返却表の見出し行 [1160,310,480,60]、1 行目 [1160,370,480,70]、2 行目 [1160,440,480,70]。
// 紫の札 row [1160,620,150,60]、値の欄 [1340,620,380,60]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const red = "#D92D20";
const green = "#12A150";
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

export function BatchCanvas({ children }: { children: ReactNode }) {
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
function popGroup(p: number, cx: number, cy: number) {
  const s = 0.94 + 0.06 * Math.min(1, p);
  return {
    opacity: Math.min(1, p * 1.5),
    transform: `translate(${cx * (1 - s)}px, ${cy * (1 - s)}px) scale(${s})`,
  };
}

const tableX = 1160;
const tableY = 310;
const headH = 60;
const rowH = 70;
const colW = 240;
const tableW = colW * 2;
const rowTop = (index: number) => tableY + headH + rowH * index;

/** 名前の付箋。 */
export function Chip({
  name,
  color,
  x,
  y,
  width,
  p,
}: {
  name: string;
  color: string;
  x: number;
  y: number;
  width: number;
  p: number;
}) {
  const cx = x + width / 2;
  const cy = y + 30;
  return (
    <g style={popGroup(p, cx, cy)}>
      <g transform={`rotate(-3 ${cx} ${cy})`}>
        <rect x={x} y={y} width={width} height={60} rx={8} fill={color} />
        <text
          x={cx}
          y={cy + 1}
          fontSize={34}
          fontFamily={mono}
          fontWeight={700}
          fill={white}
          textAnchor="middle"
          dominantBaseline="central"
          style={monoStyle}
        >
          {name}
        </text>
      </g>
    </g>
  );
}

function Cell({
  x,
  y,
  width,
  height,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={white}
        stroke="#9A9AA4"
        strokeWidth={2}
      />
      {children}
    </g>
  );
}

const cellText = {
  fontSize: 32,
  fontFamily: mono,
  fontWeight: 700,
  textAnchor: "middle",
  dominantBaseline: "central",
  style: monoStyle,
} as const;

/** 見出し行「棚」「冊数」だけの返却表。 */
export function TableHead({ p }: { p: number }) {
  return (
    <g style={popGroup(p, tableX + tableW / 2, tableY + headH / 2)}>
      <rect
        x={tableX}
        y={tableY}
        width={tableW}
        height={headH}
        fill="#F1F1F4"
        stroke="#9A9AA4"
        strokeWidth={2}
      />
      <text x={tableX + colW / 2} y={tableY + headH / 2 + 1} {...cellText}>
        shelf
      </text>
      <text x={tableX + colW * 1.5} y={tableY + headH / 2 + 1} {...cellText}>
        books
      </text>
    </g>
  );
}

/** 返却表の行。shift で books を 2 から 5 へ書き換える量 (0〜1)。 */
export function TableRow({
  index,
  books,
  p,
  after,
  shift = 0,
}: {
  index: number;
  books: string;
  p: number;
  after?: string;
  shift?: number;
}) {
  const y = rowTop(index);
  const cy = y + rowH / 2 + 1;
  const bx = tableX + colW * 1.5;
  return (
    <g style={popGroup(p, tableX + tableW / 2, y + rowH / 2)}>
      <Cell x={tableX} y={y} width={colW} height={rowH}>
        <text x={tableX + colW / 2} y={cy} {...cellText}>
          {'"A3"'}
        </text>
      </Cell>
      <Cell x={tableX + colW} y={y} width={colW} height={rowH}>
        <text x={bx} y={cy} {...cellText} opacity={after ? 1 - shift : 1}>
          {books}
        </text>
        {after ? (
          <text x={bx} y={cy} {...cellText} opacity={shift}>
            {after}
          </text>
        ) : null}
      </Cell>
    </g>
  );
}

/** 表の行をまとめて囲むピンクの枠。rows は囲む行の数。 */
export function TableFrame({ rows, p }: { rows: number; p: number }) {
  return (
    <rect
      x={tableX - 12}
      y={tableY - 12}
      width={tableW + 24}
      height={headH + rowH * rows + 24}
      rx={16}
      fill="none"
      stroke={pink}
      strokeWidth={6}
      opacity={p}
    />
  );
}

export function Cross({ p, y }: { p: number; y: number }) {
  const cx = tableX + tableW + 70;
  return (
    <g style={popGroup(p, cx, y)} stroke={red} strokeWidth={9} strokeLinecap="round">
      <path
        d={`M${cx - 16} ${y - 16} L${cx + 16} ${y + 16} M${cx + 16} ${y - 16} L${cx - 16} ${y + 16}`}
      />
    </g>
  );
}

export function Check({ p, y }: { p: number; y: number }) {
  const cx = tableX + tableW + 70;
  return (
    <g
      style={popGroup(p, cx, y)}
      fill="none"
      stroke={green}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx={cx} cy={y} r={26} />
      <path d={`M${cx - 12} ${y} L${cx - 3} ${y + 10} L${cx + 13} ${y - 10}`} />
    </g>
  );
}

export function Arrow({
  from,
  to,
  color,
  p,
}: {
  from: [number, number];
  to: [number, number];
  color: string;
  p: number;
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
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={p}
    />
  );
}

export const chipRows = { x: tableX, y: 226, width: 150 };
export const chipRow = { x: tableX, y: 620, width: 150 };
export const rowFirstY = rowTop(0);
export const rowSecondY = rowTop(1);
export const rowMid = (index: number) => rowTop(index) + rowH / 2;
export const rowBottom = (index: number) => rowTop(index) + rowH;
export { grey, mono, japanese, ink, monoStyle, tableX, tableW };
