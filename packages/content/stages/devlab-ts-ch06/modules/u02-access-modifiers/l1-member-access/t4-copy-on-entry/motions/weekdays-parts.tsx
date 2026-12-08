// 場面 2・4 の共通部品 (左にコード、右に図)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 青の札 weekdays [1320,200,270,64]、配列 A の枠 [1230,345,450,130]、マス "月" [1294,365,150,90]、マス "水" [1464,365,150,90]。
// 場面 2 の紫の札 closedWeekdays (配列 A の下) [1275,560,360,64]、✕ (札の右) [1690,592]。
// 場面 4 の配列 B の枠 [1230,585,450,130]、紫の札 (配列 B の下) [1275,800,360,64]、○ (配列 B の右) [1745,650]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const lines = [
  "class Closures {",
  "  readonly closedWeekdays: string[];",
  "  constructor(weekdays: string[]) {",
  "    this.closedWeekdays = weekdays;",
  "  }",
  "}",
  'const weekdays = ["月"];',
  "const closures = new Closures(weekdays);",
  'weekdays.push("水");',
];
export const codePane = { x: 24, y: 257, width: 976, fontSize: 26 } as const;
const grey = "#DDDDE2";
const ink = "#0E0E10";
const red = "#D92D20";
const green = "#12A150";
const white = "#FFFFFF";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const centerX = 1455;
const box = { x: 1230, width: 450, height: 130 };
const cell = { width: 150, height: 90 };
const arrayY = { a: 345, b: 585 } as const;
const blueChip = { y: 200, width: 270 };
const violetChip = { width: 360, a: 560, b: 800 } as const;
type ArrayId = keyof typeof arrayY;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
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

/** 出る要素は 0.94 倍から等倍へのフェードイン (中心 cx, cy)。 */
function popGroup(p: number, cx: number, cy: number) {
  const s = 0.94 + 0.06 * Math.min(1, p);
  return {
    opacity: Math.min(1, p * 1.5),
    transform: `translate(${cx * (1 - s)}px, ${cy * (1 - s)}px) scale(${s})`,
  };
}

function Chip({
  name,
  color,
  y,
  width,
  p,
}: {
  name: string;
  color: string;
  y: number;
  width: number;
  p: number;
}) {
  return (
    <g style={popGroup(p, centerX, y + 32)}>
      <rect x={centerX - width / 2} y={y} width={width} height={64} rx={14} fill={color} />
      <text
        x={centerX}
        y={y + 33}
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
  );
}

function Cell({ x, y, label, p }: { x: number; y: number; label: string; p: number }) {
  return (
    <g style={popGroup(p, x + cell.width / 2, y + cell.height / 2)}>
      <rect
        x={x}
        y={y}
        width={cell.width}
        height={cell.height}
        rx={14}
        fill="#F4F4F6"
        stroke={grey}
        strokeWidth={3}
      />
      <text
        x={x + cell.width / 2}
        y={y + cell.height / 2 + 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={japanese}
        fontSize={56}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
}

/** 角かっこ付きの横長の枠 (配列)。second が 1 で 2 つ目のマス "水" が出る。 */
function ArrayBox({
  id,
  p,
  second = 0,
  focus = 0,
}: {
  id: ArrayId;
  p: number;
  second?: number;
  focus?: number;
}) {
  const y = arrayY[id];
  const { x, width, height } = box;
  const bracket = (dx: number, tip: number) =>
    `M ${x + dx + tip} ${y + 18} H ${x + dx} V ${y + height - 18} H ${x + dx + tip}`;
  return (
    <g style={popGroup(p, centerX, y + height / 2)}>
      <rect
        x={x - 12}
        y={y - 12}
        width={width + 24}
        height={height + 24}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <path
        d={bracket(20, 18)}
        fill="none"
        stroke={ink}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={bracket(width - 20, -18)}
        fill="none"
        stroke={ink}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Cell x={x + 64} y={y + 20} label="月" p={1} />
      <Cell x={x + 234} y={y + 20} label="水" p={second} />
    </g>
  );
}

function Arrow({
  from,
  to,
  color,
  p,
  width = 6,
}: {
  from: [number, number];
  to: [number, number];
  color: string;
  p: number;
  width?: number;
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
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={p}
    />
  );
}

function Cross({ p, cx, cy }: { p: number; cx: number; cy: number }) {
  return (
    <g style={popGroup(p, cx, cy)} stroke={red} strokeWidth={9} strokeLinecap="round">
      <path
        d={`M${cx - 16} ${cy - 16} L${cx + 16} ${cy + 16} M${cx + 16} ${cy - 16} L${cx - 16} ${cy + 16}`}
      />
    </g>
  );
}

function Check({ p, cx, cy }: { p: number; cx: number; cy: number }) {
  return (
    <g
      style={popGroup(p, cx, cy)}
      fill="none"
      stroke={green}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx={cx} cy={cy} r={26} />
      <path d={`M${cx - 12} ${cy} L${cx - 3} ${cy + 10} L${cx + 13} ${cy - 10}`} />
    </g>
  );
}

export type WeekdaysDiagramProps = {
  /** 青の札・配列 A・青の矢印が出る量。 */
  blueShow?: number;
  /** 配列 A の 2 つ目のマス "水" が出る量。 */
  secondA?: number;
  /** 配列 A をピンクの枠で強調する量。 */
  frameA?: number;
  /** 配列 B (コピー) が出る量。 */
  arrayB?: number;
  /** 紫の札と矢印が出る量。 */
  violetShow?: number;
  /** 紫の矢印の向き先。a = 配列 A、b = 配列 B。 */
  target?: ArrayId;
  /** 配列 B をピンクの枠で強調する量。 */
  frameB?: number;
  /** 紫の矢印をピンクで強調する量。 */
  violetGlow?: number;
  cross?: number;
  check?: number;
};

export function WeekdaysDiagram({
  blueShow = 1,
  secondA = 0,
  frameA = 0,
  arrayB = 0,
  violetShow = 0,
  target = "a",
  frameB = 0,
  violetGlow = 0,
  cross = 0,
  check = 0,
}: WeekdaysDiagramProps) {
  const chipY = violetChip[target];
  const targetBottom = arrayY[target] + box.height;
  const violetFrom: [number, number] = [centerX, chipY - 6];
  const violetTo: [number, number] = [centerX, targetBottom + 12];
  const blueFrom: [number, number] = [centerX, blueChip.y + 64 + 6];
  const blueTo: [number, number] = [centerX, arrayY.a - 10];
  return (
    <>
      <Chip name="weekdays" color={blue} y={blueChip.y} width={blueChip.width} p={blueShow} />
      <Arrow from={blueFrom} to={blueTo} color={blue} p={blueShow} />
      <ArrayBox id="a" p={blueShow} second={secondA} focus={frameA} />
      <ArrayBox id="b" p={arrayB} focus={frameB} />
      <Arrow from={violetFrom} to={violetTo} color={pink} p={violetGlow * 0.5} width={16} />
      <Arrow from={violetFrom} to={violetTo} color={violet} p={violetShow} />
      <Chip
        name="closedWeekdays"
        color={violet}
        y={chipY}
        width={violetChip.width}
        p={violetShow}
      />
      <Cross p={cross} cx={centerX + violetChip.width / 2 + 56} cy={chipY + 32} />
      <Check p={check} cx={box.x + box.width + 66} cy={arrayY.b + box.height / 2} />
    </>
  );
}
