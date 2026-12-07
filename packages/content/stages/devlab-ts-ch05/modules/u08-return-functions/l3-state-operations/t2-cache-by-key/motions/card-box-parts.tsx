// 場面 1・2 の共通部品 (受付の机の絵に、棚札・看板・定規・カードを重ねる)。
// 色: 青 = widths (カード箱)、紫 = calc (定規)、ピンク = 強調。code・key・saved は灰。

import type { CSSProperties, ReactNode } from "react";

export type Rect = { x: number; y: number; width: number; height: number };

export const ink = "#0E0E10";
export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
export const easeInOut = (progress: number) => progress ** 2 * (3 - 2 * progress);

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

export const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

export const monoStyle = {
  fontFamily: mono,
  fontVariantLigatures: "none",
  fontFeatureSettings: '"liga" 0, "calt" 0',
} as const;

export const paper: CSSProperties = {
  background: "#fff",
  border: "2px solid #DDDDE2",
  borderRadius: 20,
  boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
  boxSizing: "border-box",
};

/** 白い紙の棚札「C3」。 */
export function ShelfTag({ rect, opacity }: { rect: Rect; opacity: number }) {
  return (
    <div
      style={{
        ...position(rect),
        ...paper,
        ...center,
        ...monoStyle,
        opacity,
        color: ink,
        fontSize: 96,
        fontWeight: 700,
      }}
    >
      C3
    </div>
  );
}

/** 濃い地に白い字の看板。 */
export function Sign({
  rect,
  opacity,
  fontSize,
  children,
}: {
  rect: Rect;
  opacity: number;
  fontSize: number;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 16,
        background: ink,
        color: "#fff",
        fontFamily: japanese,
        fontSize,
        fontWeight: 700,
        opacity,
        transform: `scale(${0.9 + 0.1 * opacity})`,
      }}
    >
      {children}
    </div>
  );
}

export function PinkFrame({
  rect,
  opacity,
  dashed = false,
}: {
  rect: Rect;
  opacity: number;
  dashed?: boolean;
}) {
  return (
    <div
      style={{
        ...position(rect),
        border: `4px ${dashed ? "dashed" : "solid"} ${pink}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}
