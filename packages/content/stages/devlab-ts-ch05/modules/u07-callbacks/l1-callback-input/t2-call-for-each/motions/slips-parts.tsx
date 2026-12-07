// 場面 2・5・6 の共通部品。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 左のコード [24,257,976,446] (10 行) か [24,296,976,368] (8 行)、
// days の札 [1060,80,170,96]・マス [1250,80,280,96] (3 は [1262,90,120,76]、7 は [1402,90,120,76])、
// day の札 [1060,232,170,96]・欄 [1250,232,140,96]、stamp の箱 [1190,390,260,96]、
// 印字 [1225,530,190,76]、lines の札 [1060,670,170,96]・箱 [1250,670,620,96]、
// 表示の札 [1060,812,170,120]・欄 [1250,812,620,120]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import {
  type CodeLit,
  CodePane,
  type CodeSwap,
  type CodeUnderline,
} from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
const grey = "#DDDDE2";
const ink = "#0E0E10";
const white = "#FFFFFF";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => {
  const u = clamp01(v);
  return u * u * (3 - 2 * u);
};

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

/** 場面 2 のコード (10 行)。 */
export const loopLines = [
  "function slips(",
  "  days: readonly number[],",
  "  stamp: (day: number) => string,",
  "): string[] {",
  "  const lines: string[] = [];",
  "  for (const day of days) {",
  "    lines.push(stamp(day));",
  "  }",
  "  return lines;",
  "}",
];

/** 場面 5 のコード (8 行)。 */
export const traceLines = [
  "// slips の中",
  "for (const day of days) {",
  "  lines.push(stamp(day));",
  "}",
  "return lines;",
  "// 呼び出し側",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 画面に出すコードの文字列
  "const stamp = (day: number): string => `貸出${day}日`;",
  "console.log(slips([3, 7], stamp));",
];

/** 場面 6 のコード (8 行)。 */
export const emptyLines = [
  "// slips の中",
  "for (const day of days) {",
  "  lines.push(stamp(day));",
  "}",
  "return lines;",
  "// 呼び出し側",
  "console.log(slips([3, 7], stamp));",
  "console.log(slips([], stamp));",
];

export function SlipsCode({
  time,
  lines,
  lit,
  underlines,
  swaps,
}: {
  time: number;
  lines: readonly string[];
  lit: readonly CodeLit[];
  underlines?: readonly CodeUnderline[];
  swaps?: readonly CodeSwap[];
}) {
  // 場面では 1 始まりの行番号を書き、CodePane に渡すときだけ 0 始まりにする。
  const fontSize = 26;
  const height = lines.length * Math.ceil(fontSize * 1.5) + 56;
  return (
    <CodePane
      x={24}
      y={Math.round((960 - height) / 2)}
      width={976}
      fontSize={fontSize}
      lines={[...lines]}
      time={time}
      lit={lit.map(({ at, lines: ls }) => ({ at, lines: ls.map((line) => line - 1) }))}
      underlines={underlines?.map((underline) => ({ ...underline, line: underline.line - 1 }))}
      swaps={swaps?.map((swap) => ({ ...swap, line: swap.line - 1 }))}
    />
  );
}

export function SlipsCanvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

function Mono({
  x,
  y,
  fill = ink,
  fontSize = 36,
  anchor = "middle",
  children,
}: {
  x: number;
  y: number;
  fill?: string;
  fontSize?: number;
  anchor?: "start" | "middle";
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily="JetBrains Mono"
      fontSize={fontSize}
      fontWeight={700}
      textAnchor={anchor}
      dominantBaseline="central"
      style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
    >
      {children}
    </text>
  );
}

function Label({
  y,
  fill,
  stroke,
  color,
  children,
}: {
  y: number;
  fill: string;
  stroke: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <g>
      <rect
        x={1060}
        y={y}
        width={170}
        height={96}
        rx={22}
        fill={fill}
        stroke={stroke}
        strokeWidth={4}
      />
      <Mono x={1145} y={y + 48} fill={color}>
        {children}
      </Mono>
    </g>
  );
}

const rows = { days: 80, day: 232, stamp: 390, lines: 670, display: 812 } as const;
const cx = 1320; // day・stamp・印字の中心 x
const outY = 568; // 印字が出てくる y (中心)
const slotX = [1357, 1565] as const;
const slotY = rows.lines + 48;
const cellX = [1262, 1402] as const;

function Arrow({ x, from, to, opacity }: { x: number; from: number; to: number; opacity: number }) {
  return (
    <path
      d={`M${x} ${from} V${to} M${x - 11} ${to - 13} L${x} ${to} L${x + 11} ${to - 13}`}
      fill="none"
      stroke={grey}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
    />
  );
}

function Pill({ text, t, slot, fade }: { text: string; t: number; slot: 0 | 1; fade: number }) {
  const u = ease((t - 0.35) / 0.65);
  const x = cx + (slotX[slot] - cx) * u;
  const y = outY + (slotY - outY) * u;
  return (
    <g opacity={clamp01(t / 0.25) * fade}>
      <rect
        x={x - 95}
        y={y - 36}
        width={190}
        height={72}
        rx={18}
        fill={white}
        stroke={ink}
        strokeWidth={3}
      />
      <text
        x={x}
        y={y}
        fontSize={40}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
      >
        {text}
      </text>
    </g>
  );
}

