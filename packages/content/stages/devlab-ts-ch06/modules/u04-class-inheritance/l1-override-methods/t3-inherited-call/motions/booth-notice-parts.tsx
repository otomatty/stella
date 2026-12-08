// 場面 2・5 の共通部品 (左にコード、右に図)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 青の箱 BoothUse [1060,230,480,240]、名前の札 [1084,200,250,60]、行 maxMinutes [1080,290,440,60]、行 notice [1080,380,440,60]。
// 紫の箱 QuietBooth [1060,600,480,150]、名前の札 [1084,570,290,60]、行 maxMinutes [1080,660,440,60]。
// extends の矢印は [1480,596] から [1480,474]、ラベル [1350,518,118,32]。
// this の札 [1620,440,260,100]、結果の札 [1620,640,260,84]。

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
const monoStyle = {
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const lines = [
  "class BoothUse {",
  "  maxMinutes(): number { return 60; }",
  "  notice(): string {",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 表示するコードの文字列
  "    return `${this.maxMinutes()} 分まで`;",
  "  }",
  "}",
  "class QuietBooth extends BoothUse {",
  "  override maxMinutes(): number { return 30; }",
  "}",
  "new QuietBooth().notice();",
];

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

const boxX = 1060;
const boxW = 480;
const rowX = 1080;
const rowW = 440;
const rowH = 60;
const blueBox = { y: 230, h: 240, chipY: 200, chipW: 250 };
const violetBox = { y: 600, h: 150, chipY: 570, chipW: 290 };
const rows = {
  blueMax: { y: 290, label: "maxMinutes → 60" },
  blueNotice: { y: 380, label: "notice" },
  violetMax: { y: 660, label: "maxMinutes → 30" },
} as const;
type RowName = keyof typeof rows;
const thisCard = { x: 1620, y: 440, w: 260, h: 100 };
const resultCard = { x: 1620, y: 640, w: 260, h: 84 };
const extendsX = 1480;

function Chip({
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

function Box({ y, h, color, p }: { y: number; h: number; color: string; p: number }) {
  return (
    <g style={popGroup(p, boxX + boxW / 2, y + h / 2)}>
      <rect
        x={boxX}
        y={y}
        width={boxW}
        height={h}
        rx={18}
        fill={white}
        stroke={color}
        strokeWidth={5}
      />
    </g>
  );
}

function Row({ name, p, frame }: { name: RowName; p: number; frame: number }) {
  const { y, label } = rows[name];
  return (
    <g style={popGroup(p, rowX + rowW / 2, y + rowH / 2)}>
      <rect x={rowX} y={y} width={rowW} height={rowH} rx={10} fill="#F1F1F4" />
      <text
        x={rowX + 24}
        y={y + rowH / 2 + 1}
        fontSize={30}
        fontFamily={`${mono}, ${japanese}`}
        fontWeight={700}
        dominantBaseline="central"
        style={monoStyle}
      >
        {label}
      </text>
      <rect
        x={rowX - 8}
        y={y - 8}
        width={rowW + 16}
        height={rowH + 16}
        rx={14}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

export function Arrow({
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

function ThisCard({ p, mix }: { p: number; mix: number }) {
  const { x, y, w, h } = thisCard;
  const layer = (color: string, text: string, opacity: number) => (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={color} />
      <text
        x={x + w / 2}
        y={y + 34}
        fontSize={32}
        fontFamily={mono}
        fontWeight={700}
        fill={white}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        this
      </text>
      <text
        x={x + w / 2}
        y={y + 72}
        fontSize={24}
        fontFamily={`${mono}, ${japanese}`}
        fontWeight={700}
        fill={white}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
  return (
    <g style={popGroup(p, x + w / 2, y + h / 2)}>
      {layer(violet, "QuietBooth の値", 1 - mix)}
      {layer(blue, "BoothUse の値", mix)}
    </g>
  );
}

function ResultCard({ text, color, p }: { text: string; color: string; p: number }) {
  const { x, y, w, h } = resultCard;
  return (
    <g style={popGroup(p, x + w / 2, y + h / 2)}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={white} stroke={color} strokeWidth={5} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 1}
        fontSize={30}
        fontFamily={`${mono}, ${japanese}`}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
}

export type BoothDiagramProps = {
  blueShow?: number;
  blueMax?: number;
  blueNotice?: number;
  violetShow?: number;
  /** 行をピンクの枠で強調する量。 */
  frameVioletMax?: number;
  frameBlueMax?: number;
  thisShow?: number;
  /** this の札の地。0 で紫、1 で青。 */
  thisMix?: number;
  arrowViolet?: number;
  arrowBlue?: number;
  resultViolet?: number;
  resultBlue?: number;
};

export function BoothDiagram({
  blueShow = 1,
  blueMax = 1,
  blueNotice = 1,
  violetShow = 1,
  frameVioletMax = 0,
  frameBlueMax = 0,
  thisShow = 0,
  thisMix = 0,
  arrowViolet = 0,
  arrowBlue = 0,
  resultViolet = 0,
  resultBlue = 0,
}: BoothDiagramProps) {
  const from: [number, number] = [thisCard.x - 4, thisCard.y + 30];
  return (
    <>
      <Box y={blueBox.y} h={blueBox.h} color={blue} p={blueShow} />
      <Chip
        x={1084}
        y={blueBox.chipY}
        w={blueBox.chipW}
        name="BoothUse"
        color={blue}
        p={blueShow}
      />
      <Row name="blueMax" p={blueMax} frame={frameBlueMax} />
      <Row name="blueNotice" p={blueNotice} frame={0} />
      <Box y={violetBox.y} h={violetBox.h} color={violet} p={violetShow} />
      <Chip
        x={1084}
        y={violetBox.chipY}
        w={violetBox.chipW}
        name="QuietBooth"
        color={violet}
        p={violetShow}
      />
      <Row name="violetMax" p={violetShow} frame={frameVioletMax} />
      <g opacity={violetShow}>
        <Arrow
          from={[extendsX, violetBox.y - 4]}
          to={[extendsX, blueBox.y + blueBox.h + 4]}
          color="#9A9AA4"
          p={1}
          width={4}
        />
        <text
          x={extendsX - 14}
          y={534}
          fontSize={28}
          fontFamily={mono}
          fill="#6B6B76"
          textAnchor="end"
          dominantBaseline="central"
          style={monoStyle}
        >
          extends
        </text>
      </g>
      <ThisCard p={thisShow} mix={thisMix} />
      <Arrow
        from={from}
        to={[rowX + rowW + 8, rows.violetMax.y + rowH / 2]}
        color={pink}
        p={arrowViolet}
      />
      <Arrow
        from={from}
        to={[rowX + rowW + 8, rows.blueMax.y + rowH / 2]}
        color={pink}
        p={arrowBlue}
      />
      <ResultCard text={'"30 分まで"'} color={violet} p={resultViolet} />
      <ResultCard text={'"60 分まで"'} color={blue} p={resultBlue} />
    </>
  );
}
