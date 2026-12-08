// 場面 2・3 の共通部品 (display の枠・青と紫の名前の札・値のマス・案内の札)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 枠 [1040,300,820,320]、見出し「display」 (x 1068, y 334)、
// 青の札 [1068,390,320,70]、青の値のマス [1420,380,300,90]、紫の札 [1068,500,320,70]、紫の値のマス [1420,490,300,90]。
// 案内の札 (場面 1) [410,495,440,150]。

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

/** 案内の札 (天板の上に立つ横長の白い札)。text が複数なら、alpha の濃さで重ねる。 */
export function Sign({
  x,
  y,
  width,
  height,
  texts,
  show,
  dashed,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  texts: [string, number][];
  show: number;
  dashed?: boolean;
}) {
  return (
    <g style={pop(show, x + width / 2, y + height / 2)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={18}
        fill={white}
        stroke={dashed ? pink : grey}
        strokeWidth={dashed ? 5 : 6}
        strokeDasharray={dashed ? "16 10" : undefined}
      />
      {texts.map(([text, opacity]) => (
        <text
          key={text}
          x={x + width / 2}
          y={y + height / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={64}
          fontWeight={700}
          opacity={opacity}
        >
          {text}
        </text>
      ))}
    </g>
  );
}

const boxX = 1040;
const boxY = 300;

/** display の枠 (見出し付き)。 */
export function DisplayBox({ show }: { show: number }) {
  return (
    <g style={pop(show, boxX + 410, boxY + 160)}>
      <rect
        x={boxX}
        y={boxY}
        width={820}
        height={320}
        rx={20}
        fill={white}
        stroke={grey}
        strokeWidth={5}
      />
      <text
        x={boxX + 28}
        y={boxY + 36}
        fontSize={32}
        fontFamily={mono}
        fontWeight={700}
        style={monoStyle}
        dominantBaseline="central"
      >
        display
      </text>
    </g>
  );
}

export const rowY = { initial: 390, current: 500 } as const;

/** 名前の札 (青 = initialNotice、紫 = notice)。 */
export function NameTag({ kind, show }: { kind: "initial" | "current"; show: number }) {
  const y = rowY[kind];
  return (
    <g style={pop(show, 1228, y + 35)}>
      <rect
        x={1068}
        y={y}
        width={320}
        height={70}
        rx={18}
        fill={kind === "initial" ? blue : violet}
      />
      <text
        x={1228}
        y={y + 35}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={34}
        fontFamily={mono}
        style={monoStyle}
        fill={white}
      >
        {kind === "initial" ? "initialNotice" : "notice"}
      </text>
    </g>
  );
}

/** 値のマス (x 1420〜1720)。values は [文字, 不透明度] の列。focus はピンクの枠の濃さ。 */
export function NoticeCell({
  kind,
  show,
  values,
  focus = 0,
}: {
  kind: "initial" | "current";
  show: number;
  values: [string, number][];
  focus?: number;
}) {
  const y = rowY[kind] - 10;
  return (
    <g style={pop(show, 1570, y + 45)}>
      <rect
        x={1408}
        y={y - 12}
        width={324}
        height={114}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
      <rect
        x={1420}
        y={y}
        width={300}
        height={90}
        rx={14}
        fill="#F4F4F6"
        stroke={grey}
        strokeWidth={3}
      />
      {values.map(([text, opacity]) => (
        <text
          key={text}
          x={1570}
          y={y + 45}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={42}
          fontWeight={700}
          fontFamily={mono}
          style={monoStyle}
          opacity={opacity}
        >
          {`"${text}"`}
        </text>
      ))}
    </g>
  );
}
