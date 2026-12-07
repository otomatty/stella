// 日付印のたとえの 2 つの場面 (slip-wish-story・date-stamp-story) で共通の部品。
import type { CSSProperties } from "react";

export type Rect = { x: number; y: number; width: number; height: number };

export const ink = "#0E0E10";
export const pink = "#E62F9A";
export const violet = "#8330C7";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

export const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

export const paper = {
  background: "#fff",
  border: "2px solid #DDDDE2",
  borderRadius: 20,
  boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
  boxSizing: "border-box",
} as const;

/** 日付の札。`mark` が 0 より大きいと紫の枠で明るく、`fade` で薄くする。 */
export function DayCard({
  rect,
  day,
  show,
  mark = 0,
  fade = 0,
}: {
  rect: Rect;
  day: number;
  show: number;
  mark?: number;
  fade?: number;
}) {
  const border: CSSProperties = mark > 0 ? { border: `6px solid rgba(131,48,199,${mark})` } : {};
  return (
    <div
      style={{
        ...position({ ...rect, y: rect.y + 30 * (1 - show) }),
        ...paper,
        ...border,
        ...center,
        opacity: show * (1 - 0.6 * fade),
        color: ink,
        fontFamily: mono,
        fontSize: 80,
        fontWeight: 700,
        fontVariantLigatures: "none",
      }}
    >
      <span>
        {day}
        <span style={{ fontFamily: japanese, fontSize: 56, marginLeft: 16 }}>日</span>
      </span>
    </div>
  );
}

/** 紫の付箋。 */
export function Sticker({ rect, text, show }: { rect: Rect; text: string; show: number }) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 22,
        background: violet,
        color: "#fff",
        fontFamily: mono,
        fontSize: 56,
        fontWeight: 700,
        fontVariantLigatures: "none",
        opacity: show,
        transform: `scale(${0.9 + 0.1 * show})`,
      }}
    >
      {text}
    </div>
  );
}

/** 「控え」の紙。中身は children。 */
export function ReceiptPaper({ show, children }: { show: number; children?: React.ReactNode }) {
  return (
    <div
      style={{
        ...position({ x: 1300, y: 200, width: 560, height: 430 }),
        ...paper,
        opacity: show,
      }}
    >
      <div
        style={{
          ...position({ x: 20, y: 30, width: 520, height: 70 }),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        控え
      </div>
      {children}
    </div>
  );
}
