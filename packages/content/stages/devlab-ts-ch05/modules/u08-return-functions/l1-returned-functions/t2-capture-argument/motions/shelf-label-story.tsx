// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 620 より上)
// 0 「西棟の端末で、棚札を作ります。」看板「西棟の端末」と、何も書いていない棚札が出る。
// 1 「棚札には、棟と棚番号を並べます。」棚札に「西-3」が出る。「西」の下に「棟」、「3」の下に「棚番号」。
// 2 「棟は最初に 1 回だけ渡し、あとは棚番号だけを渡したいと思います。」
//   1 枚目の下に 2 枚目の棚札が薄く出る。薄い「西」と、ピンクの破線の枠の中の薄い「8」。
// 3 「棚番号だけを受け取る関数は、どこから西を読めばよいでしょうか。」ピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 看板 [560,100,520,90]、棚札 [560,220,800,180]。
// 1: 0 に「西」 [610,235,260,110]・「棟」 [610,341,260,50]、「-」 [870,235,100,110]、
//    「3」 [970,235,340,110]・「棚番号」 [970,341,340,50]。
// 2: 1 に 2 枚目の棚札 [560,430,800,180] (不透明度 0.4)、破線の枠 [962,445,356,150]。
// 3: 2 に「?」 [1420,300,240,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import { blue, pink, violet } from "./stamp-parts";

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

const firstLabel: Rect = { x: 560, y: 220, width: 800, height: 180 };
const secondLabel: Rect = { x: 560, y: 430, width: 800, height: 180 };

function Paper({ rect, opacity }: { rect: Rect; opacity: number }) {
  return (
    <div
      style={{
        ...position(rect),
        boxSizing: "border-box",
        background: "#fff",
        border: "3px solid #C9C9D0",
        borderRadius: 20,
        boxShadow: "0 8px 20px rgba(14,14,16,0.18)",
        opacity,
      }}
    />
  );
}

function Part({
  rect,
  text,
  caption,
  color,
  opacity,
}: {
  rect: Rect;
  text: string;
  caption?: string;
  color: string;
  opacity: number;
}) {
  return (
    <div style={{ ...position(rect), ...center, opacity }}>
      <div
        style={{
          color,
          fontFamily: text === "西" ? japanese : mono,
          fontSize: 96,
          fontWeight: 700,
          fontVariantLigatures: "none",
        }}
      >
        {text}
      </div>
      {caption ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: rect.height - 4,
            textAlign: "center",
            color: ink,
            fontFamily: japanese,
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  );
}

export default function ShelfLabelStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 1.5, 2.1, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const sign = easeOut(progress(0, 0, 0.4));
  const paper = easeOut(progress(0, 0.3, 0.4));
  const filled = easeOut(progress(1, 0, 0.4));
  const second = easeOut(progress(2, 0, 0.5));
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <div
        style={{
          ...position({ x: 560, y: 100, width: 520, height: 90 }),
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
        西棟の端末
      </div>
      <Paper rect={firstLabel} opacity={paper} />
      <Part
        rect={{ x: 610, y: 235, width: 260, height: 110 }}
        text="西"
        caption="棟"
        color={blue}
        opacity={filled}
      />
      <Part
        rect={{ x: 870, y: 235, width: 100, height: 110 }}
        text="-"
        color={ink}
        opacity={filled}
      />
      <Part
        rect={{ x: 970, y: 235, width: 340, height: 110 }}
        text="3"
        caption="棚番号"
        color={violet}
        opacity={filled}
      />
      <Paper rect={secondLabel} opacity={0.4 * second} />
      <Part
        rect={{ x: 610, y: 465, width: 260, height: 110 }}
        text="西"
        color={blue}
        opacity={0.4 * second}
      />
      <Part
        rect={{ x: 870, y: 465, width: 100, height: 110 }}
        text="-"
        color={ink}
        opacity={0.4 * second}
      />
      <Part
        rect={{ x: 970, y: 465, width: 340, height: 110 }}
        text="8"
        color={violet}
        opacity={0.4 * second}
      />
      <div
        style={{
          ...position({ x: 962, y: 445, width: 356, height: 150 }),
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          boxSizing: "border-box",
          opacity: second,
        }}
      />
      <div
        style={{
          ...position({ x: 1420, y: 300, width: 240, height: 260 }),
          ...center,
          borderRadius: 40,
          background: "rgba(255,255,255,0.92)",
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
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
