// 場面 3 の共通部品 (左にコード、右に図)。文と動きの対応は widths-trace.tsx の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 見出し [1060,190,500,44]、枠 [1044,250,832,370]、青の札 widths [1064,359,190,72]、
// 青の箱 [1300,310,270,170] (カード [1310,320,250,150])、
// 紫の札 calc [1064,514,150,72]、求めた幅の箱 [1300,514,130,72]、
// 灰の札 code [1064,648,160,64]・key [1064,728,160,64]・saved [1064,808,160,64]、
// 灰の箱 [1250,648〜808,320〜330,64]。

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

export function WidthsCanvas({ children }: { children: ReactNode }) {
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

function Mono({
  x,
  y,
  size,
  fill = ink,
  anchor = "middle",
  children,
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  anchor?: "start" | "middle";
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
      textAnchor={anchor}
      dominantBaseline="central"
      style={monoStyle}
    >
      {children}
    </text>
  );
}

function NameChip({
  x,
  y,
  width,
  height,
  name,
  color,
  opacity = 1,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx={20} fill={color} />
      <Mono x={x + width / 2} y={y + height / 2} size={36} fill={color === grey ? ink : white}>
        {name}
      </Mono>
    </g>
  );
}

function Arrow({
  x1,
  x2,
  y,
  color,
  opacity,
}: {
  x1: number;
  x2: number;
  y: number;
  color: string;
  opacity: number;
}) {
  return (
    <path
      d={`M${x1} ${y} H${x2} M${x2 - 14} ${y - 10} L${x2} ${y} L${x2 - 14} ${y + 10}`}
      stroke={color}
      strokeWidth={6}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
    />
  );
}

/** たとえの場面と同じ見た目のカード「棚札:C3 / 4」。 */
function WidthCard({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={150}
        rx={16}
        fill={white}
        stroke={grey}
        strokeWidth={3}
      />
      <text
        x={x + 125}
        y={y + 36}
        fontSize={30}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
      >
        棚札:C3
      </text>
      <Mono x={x + 125} y={y + 105} size={64}>
        4
      </Mono>
    </g>
  );
}

function ValueRow({
  y,
  name,
  value,
  oldValue,
  swap,
  appear,
  focus,
}: {
  y: number;
  name: string;
  value: string;
  oldValue?: string;
  /** 0 → 1 で oldValue を消してから value を出す。 */
  swap: number;
  appear: number;
  focus: number;
}) {
  const hideOld = 1 - interpolate(swap, [0, 0.5], [0, 1], clamp);
  const showNew = interpolate(swap, [0.5, 1], [0, 1], clamp);
  return (
    <g>
      <NameChip
        x={1064}
        y={y}
        width={160}
        height={64}
        name={name}
        color={grey}
        opacity={Math.max(appear, 0)}
      />
      <g opacity={appear}>
        <rect
          x={1250}
          y={y}
          width={320}
          height={64}
          rx={16}
          fill={white}
          stroke={grey}
          strokeWidth={5}
        />
        <rect
          x={1240}
          y={y - 10}
          width={340}
          height={84}
          rx={22}
          fill="none"
          stroke={pink}
          strokeWidth={5}
          opacity={focus}
        />
      </g>
      {oldValue !== undefined ? (
        <g opacity={appear * hideOld}>
          <Mono x={1410} y={y + 32} size={38}>
            {oldValue}
          </Mono>
        </g>
      ) : null}
      <g opacity={appear * (oldValue !== undefined ? showNew : 1)}>
        <Mono x={1410} y={y + 32} size={38}>
          {value}
        </Mono>
      </g>
    </g>
  );
}

export function WidthsDiagram({
  frame,
  header,
  headerSecond,
  code,
  keyRow,
  saved,
  savedSecond,
  savedFocus,
  card,
  calcResult,
  calcFade,
}: {
  /** 枠・青の札・箱・紫の札を出す。 */
  frame: number;
  /** 見出し「1 回目」の表示と、「2 回目」への切り替え。 */
  header: number;
  headerSecond: number;
  code: number;
  keyRow: number;
  saved: number;
  savedSecond: number;
  savedFocus: number;
  card: number;
  calcResult: number;
  calcFade: number;
}) {
  const firstHeader = header * (1 - interpolate(headerSecond, [0, 0.5], [0, 1], clamp));
  const secondHeader = interpolate(headerSecond, [0.5, 1], [0, 1], clamp);
  const calcOpacity = 1 - 0.65 * calcFade;
  return (
    <>
      <g opacity={firstHeader}>
        <Mono x={1060} y={212} size={34} anchor="start">
          1 回目 widthOf("C3")
        </Mono>
      </g>
      <g opacity={secondHeader}>
        <Mono x={1060} y={212} size={34} anchor="start">
          2 回目 widthOf("C3")
        </Mono>
      </g>
      <g opacity={frame}>
        <rect
          x={1044}
          y={250}
          width={832}
          height={370}
          rx={24}
          fill="none"
          stroke={ink}
          strokeWidth={4}
          strokeDasharray="12 12"
        />
        <text x={1080} y={286} fontSize={32}>
          <tspan fontFamily={mono} fontWeight={700}>
            keepWidths
          </tspan>
          {" の中"}
        </text>
        <NameChip x={1064} y={359} width={190} height={72} name="widths" color={blue} />
        <Arrow x1={1262} x2={1292} y={395} color={blue} opacity={1} />
        <rect
          x={1300}
          y={310}
          width={270}
          height={170}
          rx={20}
          fill={white}
          stroke={grey}
          strokeWidth={6}
        />
        <g opacity={1 - card}>
          <Mono x={1435} y={395} size={44}>
            {"{ }"}
          </Mono>
        </g>
        <NameChip
          x={1064}
          y={514}
          width={150}
          height={72}
          name="calc"
          color={violet}
          opacity={calcOpacity}
        />
      </g>
      <WidthCard x={1310} y={320} opacity={card} />
      <g opacity={calcResult * calcOpacity}>
        <Arrow x1={1222} x2={1292} y={550} color={violet} opacity={1} />
        <rect
          x={1300}
          y={514}
          width={130}
          height={72}
          rx={16}
          fill={white}
          stroke={violet}
          strokeWidth={5}
        />
        <Mono x={1365} y={550} size={48}>
          4
        </Mono>
      </g>
      <ValueRow y={648} name="code" value={'"C3"'} swap={1} appear={code} focus={0} />
      <ValueRow y={728} name="key" value={'"棚札:C3"'} swap={1} appear={keyRow} focus={0} />
      <ValueRow
        y={808}
        name="saved"
        value="4"
        oldValue="undefined"
        swap={savedSecond}
        appear={saved}
        focus={savedFocus}
      />
    </>
  );
}
