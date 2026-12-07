// 場面 2〜4 の共通部品 (左にコード、右に値の札と型の札)。文と動きの対応は各場面の先頭を参照。
// 右の図の矩形 [x, y, 幅, 高さ]
// 上の値のパネル [1044,200,832,170]、下の型のパネル [1044,520,832,170]、間の札・矢印 [1044,370,832,150]。
// 札の格子: 左の列 x=1068、列の間隔 266、幅 250、高さ 60。行は各パネルの上端から 62 (1 行だけ)。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
const ink = "#0E0E10";
const white = "#FFFFFF";
const mono = "'JetBrains Mono', 'Noto Sans JP'";
const japanese = "Noto Sans JP";
const monoStyle = { fontVariantLigatures: "none" } as const;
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

export const topY = 200;
export const bottomY = 520;
const panelX = 1044;
const panelWidth = 832;
const panelHeight = 170;

/** 左から 0, 1, 2 列目の札の位置。 */
function origin(col: number, top: number) {
  return { x: 1068 + col * 266, y: top + 62 };
}

export function Panel({
  top,
  title,
  color,
  opacity = 1,
}: {
  top: number;
  title: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={panelX}
        y={top}
        width={panelWidth}
        height={panelHeight}
        rx={24}
        fill="none"
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={panelX + 24}
        y={top + 34}
        fontSize={28}
        fontFamily={mono}
        fill={color}
        fontWeight={700}
        style={monoStyle}
      >
        {title}
      </text>
    </g>
  );
}

/**
 * 札 1 枚。`kind` が value なら青の枠 (値)、type なら紫の枠 (型)。
 * `hot` が 0 より大きいと、ピンクの枠とピンクの地へ変わる。
 * `ghost` は、まだ無い項目の跡 (ピンクの破線)。
 */
export function Tag({
  col,
  top,
  text,
  kind,
  opacity = 1,
  hot = 0,
  ghost = false,
}: {
  col: number;
  top: number;
  text: string;
  kind: "value" | "type";
  opacity?: number;
  hot?: number;
  ghost?: boolean;
}) {
  const { x, y } = origin(col, top);
  const base = kind === "value" ? blue : violet;
  const hotOn = hot > 0 && !ghost;
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={60}
        rx={14}
        fill={hotOn ? `color-mix(in srgb, ${pink} ${hot * 100}%, ${white})` : white}
        stroke={ghost || hotOn ? pink : base}
        strokeWidth={4}
        strokeDasharray={ghost ? "10 8" : undefined}
      />
      <text
        x={x + 125}
        y={y + 30}
        fontSize={22}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={ghost ? pink : hot > 0.5 ? white : ink}
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
}

/** パネルの間の札。 */
export function Banner({
  text,
  color,
  opacity,
  y = 430,
}: {
  text: string;
  color: string;
  opacity: number;
  y?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={1204} y={y} width={512} height={52} rx={26} fill={color} />
      <text
        x={1460}
        y={y + 26}
        fontSize={28}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
      >
        {text}
      </text>
    </g>
  );
}

/** 値のパネルから型のパネルへ向かう矢印と、その上の札。 */
export function TypeofArrow({ opacity, label = "typeof" }: { opacity: number; label?: string }) {
  return (
    <g opacity={opacity}>
      <path
        d="M1460 380 V500 M1432 472 L1460 500 L1488 472"
        fill="none"
        stroke={violet}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x={1500} y={418} width={190} height={52} rx={26} fill={violet} />
      <text
        x={1595}
        y={444}
        fontSize={28}
        fontWeight={700}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}
