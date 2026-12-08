// 場面 2・4 の共通部品 (左にコード、右に図)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 青の見出し auditRows [1060,230,270,60]、青の配列の枠 [1060,310,108,100]、行のカード [1500,300,320,130]。
// 紫の配列の枠 [1060,570,108,100]、紫の見出し noticeRows (配列の下) [1060,690,290,60]。
// 行の写しのカード [1500,555,320,130]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const lineCodeLength = 59;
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

export function AuditCanvas({ children }: { children: ReactNode }) {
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

const cardX = 1500;
const cardW = 320;
const cardH = 130;
const rowCard = { y: 300 };
const copyCard = { y: 555 };
const arrays = {
  blue: { chipY: 230, chipW: 270, y: 310, color: blue, name: "auditRows" },
  violet: { chipY: 690, chipW: 290, y: 570, color: violet, name: "noticeRows" },
} as const;
type ArrayName = keyof typeof arrays;

function Chip({ row, p }: { row: ArrayName; p: number }) {
  const { chipY, chipW, color, name } = arrays[row];
  return (
    <g style={popGroup(p, 1060 + chipW / 2, chipY + 30)}>
      <rect x={1060} y={chipY} width={chipW} height={60} rx={14} fill={color} />
      <text
        x={1060 + chipW / 2}
        y={chipY + 31}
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

function ArrayFrame({ row, p }: { row: ArrayName; p: number }) {
  const { y, color } = arrays[row];
  return (
    <g style={popGroup(p, 1114, y + 50)}>
      <rect
        x={1060}
        y={y}
        width={108}
        height={100}
        rx={18}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <rect
        x={1076}
        y={y + 16}
        width={76}
        height={68}
        rx={10}
        fill="none"
        stroke={color}
        strokeWidth={3}
      />
      <circle cx={1114} cy={y + 50} r={9} fill={color} />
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

/** 配列の枠の要素のマスからカードへ向かう矢印の端点。 */
const arrowFrom = (row: ArrayName): [number, number] => [1162, arrays[row].y + 50];
const arrowTo = {
  blue: [cardX - 8, rowCard.y + 65],
  violet: [cardX + 30, rowCard.y + cardH + 10],
  copy: [cardX - 8, copyCard.y + 65],
} as const satisfies Record<string, [number, number]>;

/** `{ shelf: "B2", aisle: 3 }` のカード。aisle は 0 で 3、1 で 9。 */
function RowCard({
  y,
  aisle,
  p,
  copy = false,
  frame = 0,
}: {
  y: number;
  aisle: number;
  p: number;
  copy?: boolean;
  frame?: number;
}) {
  const left = cardX + 22;
  const text = { fontSize: 30, fontFamily: mono, fontWeight: 700, style: monoStyle } as const;
  return (
    <g style={popGroup(p, cardX + cardW / 2, y + cardH / 2)}>
      <rect
        x={cardX - 10}
        y={y - 10}
        width={cardW + 20}
        height={cardH + 20}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={frame}
      />
      <rect
        x={cardX}
        y={y}
        width={cardW}
        height={cardH}
        rx={14}
        fill={white}
        stroke={copy ? violet : "#9A9AA4"}
        strokeWidth={copy ? 4 : 3}
        strokeDasharray={copy ? "10 8" : undefined}
      />
      <text x={left} y={y + 42} dominantBaseline="central" {...text}>
        {'{ shelf: "B2",'}
      </text>
      <text x={left + 18} y={y + 92} dominantBaseline="central" {...text}>
        {"aisle: "}
      </text>
      <text x={left + 18 + 126} y={y + 92} dominantBaseline="central" {...text} opacity={1 - aisle}>
        3
      </text>
      <text x={left + 18 + 126} y={y + 92} dominantBaseline="central" {...text} opacity={aisle}>
        9
      </text>
      <text x={left + 18 + 162} y={y + 92} dominantBaseline="central" {...text}>
        {"}"}
      </text>
    </g>
  );
}

function Cross({ p, y }: { p: number; y: number }) {
  const cx = cardX + cardW + 36;
  return (
    <g style={popGroup(p, cx, y)} stroke={red} strokeWidth={9} strokeLinecap="round">
      <path
        d={`M${cx - 16} ${y - 16} L${cx + 16} ${y + 16} M${cx + 16} ${y - 16} L${cx - 16} ${y + 16}`}
      />
    </g>
  );
}

function Check({ p, y }: { p: number; y: number }) {
  const cx = cardX + cardW + 36;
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

export type AuditDiagramProps = {
  /** 青の見出し・配列・矢印・カードが出る量。 */
  blueShow?: number;
  /** 行のカードをピンクの枠で強調する量。 */
  cardFrame?: number;
  /** 行のカードの aisle (0 で 3、1 で 9)。 */
  aisle?: number;
  violetChip?: number;
  violetArray?: number;
  /** 紫の矢印が、元のカードへ届く量。 */
  violetToCard?: number;
  /** 行の写しのカードが出る量。 */
  copyShow?: number;
  copyAisle?: number;
  /** 紫の矢印が、写しのカードへ届く量。 */
  violetToCopy?: number;
  /** 青の矢印をピンクで強調する量。 */
  blueGlow?: number;
  cross?: number;
  check?: number;
};

export function AuditDiagram({
  blueShow = 1,
  cardFrame = 0,
  aisle = 0,
  violetChip = 0,
  violetArray = 0,
  violetToCard = 0,
  copyShow = 0,
  copyAisle = 0,
  violetToCopy = 0,
  blueGlow = 0,
  cross = 0,
  check = 0,
}: AuditDiagramProps) {
  return (
    <>
      <Chip row="blue" p={blueShow} />
      <ArrayFrame row="blue" p={blueShow} />
      <Arrow
        from={arrowFrom("blue")}
        to={arrowTo.blue}
        color={pink}
        p={blueGlow * 0.5}
        width={16}
      />
      <Arrow from={arrowFrom("blue")} to={arrowTo.blue} color={blue} p={blueShow} />
      <Chip row="violet" p={violetChip} />
      <ArrayFrame row="violet" p={violetArray} />
      <Arrow from={arrowFrom("violet")} to={arrowTo.violet} color={violet} p={violetToCard} />
      <Arrow from={arrowFrom("violet")} to={arrowTo.copy} color={violet} p={violetToCopy} />
      <RowCard y={rowCard.y} aisle={aisle} p={blueShow} frame={cardFrame} />
      <RowCard y={copyCard.y} aisle={copyAisle} p={copyShow} copy />
      <Cross p={cross} y={rowCard.y + 92} />
      <Check p={check} y={rowCard.y + 92} />
    </>
  );
}
