// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「町の図書室に、本が三冊あります。」青い表紙の本が 3 冊、机の上に並ぶ。
// 1 「本ごとに、ページ数が違います。」本の札に 320・250・410 が出る。
// 2 「三百ページ以上の本と、それ未満の本の、二つの束に分けたいと思います。」
//   右に点線の枠が 2 つ「300ページ以上」「300ページ未満」出て、320 と 410 が左の枠、250 が右の枠へ移る。
// 3 「どちらの束も、本の配列です。」二つの枠をピンクの輪が囲む。
// 4 「二つの配列を、一つの戻り値で返すには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本 [200,400,220,270]・[480,400,220,270]・[760,400,220,270]。
// 1: 0 に札 [230,500,160,90] など (数字入り)。
// 2: 枠 [1020,360,440,330]・[1500,360,360,330]。本は 0.62 倍 (136×168) で枠の中の y 500。
// 3: 輪 [1008,348,464,354]・[1488,348,384,354]。
// 4: 「?」 [1420,150,160,180]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, lerp, pink, useMotionTime } from "./split-parts";

const japanese = "Noto Sans JP";
const mono = "JetBrains Mono";
const mute = "#595961";

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

const books = [
  { pages: "320", x: 200, to: { x: 1050, y: 500 } },
  { pages: "250", x: 480, to: { x: 1530, y: 500 } },
  { pages: "410", x: 760, to: { x: 1210, y: 500 } },
] as const;

export default function BooksStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.2, 2, 1, 1.2]);
  const show = progress(0, 0, 0.5);
  const numbers = progress(1, 0, 0.4);
  const frames = progress(2, 0, 0.4);
  const move = progress(2, 0.6, 1.6);
  const ring = progress(3, 0, 0.4);
  const question = progress(4, 0, 0.4);
  const scale = lerp(1, 0.62, move);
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
      {[
        { x: 1020, y: 360, w: 440, caption: "300ページ以上" },
        { x: 1500, y: 360, w: 360, caption: "300ページ未満" },
      ].map(({ x, y, w, caption }) => (
        <div
          key={caption}
          style={{
            ...box(x, y, w, 330),
            boxSizing: "border-box",
            border: `4px dashed ${mute}`,
            borderRadius: 24,
            backgroundColor: "rgba(255,255,255,0.8)",
            opacity: frames,
          }}
        >
          <div
            style={{
              ...box(0, 14, w - 8, 44),
              ...centered,
              color: mute,
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            {caption}
          </div>
        </div>
      ))}
      <div
        style={{
          ...box(1008, 348, 464, 354),
          boxSizing: "border-box",
          border: `6px solid ${pink}`,
          borderRadius: 30,
          opacity: ring,
        }}
      />
      <div
        style={{
          ...box(1488, 348, 384, 354),
          boxSizing: "border-box",
          border: `6px solid ${pink}`,
          borderRadius: 30,
          opacity: ring,
        }}
      />
      {books.map(({ pages, x, to }) => {
        const left = lerp(x, to.x, move);
        const top = lerp(400, to.y, move);
        return (
          <div key={pages} style={{ ...box(left, top, 220 * scale, 270 * scale), opacity: show }}>
            <div
              style={{
                ...box(0, 0, 220 * scale, 270 * scale),
                backgroundColor: blue,
                borderRadius: 16 * scale,
                boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
              }}
            />
            <div
              style={{
                ...box(30 * scale, 70 * scale, 160 * scale, 100 * scale),
                ...centered,
                backgroundColor: "#fff",
                borderRadius: 12 * scale,
                color: ink,
                fontFamily: mono,
                fontSize: 54 * scale,
                fontWeight: 700,
                opacity: numbers,
              }}
            >
              {pages}
            </div>
          </div>
        );
      })}
      <div
        style={{
          ...box(1420, 150, 160, 180),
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
