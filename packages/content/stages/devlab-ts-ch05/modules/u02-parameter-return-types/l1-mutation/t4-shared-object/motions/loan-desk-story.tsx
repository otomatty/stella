// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「窓口が持っているのは、この本の貸出記録です。」机の上に「貸出記録」の紙が出る。行「延長の残り」の値はまだ空。
// 1 「貸出期限は、あと 2 回延ばせます。」行「延長の残り」に値「2 回」が出る。
// 2 「今回、窓口で延長を 1 回受け付けます。」紙の右に、看板「延長 1 回」が出る。
// 3 「記録の残りを、1 回に減らしたいと思います。」「2 回」は濃いまま、その右にピンクの「→」と、ピンクの破線の枠で薄い「1 回」が出る。
// 4 「関数の中からは、どう書けばよいでしょうか。」紙の右の空いた所にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 紙 [380,250,760,380]。
// 1: 0 に値「2 回」 [640,420,190,110]。
// 2: 1 に「延長 1 回」の看板 [1360,250,420,100]。
// 3: 2 に、値「2 回」は濃いまま、ピンクの「→」 [845,420,60,110]・ピンクの破線の枠 [915,420,190,110] の中に薄い「1 回」。
// 4: 3 に「?」の白い箱 [1440,380,200,200] (下端 y 580、看板・机の天板に重ねない)。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { pink } from "./loan-parts";

type Rect = { x: number; y: number; width: number; height: number };

const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const paper = { x: 380, y: 250, width: 760, height: 380 };
const valueRect = { x: 640, y: 420, width: 190, height: 110 };
const arrowRect = { x: 845, y: 420, width: 60, height: 110 };
const ghostRect = { x: 915, y: 420, width: 190, height: 110 };

export default function LoanDeskStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [0.8, 0.7, 2.1, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const sheet = easeOut(progress(0, 0, 0.5));
  const value = easeOut(progress(1, 0, 0.4));
  const sign = easeOut(progress(2, 0, 0.4));
  const fade = progress(3, 0, 0.4);
  const question = easeOut(progress(4, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div
        style={{
          ...position(paper),
          background: "#fff",
          border: "2px solid #DDDDE2",
          borderRadius: 18,
          boxShadow: "0 10px 28px rgba(14,14,16,0.22)",
          boxSizing: "border-box",
          opacity: sheet,
          transform: `scale(${0.94 + 0.06 * sheet})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 36,
            fontFamily: japanese,
            fontSize: 56,
            fontWeight: 700,
            color: ink,
          }}
        >
          貸出記録
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 128,
            height: 2,
            background: "#DDDDE2",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 220,
            fontFamily: japanese,
            fontSize: 44,
            color: ink,
          }}
        >
          延長の残り
        </div>
      </div>
      <div
        style={{
          ...position(valueRect),
          ...center,
          justifyContent: "end",
          color: ink,
          fontFamily: mono,
          fontSize: 80,
          fontWeight: 700,
          fontVariantLigatures: "none",
          opacity: value,
        }}
      >
        2 回
      </div>
      <div
        style={{
          ...position(arrowRect),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 64,
          fontWeight: 700,
          opacity: fade,
        }}
      >
        →
      </div>
      <div
        style={{
          ...position(ghostRect),
          ...center,
          boxSizing: "border-box",
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          color: ink,
          fontFamily: mono,
          fontSize: 64,
          fontWeight: 700,
          fontVariantLigatures: "none",
          opacity: fade * 0.45,
        }}
      >
        1 回
      </div>
      <div
        style={{
          ...position({ x: 1360, y: 250, width: 420, height: 100 }),
          ...center,
          borderRadius: 16,
          background: ink,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 56,
          fontWeight: 700,
          opacity: sign,
          transform: `scale(${0.9 + 0.1 * sign})`,
        }}
      >
        延長 1 回
      </div>
      <div
        style={{
          ...position({ x: 1440, y: 380, width: 200, height: 200 }),
          ...center,
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 160,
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
