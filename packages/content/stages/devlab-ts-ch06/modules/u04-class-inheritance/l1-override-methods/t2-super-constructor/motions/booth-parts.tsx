// 場面 1・2 の共通部品 (色・札・時刻の取り方・場面 2 の図)。文と動きの対応は各場面の先頭を参照。
// 場面 2 の図の矩形 [x, y, 幅, 高さ]
// 枠 booth [1130,300,690,340]、見出し「booth」 [1160,316,200,44]。
// 上の段: 札 roomCode [1160,390,230,60]、値のマス [1430,380,360,80]、丸数字 ① 中心 (1085,420)。
// 下の段: 札 maxReaders [1160,520,290,60]、値のマス [1480,510,310,80]、丸数字 ② 中心 (1085,550)。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
const white = "#FFFFFF";
export const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export function Canvas({ children, clear = false }: { children: ReactNode; clear?: boolean }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily={japanese}
      fill={ink}
      style={clear ? undefined : { backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

/** 出る要素は 0.94 倍から等倍へのフェードイン (中心 cx, cy)。 */
export function popGroup(p: number, cx: number, cy: number) {
  const s = 0.94 + 0.06 * Math.min(1, p);
  return {
    opacity: Math.min(1, p * 1.5),
    transform: `translate(${cx * (1 - s)}px, ${cy * (1 - s)}px) scale(${s})`,
  };
}

/** 名前の付箋 (少し傾ける)。 */
export function Chip({
  x,
  y,
  w,
  name,
  color,
  p,
}: {
  x: number;
  y: number;
  w: number;
  name: string;
  color: string;
  p: number;
}) {
  return (
    <g style={popGroup(p, x + w / 2, y + 30)}>
      <g transform={`rotate(-3 ${x + w / 2} ${y + 30})`}>
        <rect x={x} y={y} width={w} height={60} rx={8} fill={color} />
        <text
          x={x + w / 2}
          y={y + 31}
          fontSize={36}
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

const rowsAt = {
  parent: { chipY: 390, cellY: 380, chipW: 230, cellX: 1430, cellW: 360, num: 420 },
  child: { chipY: 520, cellY: 510, chipW: 290, cellX: 1480, cellW: 310, num: 550 },
} as const;

function Row({
  row,
  name,
  color,
  value,
  order,
  show,
  set,
  numeral,
}: {
  row: keyof typeof rowsAt;
  name: string;
  color: string;
  value: string;
  order: string;
  show: number;
  set: number;
  numeral: number;
}) {
  const r = rowsAt[row];
  return (
    <>
      <Chip x={1160} y={r.chipY} w={r.chipW} name={name} color={color} p={show} />
      <g style={popGroup(show, r.cellX + r.cellW / 2, r.cellY + 40)}>
        <rect
          x={r.cellX}
          y={r.cellY}
          width={r.cellW}
          height={80}
          rx={10}
          fill="#F1F1F4"
          stroke={grey}
          strokeWidth={3}
        />
      </g>
      <text
        x={r.cellX + r.cellW / 2}
        y={r.cellY + 42}
        fontSize={44}
        fontFamily={mono}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        style={{ ...monoStyle, ...popGroup(set, r.cellX + r.cellW / 2, r.cellY + 40) }}
      >
        {value}
      </text>
      <g style={popGroup(numeral, 1085, r.num)}>
        <circle cx={1085} cy={r.num} r={28} fill={pink} />
        <text
          x={1085}
          y={r.num + 1}
          fontSize={34}
          fontFamily={japanese}
          fontWeight={700}
          fill={white}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {order}
        </text>
      </g>
    </>
  );
}

export type BoothDiagramProps = {
  show?: number;
  parentSet?: number;
  childSet?: number;
  parentNumeral?: number;
  childNumeral?: number;
};

export function BoothDiagram({
  show = 1,
  parentSet = 0,
  childSet = 0,
  parentNumeral = 0,
  childNumeral = 0,
}: BoothDiagramProps) {
  return (
    <>
      <g style={popGroup(show, 1475, 470)}>
        <rect
          x={1130}
          y={300}
          width={690}
          height={340}
          rx={18}
          fill={white}
          stroke="#9A9AA4"
          strokeWidth={5}
        />
        <text
          x={1160}
          y={338}
          fontSize={36}
          fontFamily={mono}
          fontWeight={700}
          fill="#6B6B76"
          dominantBaseline="central"
          style={monoStyle}
        >
          booth
        </text>
      </g>
      <Row
        row="parent"
        name="roomCode"
        color={blue}
        value={'"R2"'}
        order="1"
        show={show}
        set={parentSet}
        numeral={parentNumeral}
      />
      <Row
        row="child"
        name="maxReaders"
        color={violet}
        value="4"
        order="2"
        show={show}
        set={childSet}
        numeral={childNumeral}
      />
    </>
  );
}
