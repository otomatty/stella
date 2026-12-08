// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付に、会員の名前ごとの貸出回数の記録があります。」青い「貸出回数」の札と、会員の枠 (名前 Aki) が出る。
// 1 「Aki さんは、三回借りています。」Aki の枠の下に、青い「3回」の札が付く。
// 2 「まだ借りていない Mio さんは、0 回として扱いたいと思います。」
//   破線の枠 (名前 Mio、「記録なし」) が出て、下に紫の「0回」の札が付く。
// 3 「キーが決まっていない記録から、無いキーを読むには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [340,160,1240,340]、題 [372,184,220,56]、Aki の枠 [410,270,340,190]。
// 1: 0 に「3回」の札 [410,525,340,90]。
// 2: 1 に Mio の破線の枠 [790,270,340,190]、紫の「0回」の札 [790,525,340,90]。
// 3: 2 に「?」 [1640,250,200,200]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, ink, mute, pink, useMotionTime, violet, white } from "./loan-parts";

const paper = "#F4F4F7";
const grey = "#DDDDE2";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const mono = "JetBrains Mono";

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

export default function LoanDeskStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.0, 1.4, 0.8]);
  const show = progress(0, 0, 0.5);
  const aki = progress(1, 0, 0.4);
  const mio = progress(2, 0, 0.4);
  const zero = progress(2, 0.5, 0.9);
  const question = progress(3, 0, 0.4);

  return (
    <div
      style={{
        ...box(0, 0, 1920, 1080),
        backgroundColor: white,
        color: ink,
        fontFamily: "Noto Sans JP",
      }}
    >
      <Img src={desk} alt="" style={box(0, 0, 1920, 960)} />
      <div style={{ opacity: show }}>
        <div
          style={{
            ...box(340, 160, 1240, 340),
            boxSizing: "border-box",
            backgroundColor: white,
            border: `4px solid ${blue}`,
            borderRadius: 28,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        <div
          style={{
            ...box(372, 184, 220, 56),
            ...centered,
            backgroundColor: blue,
            borderRadius: 12,
            color: white,
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          貸出回数
        </div>
        <div
          style={{
            ...box(410, 270, 340, 190),
            boxSizing: "border-box",
            backgroundColor: paper,
            border: `3px solid ${grey}`,
            borderRadius: 20,
          }}
        />
        <div
          style={{
            ...box(410, 350, 340, 60),
            ...centered,
            color: mute,
            fontFamily: mono,
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          Aki
        </div>
      </div>
      <div style={{ opacity: aki, transform: `translateY(${-10 * (1 - aki)}px)` }}>
        <div
          style={{
            ...box(410, 525, 340, 90),
            ...centered,
            boxSizing: "border-box",
            backgroundColor: white,
            border: `4px solid ${blue}`,
            borderRadius: 20,
            color: blue,
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          3回
        </div>
      </div>
      <div style={{ opacity: mio }}>
        <div
          style={{
            ...box(790, 270, 340, 190),
            boxSizing: "border-box",
            backgroundColor: white,
            border: `3px dashed ${mute}`,
            borderRadius: 20,
          }}
        />
        <div
          style={{
            ...box(790, 300, 340, 60),
            ...centered,
            color: mute,
            fontFamily: mono,
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          Mio
        </div>
        <div
          style={{
            ...box(790, 380, 340, 50),
            ...centered,
            color: mute,
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          記録なし
        </div>
      </div>
      <div
        style={{
          ...box(790, 525, 340, 90),
          ...centered,
          boxSizing: "border-box",
          backgroundColor: white,
          border: `4px solid ${violet}`,
          borderRadius: 20,
          color: violet,
          fontSize: 44,
          fontWeight: 700,
          opacity: zero,
          transform: `translateY(${-10 * (1 - zero)}px)`,
        }}
      >
        0回
      </div>
      <div
        style={{
          ...box(1640, 250, 200, 200),
          ...centered,
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: 40,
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
