// 場面 1 の共通部品 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)。
// 控えのカード: 番号 12 / 棚 B2 / 受け取り (右に空の丸、済のとき「済」の印)。

import type { CSSProperties, ReactNode } from "react";
import { Img } from "remotion";
import desk from "../assets/art/reception-desk.png";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = (p: number) => 1 - (1 - p) ** 3;

type Rect = { x: number; y: number; width: number; height: number };

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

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

export function Slip({ x, y, width, height, p, stamp }: Rect & { p: number; stamp: number }) {
  const row = (top: number, text: string) => (
    <div
      style={{
        position: "absolute",
        left: 36,
        top,
        height: 60,
        display: "flex",
        alignItems: "center",
        color: ink,
        fontFamily: japanese,
        fontSize: 44,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
  return (
    <div
      style={{
        ...position({ x, y, width, height }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 12,
        background: "#fff",
        border: "2px solid #9A9AA4",
      }}
    >
      {row(22, "番号 12")}
      {row(92, "棚 B2")}
      {row(162, "受け取り")}
      <div
        style={{
          position: "absolute",
          left: 270,
          top: 168,
          width: 52,
          height: 52,
          boxSizing: "border-box",
          borderRadius: 26,
          border: "4px solid #9A9AA4",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 270,
          top: 168,
          width: 52,
          height: 52,
          boxSizing: "border-box",
          borderRadius: 26,
          border: `4px solid ${pink}`,
          display: "grid",
          placeItems: "center",
          lineHeight: 1,
          color: pink,
          fontFamily: japanese,
          fontSize: 30,
          fontWeight: 700,
          opacity: 0.5 * Math.min(1, stamp * 1.5),
          transform: `scale(${0.94 + 0.06 * Math.min(1, stamp)})`,
        }}
      >
        済
      </div>
    </div>
  );
}