export function SlipsDiagram({
  cells = 1,
  cellsLabel = cells,
  frame = 0,
  frameAt = 0,
  dayRow = 1,
  dayThree = 0,
  daySeven = 0,
  stamp = 1,
  stampRing = 0,
  stampFade = 1,
  token = 0,
  tokenValue = 3,
  lines = 1,
  linesRing = 0,
  first = 0,
  second = 0,
  itemsFade = 1,
  display = 0,
  displayFirst = 0,
  displaySecond = 0,
}: {
  cells?: number;
  cellsLabel?: number;
  frame?: number;
  frameAt?: number;
  dayRow?: number;
  dayThree?: number;
  daySeven?: number;
  stamp?: number;
  stampRing?: number;
  stampFade?: number;
  token?: number;
  tokenValue?: 3 | 7;
  lines?: number;
  linesRing?: number;
  first?: number;
  second?: number;
  itemsFade?: number;
  display?: number;
  displayFirst?: number;
  displaySecond?: number;
}) {
  const tokenY = 280 + (438 - 280) * ease(token);
  const tokenOpacity = clamp01(token * 8) * (1 - clamp01((token - 0.8) / 0.2));
  return (
    <>
      {/* 上: days */}
      <g opacity={cellsLabel}>
        <Label y={rows.days} fill={white} stroke={grey} color={ink}>
          days
        </Label>
      </g>
      <rect
        x={1250}
        y={rows.days}
        width={280}
        height={96}
        rx={18}
        fill="none"
        stroke={grey}
        strokeWidth={4}
        strokeDasharray="10 10"
      />
      <g opacity={cells}>
        {[3, 7].map((value, i) => (
          <g key={value}>
            <rect
              x={cellX[i]}
              y={90}
              width={120}
              height={76}
              rx={12}
              fill={white}
              stroke={ink}
              strokeWidth={3}
            />
            <Mono x={cellX[i] + 60} y={128} fontSize={48}>
              {value}
            </Mono>
          </g>
        ))}
      </g>
      <rect
        x={cellX[0] + frameAt * (cellX[1] - cellX[0]) - 7}
        y={83}
        width={134}
        height={90}
        rx={16}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />

      {/* 中: day → stamp → 印字 */}
      <g opacity={dayRow}>
        <Label y={rows.day} fill={white} stroke={grey} color={ink}>
          day
        </Label>
        <rect
          x={1250}
          y={rows.day}
          width={140}
          height={96}
          rx={18}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <g opacity={dayThree}>
          <Mono x={cx} y={rows.day + 48} fontSize={48}>
            3
          </Mono>
        </g>
        <g opacity={daySeven}>
          <Mono x={cx} y={rows.day + 48} fontSize={48}>
            7
          </Mono>
        </g>
      </g>
      <Arrow x={cx} from={332} to={388} opacity={stamp * stampFade * dayRow} />
      <Arrow x={cx} from={490} to={526} opacity={stamp * stampFade} />
      <g opacity={stamp * stampFade}>
        <rect
          x={1184}
          y={rows.stamp - 6}
          width={272}
          height={108}
          rx={26}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={stampRing}
        />
        <rect x={1190} y={rows.stamp} width={260} height={96} rx={22} fill={violet} />
        <Mono x={cx} y={rows.stamp + 48} fill={white}>
          stamp
        </Mono>
      </g>
      <g opacity={tokenOpacity}>
        <rect
          x={cx - 32}
          y={tokenY - 32}
          width={64}
          height={64}
          rx={14}
          fill={white}
          stroke={ink}
          strokeWidth={3}
        />
        <Mono x={cx} y={tokenY} fontSize={44}>
          {tokenValue}
        </Mono>
      </g>

      {/* 下: lines */}
      <g opacity={lines}>
        <Label y={rows.lines} fill={blue} stroke={blue} color={white}>
          lines
        </Label>
        <rect
          x={1244}
          y={rows.lines - 6}
          width={632}
          height={108}
          rx={22}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={linesRing}
        />
        <rect
          x={1250}
          y={rows.lines}
          width={620}
          height={96}
          rx={18}
          fill={white}
          stroke={blue}
          strokeWidth={5}
        />
      </g>
      <Pill text="貸出3日" t={first} slot={0} fade={itemsFade} />
      <Pill text="貸出7日" t={second} slot={1} fade={itemsFade} />

      {/* 表示 */}
      <g opacity={display}>
        <rect
          x={1060}
          y={rows.display}
          width={170}
          height={120}
          rx={22}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <text
          x={1145}
          y={rows.display + 60}
          fontSize={36}
          textAnchor="middle"
          dominantBaseline="central"
        >
          表示
        </text>
        <rect
          x={1250}
          y={rows.display}
          width={620}
          height={120}
          rx={18}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <text
          x={1274}
          y={rows.display + 34}
          fontSize={36}
          dominantBaseline="central"
          opacity={displayFirst}
        >
          {'["貸出3日", "貸出7日"]'}
        </text>
        <text
          x={1274}
          y={rows.display + 88}
          fontSize={36}
          dominantBaseline="central"
          opacity={displaySecond}
        >
          {"[]"}
        </text>
      </g>
    </>
  );
}
