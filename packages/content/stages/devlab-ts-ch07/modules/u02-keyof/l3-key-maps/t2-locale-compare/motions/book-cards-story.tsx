// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「図書室の本の札を、ページ数の少ない順に並べています。」三枚の札 (書名とページ数) が出る。ページ数は青。
// 1 「ページ数は数値なので、引き算で比べています。」札の間に青い丸の「−」と「引き算」の文字が出る。
// 2 「次は、書名の順にも並べたいと思います。」ページ数が薄れ、書名が紫の枠で強調される。青い丸は消える。
// 3 「引き算できない文字列の大小は、どう比べればよいでしょうか。」札の間にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 台 [240,250,1440,460]、札 [300,330,400,300]・[760,330,400,300]・[1220,330,400,300]。
// 1: 0 に丸 [690,440,80,80]・[1150,440,80,80]、「引き算」 [660,650,140,40]・[1120,650,140,40]。
// 2: 札の書名 [320,370,360,70]・[780,370,360,70]・[1240,370,360,70] が紫、ページ数が薄れる。
// 3: 丸のところにピンクの「?」 [690,440,80,80]・[1150,440,80,80]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingRoom from "../assets/art/reading-room.png";
import { blue, grey, ink, mute, paper, pink, useMotionTime, violet } from "./locale-parts";

const japanese = "Noto Sans JP";
const mono = "JetBrains Mono";
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const cards = [
  { title: "Clouds", pages: "36", x: 300 },
  { title: "Birds", pages: "48", x: 760 },
  { title: "Atlas", pages: "120", x: 1220 },
] as const;

export default function BookCardsStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.0, 1.0, 0.8]);
  const show = progress(0, 0, 0.5);
  const minus = progress(1, 0, 0.4) * (1 - progress(2, 0, 0.4));
  const titles = progress(2, 0, 0.5);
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
        <div
          style={{
            ...box(240, 250, 1440, 460),
            boxSizing: "border-box",
            backgroundColor: "rgba(255,255,255,0.94)",
            border: `3px solid ${grey}`,
            borderRadius: 32,
            boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
          }}
        />
        {cards.map(({ title, pages, x }) => (
          <div key={title}>
            <div
              style={{
                ...box(x, 330, 400, 300),
                boxSizing: "border-box",
                backgroundColor: paper,
                border: `3px solid ${grey}`,
                borderRadius: 24,
              }}
            />
            <div
              style={{
                ...box(x + 20, 370, 360, 70),
                ...centered,
                boxSizing: "border-box",
                border: `${titles > 0 ? 5 : 0}px solid ${violet}`,
                borderRadius: 14,
                color: titles > 0 ? violet : ink,
                fontFamily: mono,
                fontSize: 52,
                fontWeight: 700,
              }}
            >
              {title}
            </div>
            <div
              style={{
                ...box(x + 20, 470, 360, 40),
                ...centered,
                color: mute,
                fontSize: 30,
                fontWeight: 700,
                opacity: 1 - 0.55 * titles,
              }}
            >
              ページ数
            </div>
            <div
              style={{
                ...box(x + 20, 520, 360, 80),
                ...centered,
                color: blue,
                fontFamily: mono,
                fontSize: 62,
                fontWeight: 700,
                opacity: 1 - 0.65 * titles,
              }}
            >
              {pages}
            </div>
          </div>
        ))}
        {[730, 1190].map((cx) => (
          <div key={cx}>
            <div
              style={{
                ...box(cx - 40, 440, 80, 80),
                ...centered,
                backgroundColor: blue,
                borderRadius: 40,
                color: "#fff",
                fontSize: 64,
                fontWeight: 700,
                opacity: minus,
              }}
            >
              −
            </div>
            <div
              style={{
                ...box(cx - 70, 650, 140, 40),
                ...centered,
                color: blue,
                fontSize: 30,
                fontWeight: 700,
                opacity: minus,
              }}
            >
              引き算
            </div>
            <div
              style={{
                ...box(cx - 40, 440, 80, 80),
                ...centered,
                backgroundColor: pink,
                borderRadius: 40,
                color: "#fff",
                fontSize: 60,
                fontWeight: 700,
                opacity: question,
                transform: `scale(${0.9 + 0.1 * question})`,
              }}
            >
              ?
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
