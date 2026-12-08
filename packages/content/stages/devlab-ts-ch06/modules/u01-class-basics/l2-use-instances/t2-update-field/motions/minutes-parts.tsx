// 場面 1・2・5 の共通部品 (60 分の帯・session の箱・値のマス)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 場面 1 (帯): [410,565,1100,80]、0 分 / 60 分の文字は帯の上 (y 520〜555)。
// 場面 2・5 (右の図): session の箱 [1040,250,820,210]、青の札 [1068,335,270,70]、値のマス [1400,340,190,90]、
//   帯 [1060,520,780,70]、目盛りの文字 (帯の下 y 600〜650)、紫の札「戻り値」 [1060,700,250,70]、戻り値のマス [1360,690,200,90]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const white = "#FFFFFF";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
export const monoStyle = { fontVariantLigatures: "none" } as const;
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

/** 出る要素は 0.94 倍から等倍へのフェードイン (中心 cx, cy)。 */
export function pop(p: number, cx: number, cy: number) {
  const s = 0.94 + 0.06 * Math.min(1, p);
  return {
    opacity: Math.min(1, p * 1.5),
    transform: `translate(${cx * (1 - s)}px, ${cy * (1 - s)}px) scale(${s})`,
  };
}

export function Canvas({ children, clear }: { children: ReactNode; clear?: boolean }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily={japanese}
      fill={ink}
      style={{ backgroundColor: clear ? "transparent" : white }}
    >
      {children}
    </svg>
  );
}

export type BandProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  /** 目盛り (0 分・60 分) の文字の中心の y。 */
  labelY: number;
  labelSize: number;
  /** 使った 15 分・10 分のブロックが出る量。 */
  first?: number;
  second?: number;
  /** 残りを紫の破線で囲む量 (dashed) と、紫で塗る量 (fill)。 */
  dashed?: number;
  fill?: number;
  /** 破線の中の「残り」の文字、塗った中の「35 分」の文字が出る量。 */
  restText?: number;
  leftText?: number;
  /** 帯の全体が出る量。 */
  show?: number;
  blockSize: number;
  /** 目盛りの文字の下に白い地を敷く (背景の絵に重なるとき)。 */
  labelBg?: boolean;
};

/** 横長の 60 分の帯。左から 15 分・10 分の青のブロック、残りは 35 分ぶん。 */
export function Band({
  x,
  y,
  width,
  height,
  labelY,
  labelSize,
  blockSize,
  first = 0,
  second = 0,
  dashed = 0,
  fill = 0,
  restText = 0,
  leftText = 0,
  show = 1,
  labelBg = false,
}: BandProps) {
  const unit = width / 60;
  const restX = x + 25 * unit;
  const restW = 35 * unit;
  const block = (start: number, minutes: number, p: number, label: string) => (
    <g style={pop(p, x + (start + minutes / 2) * unit, y + height / 2)}>
      <rect x={x + start * unit} y={y} width={minutes * unit} height={height} fill={blue} />
      <text
        x={x + (start + minutes / 2) * unit}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={blockSize}
        fontWeight={700}
        fill={white}
      >
        {label}
      </text>
    </g>
  );
  return (
    <g>
      <g style={pop(show, x + width / 2, y + height / 2)}>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={white}
          stroke={grey}
          strokeWidth={5}
        />
        {labelBg && (
          <>
            <rect x={x - 8} y={labelY - 24} width={86} height={48} rx={10} fill={white} />
            <rect x={x + width - 98} y={labelY - 24} width={106} height={48} rx={10} fill={white} />
          </>
        )}
        <text x={x} y={labelY} fontSize={labelSize} dominantBaseline="central" fill={ink}>
          0 分
        </text>
        <text
          x={x + width}
          y={labelY}
          fontSize={labelSize}
          dominantBaseline="central"
          textAnchor="end"
          fill={ink}
        >
          60 分
        </text>
      </g>
      {block(0, 15, first, "15 分")}
      {block(15, 10, second, "10 分")}
      <rect
        x={x + 15 * unit - 2}
        y={y}
        width={4}
        height={height}
        fill={white}
        opacity={Math.min(1, second * 1.5)}
      />
      <g opacity={fill}>
        <rect x={restX} y={y} width={restW} height={height} fill={violet} />
      </g>
      <rect
        x={restX + 8}
        y={y + 8}
        width={restW - 16}
        height={height - 16}
        rx={10}
        fill="none"
        stroke={violet}
        strokeWidth={4}
        strokeDasharray="14 10"
        opacity={dashed * (1 - fill)}
      />
      <text
        x={restX + restW / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={blockSize}
        fontWeight={700}
        fill={violet}
        opacity={restText * (1 - fill)}
      >
        残り
      </text>
      <text
        x={restX + restW / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={blockSize}
        fontWeight={700}
        fill={white}
        opacity={leftText}
      >
        35 分
      </text>
    </g>
  );
}

export const sideBand = { x: 1060, y: 520, width: 780, height: 70 };
export const sideBandProps = { ...sideBand, labelY: 625, labelSize: 30, blockSize: 32 };

/** session の箱と青の札。 */
export function SessionBox({ show }: { show: number }) {
  return (
    <g style={pop(show, 1450, 340)}>
      <rect
        x={1040}
        y={250}
        width={820}
        height={210}
        rx={20}
        fill={white}
        stroke={grey}
        strokeWidth={5}
      />
      <text
        x={1068}
        y={284}
        fontSize={32}
        fontFamily={mono}
        fontWeight={700}
        style={monoStyle}
        dominantBaseline="central"
      >
        session
      </text>
      <rect x={1068} y={335} width={270} height={70} rx={18} fill={blue} />
      <text
        x={1203}
        y={370}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={34}
        fontFamily={mono}
        style={monoStyle}
        fill={white}
      >
        usedMinutes
      </text>
    </g>
  );
}

/** 値のマス (x 1400〜1590)。values は [文字, 不透明度] の列。focus はピンクの枠の濃さ。 */
export function ValueCell({
  show,
  values,
  focus,
}: {
  show: number;
  values: [string, number][];
  focus: number;
}) {
  return (
    <g style={pop(show, 1495, 385)}>
      <rect
        x={1388}
        y={328}
        width={214}
        height={114}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
      <rect
        x={1400}
        y={340}
        width={190}
        height={90}
        rx={14}
        fill="#F4F4F6"
        stroke={grey}
        strokeWidth={3}
      />
      {values.map(([text, opacity]) => (
        <text
          key={text}
          x={1495}
          y={385}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={56}
          fontWeight={700}
          fontFamily={mono}
          style={monoStyle}
          opacity={opacity}
        >
          {text}
        </text>
      ))}
    </g>
  );
}

/** 紫の札「戻り値」と戻り値のマス。 */
export function ReturnRow({ show, value }: { show: number; value: number }) {
  return (
    <g style={pop(show, 1310, 735)}>
      <rect x={1060} y={700} width={250} height={70} rx={18} fill={violet} />
      <text
        x={1185}
        y={735}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={36}
        fontWeight={700}
        fill={white}
      >
        戻り値
      </text>
      <rect
        x={1360}
        y={690}
        width={200}
        height={90}
        rx={14}
        fill={white}
        stroke={violet}
        strokeWidth={5}
      />
      <text
        x={1460}
        y={735}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={56}
        fontWeight={700}
        fontFamily={mono}
        style={monoStyle}
        opacity={value}
      >
        35
      </text>
    </g>
  );
}
