// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の掲示板に、閲覧室の名前の一覧があります。」受付の机の背景に、掲示板と、青の枠の名前の札 3 枚 (静読室・会話室・こども室) が出る。
// 1 「受付では、この名前を書いた案内票を渡します。」紫の枠の案内票「会話室」が、机の上に出る。
// 2 「案内票には、一覧にある名前だけを受け付けたいと思います。」「読書室」の案内票が出て、ピンクの ✕ が重なる。
// 3 「一覧の名前だけを、引数の型にするには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 掲示板 [240,150,660,473]、題 [339,205,462,77]、名前の札 [290,368,560,62]・[290,442,560,62]・[290,516,560,62]。
// 1: 案内票 [960,500,340,170]。
// 2: 案内票 [1340,500,340,170]、✕ [1600,440,130,120]。
// 3: 「?」 [1500,230,220,240]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import board from "../assets/art/tag-board.png";
import { blue, ink, pink, useMotionTime, violet } from "./area-parts";

const japanese = "Noto Sans JP";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const names = ["静読室", "会話室", "こども室"] as const;

function Slip({
  left,
  name,
  opacity,
  color,
}: {
  left: number;
  name: string;
  opacity: number;
  color: string;
}) {
  return (
    <div
      style={{
        ...box(left, 500 + 20 * (1 - opacity), 340, 170),
        boxSizing: "border-box",
        backgroundColor: "#fff",
        border: `5px solid ${violet}`,
        borderRadius: 22,
        boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
        opacity,
      }}
    >
      <div
        style={{
          ...box(0, 14, 330, 36),
          ...centered,
          color: mute,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        案内票
      </div>
      <div
        style={{
          ...box(0, 60, 330, 90),
          ...centered,
          color,
          fontSize: 56,
          fontWeight: 700,
        }}
      >
        {name}
      </div>
    </div>
  );
}

export default function AreaIntroStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 0.8, 1.0, 0.8]);
  const show = progress(0, 0, 0.5);
  const first = progress(1, 0, 0.4);
  const second = progress(2, 0, 0.4);
  const cross = progress(2, 0.5, 0.9);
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
      <Img src={desk} alt="" style={box(0, 0, 1920, 960)} />
      <div style={{ opacity: show }}>
        <Img src={board} alt="" style={box(240, 150, 660, 473)} />
        <div style={{ ...box(339, 205, 462, 77), ...centered, fontSize: 44, fontWeight: 700 }}>
          閲覧室
        </div>
        {names.map((name, index) => (
          <div
            key={name}
            style={{
              ...box(290, 368 + 74 * index, 560, 62),
              ...centered,
              boxSizing: "border-box",
              backgroundColor: "#fff",
              border: `4px solid ${blue}`,
              borderRadius: 16,
              color: blue,
              fontSize: 42,
              fontWeight: 700,
            }}
          >
            {name}
          </div>
        ))}
      </div>
      <Slip left={960} name="会話室" opacity={first} color={violet} />
      <Slip left={1340} name="読書室" opacity={second} color={ink} />
      <div
        style={{
          ...box(1600, 440, 130, 120),
          ...centered,
          color: pink,
          fontSize: 120,
          fontWeight: 700,
          opacity: cross,
        }}
      >
        ✕
      </div>
      <div
        style={{
          ...box(1500, 230, 220, 240),
          ...centered,
          color: pink,
          fontSize: 190,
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
