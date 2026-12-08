// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、受付表があります。」青い枠の受付表 (場所・開館時間・係の人数の三つの枠) が出る。
// 1 「受付表には、開館時間の項目があります。」開館時間の枠が紫の枠になる。
// 2 「開館時間の部分だけを受け取る関数の型を作りたいと思います。」
//   紫の開館時間の枠の写しが、右の空いたところへ動く。下に紫の題「受け取る部分」が付く。
// 3 「大きな値の中の一つの項目の型だけを取り出すには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [60,110,1080,520]、枠 [90,250,320,300]・[440,250,320,300]・[790,250,320,300]。
// 1: 0 の開館時間の枠 [440,250,320,300] が紫。
// 2: 写し [1300,250,320,300]、題 [1300,574,320,56]。
// 3: 「?」 [1680,250,200,300]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime, violet } from "./desk-parts";

const japanese = "Noto Sans JP";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#595961";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const slots = [
  { caption: "場所", lines: ["中央"], x: 90 },
  { caption: "開館時間", lines: ["開館 9時", "閉館 17時"], x: 440 },
  { caption: "係の人数", lines: ["2人"], x: 790 },
] as const;

function SlotBody({
  caption,
  lines,
  color,
}: {
  caption: string;
  lines: readonly string[];
  color: string;
}) {
  return (
    <>
      <div
        style={{
          ...box(0, 22, 320, 50),
          ...centered,
          color: color === ink ? mute : color,
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        {caption}
      </div>
      {lines.map((line, i) => (
        <div
          key={line}
          style={{
            ...box(0, (lines.length === 1 ? 140 : 110) + i * 76, 320, 64),
            ...centered,
            color,
            fontSize: 52,
            fontWeight: 700,
          }}
        >
          {line}
        </div>
      ))}
    </>
  );
}

export default function DeskStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 0.8, 1.4, 0.8]);
  const show = progress(0, 0, 0.5);
  const mark = progress(1, 0, 0.4);
  const move = progress(2, 0, 1);
  const question = progress(3, 0, 0.4);
  const copyX = 440 + (1300 - 440) * move;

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
        <div
          style={{
            ...box(60, 110, 1080, 520),
            boxSizing: "border-box",
            backgroundColor: "#fff",
            border: `6px solid ${blue}`,
            borderRadius: 32,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        <div
          style={{
            ...box(60, 110, 1080, 80),
            ...centered,
            backgroundColor: blue,
            borderRadius: "30px 30px 0 0",
            color: "#fff",
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          受付表
        </div>
        {slots.map(({ caption, lines, x }, index) => (
          <div key={caption}>
            <div
              style={{
                ...box(x, 250, 320, 300),
                boxSizing: "border-box",
                backgroundColor: paper,
                border: `3px solid ${grey}`,
                borderRadius: 24,
              }}
            />
            <div style={box(x, 250, 320, 300)}>
              <SlotBody
                caption={caption}
                lines={lines}
                color={index === 1 && mark > 0 ? violet : ink}
              />
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          ...box(440, 250, 320, 300),
          boxSizing: "border-box",
          border: `8px solid ${violet}`,
          borderRadius: 24,
          opacity: mark * (1 - move),
        }}
      />
      <div
        style={{
          ...box(copyX, 250, 320, 300),
          boxSizing: "border-box",
          backgroundColor: "#fff",
          border: `8px solid ${violet}`,
          borderRadius: 24,
          boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          opacity: move,
        }}
      >
        <SlotBody caption="開館時間" lines={["開館 9時", "閉館 17時"]} color={violet} />
      </div>
      <div
        style={{
          ...box(1300, 574, 320, 56),
          ...centered,
          backgroundColor: violet,
          borderRadius: 12,
          color: "#fff",
          fontSize: 34,
          fontWeight: 700,
          opacity: move > 0.95 ? 1 : 0,
        }}
      >
        受け取る部分
      </div>
      <div
        style={{
          ...box(1680, 250, 200, 300),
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
