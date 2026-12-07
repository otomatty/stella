// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「町の図書室に、本が七冊あります。」青い表紙の本が 7 冊、机の上に一列に並ぶ (表紙に 1〜7)。
// 1 「棚は、一段に三冊まで並べられます。」点線の段が 3 つ出る。各段に三冊ぶんの枠。
// 2 「七冊を、三冊ずつの段に区切って棚に並べたいと思います。」本が 3 冊・3 冊・1 冊の順に段へ移る。
// 3 「最後の段は、残りの一冊だけです。」三段目をピンクの輪が囲む。
// 4 「決まった冊数ずつに区切るには、どう書けばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本 [120+150×k,180,120,160] (k = 0〜6)。
// 1: 段 [120,400,470,130]・[120,550,470,130]・[120,700,470,130]。
// 2: 本は 0.7 倍 (84×112)、段の中の x = 140 + 150 × 番号・y = 段の y + 9。
// 3: 輪 [108,688,494,154]。
// 4: 「?」 [1100,380,160,180]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import readingRoom from "../assets/art/reading-room.png";
import { blue, ink, lerp, pink, useMotionTime } from "./chunk-parts";

const mono = "JetBrains Mono";
const mute = "#595961";
const stripTop = [400, 550, 700] as const;

function box(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}
const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

export default function ShelfStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.4, 1.2, 2.2, 1.2, 1.4]);
  const show = progress(0, 0, 0.5);
  const frames = progress(1, 0, 0.4);
  const move = progress(2, 0.4, 1.7);
  const ring = progress(3, 0, 0.4);
  const question = progress(4, 0, 0.4);
  const scale = lerp(1, 0.7, move);
  return (
    <div style={{ ...box(0, 0, 1920, 1080), backgroundColor: "#fff", color: ink }}>
      <Img src={readingRoom} alt="" style={box(0, 0, 1920, 960)} />
      {stripTop.map((y) => (
        <div
          key={y}
          style={{
            ...box(120, y, 470, 130),
            boxSizing: "border-box",
            border: `4px dashed ${mute}`,
            borderRadius: 24,
            backgroundColor: "rgba(255,255,255,0.8)",
            opacity: frames,
          }}
        />
      ))}
      <div
        style={{
          ...box(108, 688, 494, 154),
          boxSizing: "border-box",
          border: `6px solid ${pink}`,
          borderRadius: 30,
          opacity: ring,
        }}
      />
      {[1, 2, 3, 4, 5, 6, 7].map((id, k) => {
        const strip = Math.floor(k / 3);
        const slot = k % 3;
        const left = lerp(120 + 150 * k, 140 + 150 * slot, move);
        const top = lerp(180, stripTop[strip] + 9, move);
        return (
          <div key={id} style={{ ...box(left, top, 120 * scale, 160 * scale), opacity: show }}>
            <div
              style={{
                ...box(0, 0, 120 * scale, 160 * scale),
                backgroundColor: blue,
                borderRadius: 14 * scale,
                boxShadow: "0 8px 20px rgba(14,14,16,0.16)",
              }}
            />
            <div
              style={{
                ...box(20 * scale, 50 * scale, 80 * scale, 60 * scale),
                ...centered,
                backgroundColor: "#fff",
                borderRadius: 10 * scale,
                color: ink,
                fontFamily: mono,
                fontSize: 40 * scale,
                fontWeight: 700,
              }}
            >
              {id}
            </div>
          </div>
        );
      })}
      <div
        style={{
          ...box(1100, 380, 160, 180),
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
