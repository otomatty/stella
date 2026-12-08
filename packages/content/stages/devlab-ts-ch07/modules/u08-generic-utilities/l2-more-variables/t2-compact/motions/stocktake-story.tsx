// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物は机の天板 y 690 より上)
// 0 「棚卸しの一覧に、三つの欄があります。」灰色の破線の枠が 3 つ並ぶ。上に見出し「棚卸しの一覧」。
// 1 「二つの欄には本があり、真ん中の欄は空欄です。」左と右の枠に青い本が入る。真ん中の枠がピンクになり「空欄」と出る。
// 2 「空欄を除いて、本だけの一覧として扱いたいと思います。」真ん中の枠が消え、右の本が真ん中へ動く。右の枠も消え、見出しが「本だけの一覧」に替わる。
// 3 「空欄を除いたことを、戻り値の型にも反映するには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 枠 [500,400,240,270]・[880,400,240,270]・[1260,400,240,270]、見出し [500,310,1000,60]。
// 1: 本 [500,400,240,270]・[1260,400,240,270]、真ん中の枠 (ピンク) [880,400,240,270]。
// 2: 本 [500,400,240,270]・[880,400,240,270]。
// 3: 「?」 [1560,380,160,180]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, lerp, mute, pink, useMotionTime } from "./compact-parts";

const japanese = "Noto Sans JP";

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function Book({ left, opacity }: { left: number; opacity: number }) {
  return (
    <div style={{ ...box(left, 400, 240, 270), opacity }}>
      <div
        style={{
          ...box(0, 0, 240, 270),
          backgroundColor: blue,
          borderRadius: 16,
          boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        }}
      />
      <div style={{ ...box(36, 80, 168, 20), backgroundColor: "#fff", borderRadius: 8 }} />
      <div style={{ ...box(36, 120, 120, 20), backgroundColor: "#fff", borderRadius: 8 }} />
    </div>
  );
}

function Slot({
  left,
  opacity,
  color,
  width = 4,
}: {
  left: number;
  opacity: number;
  color: string;
  width?: number;
}) {
  return (
    <div
      style={{
        ...box(left, 400, 240, 270),
        boxSizing: "border-box",
        border: `${width}px dashed ${color}`,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.8)",
        opacity,
      }}
    />
  );
}

export default function StocktakeStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.4, 1.6, 2.2, 1.2]);
  const frames = progress(0, 0, 0.5);
  const books = progress(1, 0, 0.5);
  const empty = progress(1, 0.6, 1.0);
  const move = progress(2, 0.4, 1.4);
  const gone = progress(2, 0, 0.4);
  const swap = progress(2, 0.3, 0.8);
  const question = progress(3, 0, 0.4);
  return (
    <div
      style={{
        ...box(0, 0, 1920, 1080),
        backgroundColor: "#fff",
        color: ink,
        fontFamily: japanese,
      }}
    >
      <Img src={readingRoom} alt="" style={box(0, 0, 1920, 960)} />
      <div
        style={{
          ...box(500, 310, 1000, 60),
          ...centered,
          color: mute,
          fontSize: 40,
          fontWeight: 700,
          opacity: frames * (1 - swap),
        }}
      >
        棚卸しの一覧
      </div>
      <div
        style={{
          ...box(500, 310, 1000, 60),
          ...centered,
          color: ink,
          fontSize: 40,
          fontWeight: 700,
          opacity: swap,
        }}
      >
        本だけの一覧
      </div>
      <Slot left={500} opacity={frames} color={mute} />
      <Slot
        left={880}
        opacity={frames * (1 - gone)}
        color={empty > 0.5 ? pink : mute}
        width={empty > 0.5 ? 6 : 4}
      />
      <Slot left={1260} opacity={frames * (1 - gone)} color={mute} />
      <div
        style={{
          ...box(880, 400, 240, 270),
          ...centered,
          color: pink,
          fontSize: 56,
          fontWeight: 700,
          opacity: empty * (1 - gone),
        }}
      >
        空欄
      </div>
      <Book left={500} opacity={books} />
      <Book left={lerp(1260, 880, move)} opacity={books} />
      <div
        style={{
          ...box(1560, 380, 160, 180),
          ...centered,
          color: pink,
          fontSize: 170,
          fontWeight: 700,
          opacity: question,
          transform: `scale(${0.9 + 0.1 * question})`,
        }}
      >
        ?
      </div>
    </div>
  );
}
