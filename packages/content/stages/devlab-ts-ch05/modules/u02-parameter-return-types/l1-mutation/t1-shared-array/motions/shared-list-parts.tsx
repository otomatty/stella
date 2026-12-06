// 4 つの版 (sticky / string / point / light) で共通の部品。shared-list-story.tsx から写した。
// 背景、クリップボードと紙の数字、札、ピンクの枠、補間の関数、5 つの文の時刻 (useListTimeline)。
import type { ReactNode } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import clipboard from "../assets/art/clipboard.png";
import desk from "../assets/art/reception-desk.png";
import { blue, pink, useBeatProgress, violet } from "./shared-array-parts";

export { blue, pink, useBeatProgress, violet };

export const ink = "#0E0E10";
export const mono = "JetBrains Mono";
// 1 枚目のクリップボード (355×520)。下端が机の天板 (y 645) に乗る。
export const board = { x: 783, y: 125, width: 355, height: 520 };
// 2 枚目は 0.8 倍で右に置く。
export const second = { x: 1262, y: 229, scale: 0.8 };
export const secondSize = {
  width: board.width * second.scale,
  height: board.height * second.scale,
};
/** クリップボードの上の留め具 (黒い金具) の中心。 */
export const clip = { x: board.x + board.width / 2, y: board.y + 68 };
export const secondClip = { x: second.x + secondSize.width / 2, y: second.y + 68 * second.scale };

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const ease = (p: number) => 1 - (1 - p) ** 3;

export function Tag({
  name,
  x,
  y,
  width,
  color,
  show,
  height = 90,
  fontSize = 44,
}: {
  name: string;
  x: number;
  y: number;
  width: number;
  color: string;
  show: number;
  height?: number;
  fontSize?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        borderRadius: 20,
        background: color,
        color: "#fff",
        fontFamily: mono,
        fontSize,
        lineHeight: `${height}px`,
        textAlign: "center",
        fontVariantLigatures: "none",
        opacity: show,
        transform: `scale(${0.94 + 0.06 * show})`,
      }}
    >
      {name}
    </div>
  );
}

export function Paper({
  x,
  y,
  scale = 1,
  children,
}: {
  x: number;
  y: number;
  scale?: number;
  children: ReactNode;
}) {
  // 紙の内側は、クリップボード画像の (27,97)〜(325,493)。
  return (
    <div
      style={{
        position: "absolute",
        left: x + 27 * scale,
        top: y + 97 * scale,
        width: 298 * scale,
        height: 396 * scale,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: ink,
        fontFamily: mono,
        fontVariantLigatures: "none",
      }}
    >
      {children}
    </div>
  );
}

export function PinkFrame({
  x,
  y,
  width,
  height,
  opacity,
  radius = 28,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  radius?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        boxSizing: "border-box",
        border: `4px solid ${pink}`,
        borderRadius: radius,
        opacity,
      }}
    />
  );
}

/** 5 つの文の時刻。どの版も同じ流れ。 */
export function useListTimeline(beats: MotionProps["beats"]) {
  const progress = useBeatProgress(beats);
  const secondIn = progress(3, 0.4, 0.3);
  const secondOut = progress(4, 0.3);
  return {
    progress,
    intro: progress(0),
    frame: progress(2) * (1 - progress(3, 0.3)),
    shown: secondIn * (1 - secondOut),
    // 紫の側が 2 枚目へ行く割合 (文 3 で 0→1、文 4 で 1→0)。
    away: ease(progress(3, 0.6, 0)) * (1 - ease(progress(4, 0.6, 0))),
    written: progress(4, 0.4, 0.5),
    // 青の側を、紫が戻ったあとで一度だけ囲む。
    blueFrame: progress(4, 0.25, 0.9) * (1 - progress(4, 0.3, 1.5)),
  };
}

type Timeline = ReturnType<typeof useListTimeline>;

/** 背景・1 枚目・2 枚目・枠と文。各版の部品はこの上 (children) に重ねる。 */
export function ListStage({ t, children }: { t: Timeline; children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        width: 1920,
        height: 1080,
        background: "#fff",
        overflow: "hidden",
      }}
    >
      <Img
        src={desk}
        alt=""
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 960,
          opacity: t.intro,
        }}
      />
      <div style={{ position: "absolute", inset: 0, opacity: t.intro }}>
        <Img
          src={clipboard}
          alt=""
          style={{
            position: "absolute",
            left: board.x,
            top: board.y,
            width: board.width,
            height: board.height,
          }}
        />
        <Paper x={board.x} y={board.y}>
          <span style={{ position: "absolute", fontSize: 96, opacity: 1 - t.written }}>5</span>
          <span style={{ position: "absolute", fontSize: 84, opacity: t.written }}>5, 12</span>
        </Paper>
      </div>
      <PinkFrame
        x={board.x - 12}
        y={board.y - 12}
        width={board.width + 24}
        height={board.height + 24}
        opacity={t.frame}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 760,
          textAlign: "center",
          color: "#fff",
          fontSize: 64,
          fontWeight: 700,
          opacity: t.frame,
        }}
      >
        一覧は 1 枚
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: t.shown }}>
        <Img
          src={clipboard}
          alt=""
          style={{
            position: "absolute",
            left: second.x,
            top: second.y,
            width: secondSize.width,
            height: secondSize.height,
          }}
        />
        <Paper x={second.x} y={second.y} scale={second.scale}>
          <span style={{ fontSize: 80 }}>12</span>
        </Paper>
      </div>
      {children}
    </div>
  );
}
