// 場面 1・2 (窓口を作りたい・同じスタンプで札を二枚作る) の共通部品。文と動きの対応は各場面の先頭を参照。
// 背景 1920×960 は上端にそろえ、下 120px は字幕の領域。天板の上端は y=645。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 札 (幅 360・高さ 110、下端は天板の上端 y=645): 左 [420,535,360,110]、中央 [780,535,360,110]、右 [1140,535,360,110]。
// スタンプ (190×280) 元の位置 [865,360,190,280]、付箋 ReturnDesk (スタンプの上) [810,272,300,76]。

import type { CSSProperties, ReactNode } from "react";
import { Img } from "remotion";
import desk from "../assets/art/reception-desk.png";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = (p: number) => 1 - (1 - p) ** 3;

export type Rect = { x: number; y: number; width: number; height: number };

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

export const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

/** 出る要素は 0.94 倍から等倍へのフェードイン。 */
export function pop(p: number): CSSProperties {
  return { opacity: Math.min(1, p * 1.5), transform: `scale(${0.94 + 0.06 * Math.min(1, p)})` };
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      {children}
    </div>
  );
}

export const tagWidth = 360;
export const tagHeight = 110;
export const deskTop = 645;

/** 窓口の札「返却窓口」。下端を天板の上端にそろえる。破線は「これから作る物」。 */
export function DeskTag({
  cx,
  show,
  color,
  dashed = false,
  fade = 1,
  ring = 0,
}: {
  cx: number;
  show: number;
  color: string;
  dashed?: boolean;
  fade?: number;
  ring?: number;
}) {
  return (
    <div
      style={{
        ...position({
          x: cx - tagWidth / 2,
          y: deskTop - tagHeight,
          width: tagWidth,
          height: tagHeight,
        }),
        ...pop(show),
        opacity: Math.min(1, show * 1.5) * fade,
      }}
    >
      <div
        style={{
          ...position({ x: 0, y: 0, width: tagWidth, height: tagHeight }),
          ...center,
          boxSizing: "border-box",
          background: "#fff",
          border: `${dashed ? 4 : 3}px ${dashed ? "dashed" : "solid"} ${color}`,
          borderRadius: 14,
          color: ink,
          fontFamily: japanese,
          fontSize: 52,
          fontWeight: 700,
        }}
      >
        <span style={{ opacity: dashed ? 0.45 : 1 }}>返却窓口</span>
      </div>
      <div
        style={{
          position: "absolute",
          inset: -12,
          boxSizing: "border-box",
          border: `6px solid ${pink}`,
          borderRadius: 24,
          opacity: ring,
        }}
      />
    </div>
  );
}
