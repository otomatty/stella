// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「配架予定に、絵本と小説と案内書の三つの棚があります。」青い「配架予定」の札と、すみれ色の三つの棚の枠 (絵本・小説・案内書) が出る。
// 1 「棚ごとに、並べる本の題名が入っています。」各枠の中に、青い題名の札 (絵本 2 枚・小説 1 枚・案内書 3 枚) が出る。
// 2 「この予定を、ジャンルの決まった順に 1 つずつ見ていきたいと思います。」各枠の左上にピンクの丸 1・2・3 が順に出て、枠の間に矢印が出る。
// 3 「記録のキーを、ジャンルの型のまま順に取り出すには、どう書けばよいでしょうか。」右にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [340,150,1240,430]、題 [372,170,200,56]、枠 [410,250,340,270]・[790,250,340,270]・[1170,250,340,270]。
// 1: 題名の札は各枠の x+20 から、y=330 から 62 ごと (幅 300、高さ 50)。
// 2: 丸 [422,260,56,56]・[802,260,56,56]・[1182,260,56,56]、矢印 [750,360,40,40]・[1130,360,40,40]。
// 3: 「?」 [1640,300,200,200]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, ink, pink, useMotionTime, violet, white } from "./key-parts";

const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const names = ["絵本", "小説", "案内書"] as const;
const titles = [["雨の日", "くま"], ["月の本"], ["地図", "川", "森"]] as const;
const x0 = (i: number) => 410 + 380 * i;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

export default function ShelfPlanStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.2, 2.4, 0.8]);
  const show = progress(0, 0, 0.5);
  const chip = (i: number) => progress(1, i * 0.25, i * 0.25 + 0.5);
  const order = (i: number) => progress(2, 0.2 + i * 0.7, 0.2 + i * 0.7 + 0.4);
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
            ...box(340, 150, 1240, 430),
            boxSizing: "border-box",
            backgroundColor: white,
            border: `4px solid ${blue}`,
            borderRadius: 28,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        <div
          style={{
            ...box(372, 170, 200, 56),
            ...centered,
            backgroundColor: blue,
            borderRadius: 12,
            color: white,
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          配架予定
        </div>
        {names.map((n, i) => (
          <div key={n}>
            <div
              style={{
                ...box(x0(i), 250, 340, 270),
                boxSizing: "border-box",
                backgroundColor: white,
                border: `4px solid ${violet}`,
                borderRadius: 20,
              }}
            />
            <div
              style={{
                ...box(x0(i) + 70, 258, 260, 60),
                ...centered,
                color: violet,
                fontSize: 44,
                fontWeight: 700,
              }}
            >
              {n}
            </div>
          </div>
        ))}
      </div>
      {titles.map((list, i) =>
        list.map((t, j) => (
          <div
            key={t}
            style={{
              ...box(x0(i) + 20, 336 + j * 62, 300, 50),
              ...centered,
              boxSizing: "border-box",
              backgroundColor: white,
              border: `3px solid ${blue}`,
              borderRadius: 12,
              color: blue,
              fontSize: 30,
              fontWeight: 700,
              opacity: chip(i),
              transform: `translateY(${-8 * (1 - chip(i))}px)`,
            }}
          >
            {t}
          </div>
        )),
      )}
      {names.map((n, i) => (
        <div
          key={n}
          style={{
            ...box(x0(i) + 12, 260, 56, 56),
            ...centered,
            backgroundColor: pink,
            borderRadius: 28,
            color: white,
            fontSize: 36,
            fontWeight: 700,
            opacity: order(i),
            transform: `scale(${0.9 + 0.1 * order(i)})`,
          }}
        >
          {i + 1}
        </div>
      ))}
      {[0, 1].map((i) => (
        <svg
          key={i}
          width={40}
          height={40}
          viewBox="0 0 40 40"
          style={{ position: "absolute", left: x0(i) + 340, top: 360, opacity: order(i + 1) }}
          fill="none"
          stroke={pink}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 20 H34 M22 8 L34 20 L22 32" />
        </svg>
      ))}
      <div
        style={{
          ...box(1640, 300, 200, 200),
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
