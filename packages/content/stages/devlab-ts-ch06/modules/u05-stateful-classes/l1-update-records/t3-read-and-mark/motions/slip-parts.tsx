// 場面 2 の共通部品 (右の図)。文と動きの対応は slip-mark-found.tsx の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 青の札 slips [1060,230,200,60]、配列の枠 [1060,310,108,100]、カード [1480,290,400,170]。
// 紫の札 slip [1480,560,160,60]。紫の見出し 戻り値 [1060,720,200,60]、値のマス [1290,712,200,76]。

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

export function SlipCanvas({ children }: { children: ReactNode }) {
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

const cardX = 1480;
const cardY = 290;
const cardW = 400;
const cardH = 170;

function Chip({
  name,
  color,
  x,
  y,
  w,
  p,
}: {
  name: string;
  color: string;
  x: number;
  y: number;
  w: number;
  p: number;
}) {
  return (
    <g style={popGroup(p, x + w / 2, y + 30)}>
      <rect x={x} y={y} width={w} height={60} rx={14} fill={color} />
      <text
        x={x + w / 2}
        y={y + 31}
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

function SlipCard({
  p,
  frame,
  collected,
  collectedFrame,
}: {
  p: number;
  frame: number;
  collected: number;
  collectedFrame: number;
}) {
  const left = cardX + 24;
  const text = { fontSize: 30, fontFamily: mono, fontWeight: 700, style: monoStyle } as const;
  const rows = [cardY + 38, cardY + 85, cardY + 132];
  return (
    <g style={popGroup(p, cardX + cardW / 2, cardY + cardH / 2)}>
      <rect
        x={cardX}
        y={cardY}
        width={cardW}
        height={cardH}
        rx={14}
        fill={white}
        stroke="#9A9AA4"
        strokeWidth={3}
      />
      <rect
        x={cardX + 10}
        y={rows[0] - 24}
        width={cardW - 20}
        height={48}
        rx={10}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={frame}
      />
      <rect
        x={cardX + 10}
        y={rows[2] - 24}
        width={cardW - 20}
        height={48}
        rx={10}
        fill="none"
        stroke={pink}
        strokeWidth={4}
        opacity={collectedFrame}
      />
      <text x={left} y={rows[0]} dominantBaseline="central" {...text}>
        code: 12
      </text>
      <text x={left} y={rows[1]} dominantBaseline="central" {...text}>
        {'shelf: "B2"'}
      </text>
      <text x={left} y={rows[2]} dominantBaseline="central" {...text} opacity={1 - collected}>
        collected: false
      </text>
      <text x={left} y={rows[2]} dominantBaseline="central" {...text} opacity={collected}>
        collected: true
      </text>
    </g>
  );
}

export type SlipDiagramProps = {
  blueShow?: number;
  /** code: 12 の行をピンクの枠で強調する量。 */
  codeFrame?: number;
  violetChip?: number;
  violetToCard?: number;
  /** collected が false から true になる量。 */
  collected?: number;
  blueGlow?: number;
  collectedFrame?: number;
  /** 戻り値の見出しとマスが出る量。 */
  resultShow?: number;
  /** マスに "B2" が入る量。 */
  resultValue?: number;
};

export function SlipDiagram({
  blueShow = 1,
  codeFrame = 0,
  violetChip = 0,
  violetToCard = 0,
  collected = 0,
  blueGlow = 0,
  collectedFrame = 0,
  resultShow = 0,
  resultValue = 0,
}: SlipDiagramProps) {
  const from: [number, number] = [1162, 360];
  const to: [number, number] = [cardX - 8, 375];
  return (
    <>
      <Chip name="slips" color={blue} x={1060} y={230} w={200} p={blueShow} />
      <g style={popGroup(blueShow, 1114, 360)}>
        <rect
          x={1060}
          y={310}
          width={108}
          height={100}
          rx={18}
          fill={white}
          stroke={grey}
          strokeWidth={6}
        />
        <rect
          x={1076}
          y={326}
          width={76}
          height={68}
          rx={10}
          fill="none"
          stroke={blue}
          strokeWidth={3}
        />
        <circle cx={1114} cy={360} r={9} fill={blue} />
      </g>
      <Arrow from={from} to={to} color={pink} p={blueGlow * 0.5} width={16} />
      <Arrow from={from} to={to} color={blue} p={blueShow} />
      <SlipCard
        p={blueShow}
        frame={codeFrame}
        collected={collected}
        collectedFrame={collectedFrame}
      />
      <Chip name="slip" color={violet} x={cardX} y={560} w={160} p={violetChip} />
      <Arrow
        from={[cardX + 100, 552]}
        to={[cardX + 100, cardY + cardH + 8]}
        color={violet}
        p={violetToCard}
      />
      <g style={popGroup(resultShow, 1160, 750)}>
        <rect x={1060} y={720} width={200} height={60} rx={14} fill={violet} />
        <text
          x={1160}
          y={751}
          fontSize={34}
          fontWeight={700}
          fill={white}
          textAnchor="middle"
          dominantBaseline="central"
        >
          戻り値
        </text>
        <rect
          x={1290}
          y={712}
          width={200}
          height={76}
          rx={14}
          fill={white}
          stroke={violet}
          strokeWidth={4}
        />
      </g>
      <text
        x={1390}
        y={751}
        fontSize={36}
        fontFamily={mono}
        fontWeight={700}
        fill={violet}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
        opacity={resultValue}
      >
        {'"B2"'}
      </text>
    </>
  );
}
