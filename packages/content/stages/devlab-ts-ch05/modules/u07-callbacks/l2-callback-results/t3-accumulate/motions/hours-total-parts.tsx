// 場面 4 の共通部品。文と動きの対応は hours-total-trace.tsx を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 左のコード [24,272,976,416] (8 行、30px)。
// 枠「openHours の中」 [1040,80,840,520]、
// mergeHours の札 [1070,170,270,90]・値の箱 [1360,170,490,90]、
// totalHours の札 [1070,290,270,120]・値の箱 [1360,290,490,120]、
// hours の札 [1070,440,270,90]・値の箱 [1360,440,490,90]、
// 呼び出しの行 [1040,690,840,110] (式の箱 [1040,690,360,110]、戻り値の欄 [1480,690,400,110])。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import {
  type CodeLit,
  CodePane,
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

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export const hoursLines = [
  "// openHours の中",
  "let totalHours = initial;",
  "for (const hours of days) {",
  "  totalHours = mergeHours(totalHours, hours);",
  "}",
  "return totalHours;",
  "// 呼び出し側",
  "console.log(openHours([3, 4], add, 0));",
];

export function HoursCode({
  time,
  lit,
  underlines,
}: {
  time: number;
  lit: readonly CodeLit[];
  underlines: readonly CodeUnderline[];
}) {
  // 場面では 1 始まりの行番号を書き、CodePane に渡すときだけ 0 始まりにする。
  return (
    <CodePane
      x={24}
      y={272}
      width={976}
      lines={[...hoursLines]}
      time={time}
      lit={lit.map(({ at, lines }) => ({ at, lines: lines.map((line) => line - 1) }))}
      underlines={underlines.map((underline) => ({ ...underline, line: underline.line - 1 }))}
    />
  );
}

export function HoursCanvas({ children }: { children: ReactNode }) {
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
  fontSize = 40,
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

const rows = {
  merge: { y: 170, height: 90 },
  total: { y: 290, height: 120 },
  hours: { y: 440, height: 90 },
} as const;
const labelX = 1070;
const labelWidth = 270;
const boxX = 1360;
const boxWidth = 490;
const callY = 690;
const callHeight = 110;

function Row({
  row,
  name,
  fill,
  stroke,
  strokeWidth,
  color,
  show,
  children,
}: {
  row: keyof typeof rows;
  name: string;
  fill: string;
  stroke: string;
  strokeWidth: number;
  color: string;
  show: number;
  children: ReactNode;
}) {
  const { y, height } = rows[row];
  return (
    <>
      <g opacity={show}>
        <rect
          x={labelX}
          y={y}
          width={labelWidth}
          height={height}
          rx={22}
          fill={fill}
          stroke={stroke}
          strokeWidth={4}
        />
        <Mono x={labelX + labelWidth / 2} y={y + height / 2} fill={color} fontSize={36}>
          {name}
        </Mono>
        <rect
          x={boxX}
          y={y}
          width={boxWidth}
          height={height}
          rx={18}
          fill={white}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </g>
      {children}
    </>
  );
}

/** 値の箱の中の文字。`opacity` が 0 のときは何も出さない。 */
function Value({
  row,
  opacity,
  fontSize,
  children,
}: {
  row: keyof typeof rows;
  opacity: number;
  fontSize: number;
  children: ReactNode;
}) {
  const { y, height } = rows[row];
  return (
    <g opacity={opacity}>
      <Mono x={boxX + boxWidth / 2} y={y + height / 2} fontSize={fontSize}>
        {children}
      </Mono>
    </g>
  );
}

export type HoursDiagramProps = {
  frame: number;
  mergeShow: number;
  totalShow: number;
  hoursShow: number;
  total0: number;
  total3: number;
  total7: number;
  hours3: number;
  hours4: number;
  callShow: number;
  call03: number;
  result3: number;
  call34: number;
  result7: number;
  ring: number;
};

export function HoursDiagram(p: HoursDiagramProps) {
  const total = rows.total;
  return (
    <>
      <g opacity={p.frame}>
        <rect
          x={1040}
          y={80}
          width={840}
          height={520}
          rx={26}
          fill="none"
          stroke={grey}
          strokeWidth={4}
        />
        <text x={1070} y={125} fontSize={36} fontWeight={700} dominantBaseline="central">
          <tspan fontFamily="JetBrains Mono">openHours</tspan>
          <tspan> の中</tspan>
        </text>
      </g>
      <Row
        row="merge"
        name="mergeHours"
        fill={violet}
        stroke={violet}
        strokeWidth={4}
        color={white}
        show={p.mergeShow}
      >
        <Value row="merge" opacity={p.mergeShow} fontSize={44}>
          add
        </Value>
      </Row>
      <Row
        row="total"
        name="totalHours"
        fill={blue}
        stroke={blue}
        strokeWidth={8}
        color={white}
        show={p.totalShow}
      >
        <Value row="total" opacity={p.total0} fontSize={72}>
          0
        </Value>
        <Value row="total" opacity={p.total3} fontSize={72}>
          3
        </Value>
        <Value row="total" opacity={p.total7} fontSize={72}>
          7
        </Value>
      </Row>
      <Row
        row="hours"
        name="hours"
        fill={grey}
        stroke={grey}
        strokeWidth={4}
        color={ink}
        show={p.hoursShow}
      >
        <Value row="hours" opacity={p.hours3} fontSize={52}>
          3
        </Value>
        <Value row="hours" opacity={p.hours4} fontSize={52}>
          4
        </Value>
      </Row>
      <rect
        x={boxX - 8}
        y={total.y - 8}
        width={boxWidth + 16}
        height={total.height + 16}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={p.ring}
      />

      {/* 呼び出し */}
      <g opacity={p.callShow}>
        <text x={1040} y={650} fontSize={36} fontWeight={700} dominantBaseline="central">
          呼び出し
        </text>
        <rect
          x={1040}
          y={callY}
          width={360}
          height={callHeight}
          rx={20}
          fill={white}
          stroke={grey}
          strokeWidth={4}
        />
        <path
          d={`M1410 ${callY + 55} H1466 M1454 ${callY + 43} L1466 ${callY + 55} L1454 ${callY + 67}`}
          fill="none"
          stroke={grey}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={1480}
          y={callY}
          width={400}
          height={callHeight}
          rx={20}
          fill={white}
          stroke={violet}
          strokeWidth={3}
        />
        <text x={1504} y={callY + 55} fontSize={36} dominantBaseline="central">
          戻り値
        </text>
      </g>
      <g opacity={p.call03}>
        <Mono x={1220} y={callY + 55} fontSize={44}>
          add(0, 3)
        </Mono>
      </g>
      <g opacity={p.call34}>
        <Mono x={1220} y={callY + 55} fontSize={44}>
          add(3, 4)
        </Mono>
      </g>
      <g opacity={p.result3}>
        <Mono x={1790} y={callY + 55} fontSize={64}>
          3
        </Mono>
      </g>
      <g opacity={p.result7}>
        <Mono x={1790} y={callY + 55} fontSize={64}>
          7
        </Mono>
      </g>
    </>
  );
}
