// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の棚は、絵本と小説と案内書の三つのジャンルに分かれています。」青い「棚」の札と、三つの枠 (絵本・小説・案内書) が出る。
// 1 「ジャンルごとの蔵書数を、全ジャンル分そろえて持ちたいと思います。」各枠の下に、青い蔵書数の札 (12 冊・30 冊・8 冊) が 1 枚ずつ付く。
// 2 「ジャンルが一つでも抜けたら気づける型は、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [340,160,1240,340]、題 [372,184,120,56]、枠 [410,270,340,190]・[790,270,340,190]・[1170,270,340,190]。
// 1: 蔵書数の札 [410,525,340,90]・[790,525,340,90]・[1170,525,340,90]。
// 2: 「?」 [1640,520,200,200]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import reception from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime, white } from "./genre-parts";

const paper = "#F4F4F7";
const grey = "#DDDDE2";
const mute = "#6B6B75";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const names = ["絵本", "小説", "案内書"] as const;
const stock = ["12 冊", "30 冊", "8 冊"] as const;
const x0 = (i: number) => 410 + 380 * i;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

export default function GenreShelfStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.2, 0.8]);
  const show = progress(0, 0, 0.5);
  const tags = progress(1, 0, 0.6);
  const question = progress(2, 0, 0.4);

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
          棚
        </div>
        {names.map((n, i) => (
          <div key={n}>
            <div
              style={{
                ...box(x0(i), 270, 340, 190),
                boxSizing: "border-box",
                backgroundColor: paper,
                border: `3px solid ${grey}`,
                borderRadius: 20,
              }}
            />
            <div
              style={{
                ...box(x0(i), 350, 340, 60),
                ...centered,
                color: mute,
                fontSize: 44,
                fontWeight: 700,
              }}
            >
              {n}
            </div>
          </div>
        ))}
      </div>
      {stock.map((t, i) => (
        <div
          key={t}
          style={{
            ...box(x0(i), 525, 340, 90),
            ...centered,
            boxSizing: "border-box",
            backgroundColor: white,
            border: `4px solid ${blue}`,
            borderRadius: 20,
            color: blue,
            fontSize: 44,
            fontWeight: 700,
            opacity: tags,
            transform: `translateY(${-10 * (1 - tags)}px)`,
          }}
        >
          {t}
        </div>
      ))}
      <div
        style={{
          ...box(1640, 520, 200, 200),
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
