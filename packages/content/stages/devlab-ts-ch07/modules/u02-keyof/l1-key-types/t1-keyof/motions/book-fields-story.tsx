// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の本には、番号と題名と著者とページ数の四つの項目があります。」青い「本」の札と、四つの枠 (番号・題名・著者・ページ数) が出る。
// 1 「項目の名前を一つ受け取る関数を作るとします。」下にすみれ色の破線の枠 (名前の受け皿) が出る。
// 2 「受け取る名前は、本にある項目の名前だけに限りたいと思います。」
//   四つの項目の見出しがすみれ色になり、受け皿に同じ四つの名前の札 (すみれ色) が並ぶ。
// 3 「本にある項目名だけを受け取る型は、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [340,160,1240,340]、題 [372,184,120,56]、枠 [380,270,270,190]・[680,270,270,190]・[980,270,270,190]・[1280,270,270,190]。
// 1: 受け皿 [340,560,1240,170]。
// 2: 名前の札 [380,600,270,90]・[680,600,270,90]・[980,600,270,90]・[1280,600,270,90]。
// 3: 「?」 [1640,560,200,200]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import reception from "../assets/art/reception-desk.png";
import { blue, grey, ink, mute, paper, pink, useMotionTime, violet, white } from "./keyof-parts";

const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const names = ["番号", "題名", "著者", "ページ数"] as const;
const x0 = (i: number) => 380 + 300 * i;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

export default function BookFieldsStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 0.8, 1.2, 0.8]);
  const show = progress(0, 0, 0.5);
  const tray = progress(1, 0, 0.5);
  const pick = progress(2, 0, 0.6);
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
      <Img src={reception} alt="" style={box(0, 0, 1920, 960)} />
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
            ...box(372, 184, 120, 56),
            ...centered,
            backgroundColor: blue,
            borderRadius: 12,
            color: white,
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          本
        </div>
        {names.map((n, i) => (
          <div key={n}>
            <div
              style={{
                ...box(x0(i), 270, 270, 190),
                boxSizing: "border-box",
                backgroundColor: paper,
                border: `3px solid ${grey}`,
                borderRadius: 20,
              }}
            />
            <div
              style={{
                ...box(x0(i), 350, 270, 60),
                ...centered,
                color: pick > 0.5 ? violet : mute,
                fontSize: 40,
                fontWeight: 700,
              }}
            >
              {n}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          ...box(340, 560, 1240, 170),
          boxSizing: "border-box",
          backgroundColor: white,
          border: `4px dashed ${violet}`,
          borderRadius: 28,
          opacity: tray,
        }}
      />
      {names.map((n, i) => (
        <div
          key={n}
          style={{
            ...box(x0(i), 600, 270, 90),
            ...centered,
            boxSizing: "border-box",
            backgroundColor: white,
            border: `4px solid ${violet}`,
            borderRadius: 20,
            color: violet,
            fontSize: 40,
            fontWeight: 700,
            opacity: pick,
            transform: `translateY(${-10 * (1 - pick)}px)`,
          }}
        >
          {n}
        </div>
      ))}
      <div
        style={{
          ...box(1640, 560, 200, 200),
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
