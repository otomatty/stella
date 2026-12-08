// 場面 1・3 の共通部品 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)。文と動きの対応は各場面の先頭を参照。
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 板 (下書き) [380,210,600,430]、札「月」 [442,357,110,170]、青の付箋 weekdays [334,168,260,68]。
// 札「水」 (2 つ目のフック) [564,357,110,170]。

import type { CSSProperties, ReactNode } from "react";
import { Img } from "remotion";
import desk from "../assets/art/reception-desk.png";
import seatTag from "../assets/art/seat-tag.png";
import tagBoard from "../assets/art/tag-board.png";

export type Rect = { x: number; y: number; width: number; height: number };
export type BoardPosition = { x: number; y: number; scale: number };

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const original: BoardPosition = { x: 380, y: 210, scale: 1 };
const boardImage = { x: 0, y: 0, width: 600, height: 430 };
const tagImage = { width: 110, height: 170 };
const hookX = [117, 239];
const noteHeight = 68;

export const lerp = (a: number, b: number, progress: number) => a + (b - a) * progress;
export const easeOut = (p: number) => 1 - (1 - p) ** 3;
export const easeInOut = (p: number) => p ** 2 * (3 - 2 * p);
export const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

export function place({ x, y, scale }: BoardPosition, rect: Rect): Rect {
  return {
    x: x + rect.x * scale,
    y: y + rect.y * scale,
    width: rect.width * scale,
    height: rect.height * scale,
  };
}

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

/** 札の穴 (55,29) をフックの中心 (hookX,176) に合わせる。 */
export function tagRect(board: BoardPosition, hook: 0 | 1) {
  return place(board, { x: hookX[hook] - 55, y: 176 - 29, ...tagImage });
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

export function Board({
  board,
  title,
  opacity = 1,
}: {
  board: BoardPosition;
  title: string;
  opacity?: number;
}) {
  return (
    <div style={{ opacity }}>
      <Img src={tagBoard} alt="" style={position(place(board, boardImage))} />
      <div
        style={{
          ...position(place(board, { x: 90, y: 50, width: 420, height: 70 })),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 48 * board.scale,
          fontWeight: 700,
        }}
      >
        {title}
      </div>
    </div>
  );
}

/** 札。drop は 0 で上に浮いて見えない状態、1 で掛かった状態。 */
export function Tag({
  rect,
  label,
  drop,
  distance,
  opacity = 1,
}: {
  rect: Rect;
  label: "月" | "水";
  drop: number;
  distance: number;
  opacity?: number;
}) {
  const scale = rect.width / tagImage.width;
  const tag = { x: rect.x, y: rect.y - distance * (1 - easeOut(drop)), scale };
  return (
    <div style={{ opacity: Math.min(1, drop * 4) * opacity }}>
      <Img src={seatTag} alt="" style={position(place(tag, { x: 0, y: 0, ...tagImage }))} />
      <div
        style={{
          ...position(place(tag, { x: 11, y: 53, width: 88, height: 100 })),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 56 * scale,
          fontWeight: 700,
        }}
      >
        {label}
      </div>
    </div>
  );
}

/** 板に貼る付箋。青 = weekdays、紫 = closedWeekdays。 */
export function Note({
  name,
  rect,
  rotation,
  opacity,
}: {
  name: "weekdays" | "closedWeekdays";
  rect: Rect;
  rotation: number;
  opacity: number;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 6,
        background: name === "weekdays" ? blue : violet,
        color: "#fff",
        fontFamily: mono,
        fontSize: 36,
        fontVariantLigatures: "none",
        opacity,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {name}
    </div>
  );
}

/** 板の上端に貼る付箋の位置 (board.x を基準に、左端の ofs だけ右へずらす)。 */
export function noteRect(board: BoardPosition, name: "weekdays" | "closedWeekdays", ofs = 0) {
  const width = name === "weekdays" ? 260 : 380;
  return { x: board.x - 46 + ofs, y: board.y - 42, width, height: noteHeight };
}

export function PinkFrame({
  rect,
  padding,
  opacity,
  dashed = false,
}: {
  rect: Rect;
  padding: number;
  opacity: number;
  dashed?: boolean;
}) {
  return (
    <div
      style={{
        ...position({
          x: rect.x - padding,
          y: rect.y - padding,
          width: rect.width + 2 * padding,
          height: rect.height + 2 * padding,
        }),
        border: `4px ${dashed ? "dashed" : "solid"} ${pink}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}
