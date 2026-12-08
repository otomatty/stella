// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「返却台に、返ってきた本が三冊あります。」カウンターの上に本が 3 冊 (小説・小説・案内の札) が出る。
// 1 「ジャンルごとの冊数の札は、どれも 0 から始まっています。」カウンターの前に青い枠の札が 3 枚 (絵本・小説・案内、数は 0) 出る。
// 2 「返却された本を、ジャンルごとに数えたいと思います。」本が薄くなり、札の数が 0・2・1 に替わる。
// 3 「ジャンルごとの数を、足し算で増やしていくには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本 [600,500,120,146]・[760,500,120,146]・[920,500,120,146]。
// 1: 札 [380,730,360,150]・[780,730,360,150]・[1180,730,360,150]。
// 2: 1 の数が 0・2・1 に替わる。本は不透明度 0.3。
// 3: 「?」 [1640,720,200,170]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime, violet } from "./count-parts";

const japanese = "Noto Sans JP";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const books = [
  { label: "小説", x: 600, fill: "#EBDDF8" },
  { label: "小説", x: 760, fill: "#EBDDF8" },
  { label: "案内", x: 920, fill: "#EBDDF8" },
] as const;

const cards = [
  { label: "絵本", x: 380, before: "0", after: "0" },
  { label: "小説", x: 780, before: "0", after: "2" },
  { label: "案内", x: 1180, before: "0", after: "1" },
] as const;

export default function CountStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.2, 1.2, 0.8]);
  const shelf = progress(0, 0, 0.5);
  const tally = progress(1, 0, 0.5);
  const target = progress(2, 0, 0.6);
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
      <div style={{ opacity: shelf * (1 - 0.7 * target) }}>
        {books.map(({ label, x, fill }, index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: 並びが固定の図
            key={index}
            style={{
              ...box(x, 500, 120, 146),
              ...centered,
              boxSizing: "border-box",
              backgroundColor: fill,
              border: `4px solid ${violet}`,
              borderRadius: 14,
              color: violet,
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            {label}
          </div>
        ))}
      </div>
      <div style={{ opacity: tally }}>
        {cards.map(({ label, x, before, after }) => (
          <div key={label}>
            <div
              style={{
                ...box(x, 730, 360, 150),
                boxSizing: "border-box",
                backgroundColor: "#fff",
                border: `5px solid ${blue}`,
                borderRadius: 24,
              }}
            />
            <div
              style={{
                ...box(x + 24, 775, 160, 60),
                ...centered,
                justifyItems: "start",
                color: violet,
                fontSize: 40,
                fontWeight: 700,
              }}
            >
              {label}
            </div>
            <div
              style={{
                ...box(x + 190, 740, 150, 130),
                ...centered,
                color: blue,
                fontFamily: "JetBrains Mono",
                fontSize: 84,
                fontWeight: 700,
                opacity: 1 - target,
              }}
            >
              {before}
            </div>
            <div
              style={{
                ...box(x + 190, 740, 150, 130),
                ...centered,
                color: blue,
                fontFamily: "JetBrains Mono",
                fontSize: 84,
                fontWeight: 700,
                opacity: target,
              }}
            >
              {after}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          ...box(1640, 720, 200, 170),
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
