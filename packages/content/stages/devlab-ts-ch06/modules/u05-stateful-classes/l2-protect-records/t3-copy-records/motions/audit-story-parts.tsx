// 場面 1・3 の共通部品 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ]
// 左のトレー [300,560,480,100]、カード [420,470,240,150]、青の付箋 auditRows [320,396,280,68]。
// 右のトレー [1100,560,480,100]、カード (右) [1220,470,240,150]、紫の付箋 noticeRows [1130,396,300,68]。
// カードの 2 行目 (通路) [432,545,216,56]。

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
export const easeInOut = (p: number) => p ** 2 * (3 - 2 * p);

export const leftTray = 300;
export const rightTray = 1100;
export const cardLeft = 420;
export const cardRight = 1220;
export const cardY = 470;
export const cardSize = { width: 240, height: 150 };

type Rect = { x: number; y: number; width: number; height: number };

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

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

export function TrayBack({ x, p, dashed = false }: { x: number; p: number; dashed?: boolean }) {
  return (
    <div
      style={{
        ...position({ x, y: 560, width: 480, height: 100 }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 20,
        background: dashed ? "transparent" : grey,
        border: dashed ? "4px dashed #9A9AA4" : "4px solid #C3C3CB",
      }}
    />
  );
}

/** カードの手前に重ねる、トレーの縁。 */
export function TrayLip({ x, p }: { x: number; p: number }) {
  return (
    <div
      style={{
        ...position({ x, y: 610, width: 480, height: 50 }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: "0 0 20px 20px",
        background: grey,
        border: "4px solid #C3C3CB",
        borderTop: "none",
      }}
    />
  );
}

/** 棚と通路の 2 行のカード。aisle は 0 で「通路 3」、1 で「通路 9」。 */
export function AuditCard({
  x,
  y = cardY,
  aisle = 0,
  p = 1,
  copy = false,
}: {
  x: number;
  y?: number;
  aisle?: number;
  p?: number;
  copy?: boolean;
}) {
  const line = (top: number, text: string, opacity: number) => (
    <div
      style={{
        ...position({ x: 0, y: top, width: cardSize.width, height: 52 }),
        ...center,
        color: ink,
        fontFamily: japanese,
        fontSize: 40,
        fontWeight: 700,
        opacity,
      }}
    >
      {text}
    </div>
  );
  return (
    <div
      style={{
        ...position({ x, y, ...cardSize }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 12,
        background: "#fff",
        border: copy ? `4px dashed ${violet}` : "2px solid #9A9AA4",
      }}
    >
      {line(18, "棚 B2", 1)}
      {line(78, "通路 3", 1 - aisle)}
      {line(78, "通路 9", aisle)}
    </div>
  );
}

export function Note({
  name,
  color,
  x,
  p,
  width,
}: {
  name: string;
  color: string;
  x: number;
  p: number;
  width: number;
}) {
  return (
    <div
      style={{
        ...position({ x, y: 396, width, height: 68 }),
        ...center,
        borderRadius: 6,
        background: color,
        color: "#fff",
        fontFamily: mono,
        fontSize: 36,
        fontVariantLigatures: "none",
        opacity: Math.min(1, p * 1.5),
        transform: `rotate(-3deg) scale(${0.94 + 0.06 * Math.min(1, p)})`,
      }}
    >
      {name}
    </div>
  );
}

export function PinkFrame({ rect, opacity }: { rect: Rect; opacity: number }) {
  return (
    <div
      style={{
        ...position(rect),
        border: `4px solid ${pink}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}

/** カード全体を囲む枠。 */
export function CardFrame({ x, opacity }: { x: number; opacity: number }) {
  return (
    <PinkFrame
      rect={{ x: x - 10, y: cardY - 10, width: cardSize.width + 20, height: cardSize.height + 20 }}
      opacity={opacity}
    />
  );
}
