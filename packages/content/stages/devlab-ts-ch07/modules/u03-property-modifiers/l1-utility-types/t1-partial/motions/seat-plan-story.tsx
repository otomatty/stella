// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「閲覧席の予約には、番号とランプと時間の設定があります。」閲覧席の机と、三つの枠をもつ設定の札が出る。
// 1 「ふだんは、標準の設定で予約します。」札の枠が青になり、青い題「標準の設定」が付く。
// 2 「変えたい利用時間だけを伝え、残りは標準の設定にしたいと思います。」
//   時間の枠が紫の枠に変わり、「1時間」が薄れて紫の「3時間」になる。ほかの二つは青いまま。
// 3 「一部の項目だけを渡せる引数の型は、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 机 [180,420,440,400]・番号 [347,441,106,66]、札 [700,290,944,360]、枠 [728,410,280,200]・[1032,410,280,200]・[1336,410,280,200]。
// 1: 0 に題「標準の設定」 [728,318,280,64]。
// 2: 1 に紫の枠 [1328,402,296,216] と「3時間」。
// 3: 2 に「?」 [1684,420,200,220]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingDesk from "../assets/art/reading-desk.png";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, pink, useMotionTime, violet } from "./partial-parts";

const japanese = "Noto Sans JP";
const mono = "JetBrains Mono";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const slots = [
  { caption: "席の番号", value: "1", x: 728 },
  { caption: "ランプ", value: "つけない", x: 1032 },
  { caption: "利用時間", value: "1時間", x: 1336 },
] as const;

export default function SeatPlanStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 0.8, 1.2, 0.8]);
  const show = progress(0, 0, 0.5);
  const standard = progress(1, 0, 0.4);
  const change = progress(2, 0, 0.6);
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
      <div style={{ opacity: show }}>
        <Img src={readingDesk} alt="" style={box(180, 420, 440, 400)} />
        <div
          style={{
            ...box(347, 441, 106, 66),
            ...centered,
            fontFamily: mono,
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          1
        </div>
        <div
          style={{
            ...box(700, 290, 944, 360),
            boxSizing: "border-box",
            backgroundColor: "#fff",
            border: `4px solid ${standard > 0 ? blue : grey}`,
            borderRadius: 28,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        {slots.map(({ caption, value, x }, index) => {
          const isHours = index === 2;
          return (
            <div key={caption}>
              <div
                style={{
                  ...box(x, 410, 280, 200),
                  boxSizing: "border-box",
                  backgroundColor: paper,
                  border: `3px solid ${grey}`,
                  borderRadius: 20,
                }}
              />
              <div
                style={{
                  ...box(x, 424, 280, 44),
                  ...centered,
                  color: mute,
                  fontSize: 34,
                  fontWeight: 700,
                }}
              >
                {caption}
              </div>
              <div
                style={{
                  ...box(x, 490, 280, 90),
                  ...centered,
                  color: standard > 0 ? blue : ink,
                  fontSize: 58,
                  fontWeight: 700,
                  opacity: isHours ? 1 - change : 1,
                }}
              >
                {value}
              </div>
              {isHours ? (
                <div
                  style={{
                    ...box(x, 490, 280, 90),
                    ...centered,
                    color: violet,
                    fontSize: 58,
                    fontWeight: 700,
                    opacity: change,
                    transform: `translateY(${-6 * (1 - change)}px)`,
                  }}
                >
                  3時間
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div
        style={{
          ...box(728, 318, 280, 64),
          ...centered,
          backgroundColor: blue,
          borderRadius: 12,
          color: "#fff",
          fontSize: 38,
          fontWeight: 700,
          opacity: standard,
        }}
      >
        標準の設定
      </div>
      <div
        style={{
          ...box(1328, 402, 296, 216),
          boxSizing: "border-box",
          border: `6px solid ${violet}`,
          borderRadius: 26,
          opacity: change,
        }}
      />
      <div
        style={{
          ...box(1684, 420, 200, 220),
          ...centered,
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: 40,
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
