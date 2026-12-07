// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付の机に、本の情報と検索欄があります。」左に青の枠の本のカード (4 行)、右に検索欄 (空) が出る。
// 1 「検索欄には、利用者が好きな文字を入れます。」検索欄に pages と 1 字ずつ入る。
// 2 「その文字が本の項目名なら、その項目を読みたいと思います。」カードの pages の行がピンクになり、矢印の先に値の札 320 が出る。
// 3 「ただの文字列を、項目名として読むには、どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: カード [200,150,560,430]、行は y=240 から 80 ごと (高さ 64)。検索欄 [900,200,700,110]。
// 1: 検索欄の文字 [1010,215,560,80]。
// 2: pages の行 [218,480,524,64]、値の札 [900,450,300,100]、矢印 [750,512,150,0]。
// 3: 「?」 [1660,330,220,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

const blue = "#2563EB";
const pink = "#E62F9A";
const ink = "#0E0E10";
const japanese = "Noto Sans JP";
const mono = "'JetBrains Mono', 'Noto Sans JP'";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (p: number) => 1 - (1 - p) ** 3;
const rows = [
  ["id", "3"],
  ["title", "月の本"],
  ["author", "山田"],
  ["pages", "320"],
] as const;
const typed = "pages";

export default function SearchBoxStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 2.4, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const card = easeOut(progress(0, 0.3, 0.5));
  const box = easeOut(progress(0, 0.8, 0.5));
  const typing = progress(1, 0.3, 0.8);
  const letters = Math.round(typing * typed.length);
  const hot = progress(2, 0.2, 0.4);
  const arrow = progress(2, 0.5, 0.4);
  const value = easeOut(progress(2, 0.8, 0.4));
  const question = easeOut(progress(3, 0, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <div
        style={{
          position: "absolute",
          left: 200,
          top: 150,
          width: 560,
          height: 430,
          borderRadius: 28,
          background: "#fff",
          border: `6px solid ${blue}`,
          boxSizing: "border-box",
          opacity: card,
          transform: `scale(${0.94 + 0.06 * card})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: 70,
            background: blue,
            borderRadius: "20px 20px 0 0",
            color: "#fff",
            fontFamily: japanese,
            fontSize: 40,
            fontWeight: 700,
            display: "grid",
            placeItems: "center",
          }}
        >
          本の情報
        </div>
        {rows.map(([label, text], i) => {
          const isPages = i === 3;
          const lit = isPages && hot > 0.5;
          return (
            <div
              key={label}
              style={{
                position: "absolute",
                left: 18,
                top: 90 + i * 80,
                width: 512,
                height: 64,
                borderRadius: 14,
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 24px",
                fontFamily: mono,
                fontSize: 34,
                border: lit ? `4px solid ${pink}` : "none",
                background: lit ? pink : "#F4F4F6",
                color: lit ? "#fff" : ink,
              }}
            >
              <span style={{ fontVariantLigatures: "none" }}>{label}</span>
              <span style={{ fontFamily: japanese }}>{text}</span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 900,
          top: 200,
          width: 700,
          height: 110,
          borderRadius: 55,
          background: "#fff",
          border: `6px solid ${ink}`,
          boxSizing: "border-box",
          opacity: box,
          transform: `scale(${0.94 + 0.06 * box})`,
        }}
      >
        <svg
          width={60}
          height={60}
          viewBox="0 0 60 60"
          style={{ position: "absolute", left: 30, top: 21 }}
          fill="none"
          stroke={ink}
          strokeWidth={7}
          strokeLinecap="round"
        >
          <circle cx={25} cy={25} r={16} />
          <path d="M37 37 L52 52" />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 0,
            height: "100%",
            display: "flex",
            alignItems: "center",
            fontFamily: mono,
            fontSize: 56,
            color: ink,
            fontVariantLigatures: "none",
          }}
        >
          {typed.slice(0, letters)}
        </div>
      </div>
      <svg
        width={170}
        height={60}
        viewBox="0 0 170 60"
        style={{ position: "absolute", left: 740, top: 482, opacity: arrow }}
        fill="none"
        stroke={pink}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 30 H158 M132 8 L158 30 L132 52" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 900,
          top: 450,
          width: 300,
          height: 100,
          borderRadius: 24,
          background: "#fff",
          border: `6px solid ${pink}`,
          boxSizing: "border-box",
          display: "grid",
          placeItems: "center",
          fontFamily: mono,
          fontSize: 56,
          fontWeight: 700,
          color: pink,
          opacity: value,
          transform: `scale(${0.94 + 0.06 * value})`,
        }}
      >
        320
      </div>
      <div
        style={{
          position: "absolute",
          left: 1660,
          top: 330,
          width: 220,
          height: 260,
          display: "grid",
          placeItems: "center",
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 200,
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
