// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「閲覧席の順番待ちに、受付番号 7 が残っています。」板「順番待ち」が出ていて、札「7」が 1 つ目のフックに降りて掛かる。
// 1 「その次は受付番号 15 です。」札「15」が 2 つ目のフックに降りて掛かる。
// 2 「閉館したら、この一覧から両方の番号を消したいと思います。」板の右上に「閉館」の看板を出す。
//   続けて 2 枚の札が薄くなり、札のあった位置にピンクの破線の枠が出る。
// 3 「この一覧を空にするには、どう書けばよいでしょうか。」板の右側の空いた所にピンクの「?」を出す。札は薄いまま。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 板 [660,210,600,430]、札「7」 [722,357,110,170]。
// 1: 0 に札「15」 [844,357,110,170]。
// 2: 1 に 2 枚の札を薄く (不透明度 0.35)、札の破線の枠 [718,353,118,178]・[840,353,118,178]、
//    「閉館」の看板 [1320,210,260,100]。
// 3: 2 に「?」 [1340,350,240,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import seatTag from "../assets/art/seat-tag.png";
import tagBoard from "../assets/art/tag-board.png";
import { pink } from "./clear-parts";

type Rect = { x: number; y: number; width: number; height: number };

const ink = "#0E0E10";
const mono = "JetBrains Mono";
const japanese = "Noto Sans JP";
const board = { x: 660, y: 210 };
const tagImage = { width: 110, height: 170 };
const hookX = [117, 239];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

function tagRect(hook: 0 | 1): Rect {
  // 札の穴 (55,29) をフックの中心 (hookX,176) に合わせる。
  return { x: board.x + hookX[hook] - 55, y: board.y + 176 - 29, ...tagImage };
}

function SeatTag({
  rect,
  number,
  drop,
  fade,
}: {
  rect: Rect;
  number: 7 | 15;
  drop: number;
  fade: number;
}) {
  const y = rect.y - 78 * (1 - easeOut(drop));
  return (
    <div style={{ opacity: Math.min(1, drop * 4) * (1 - 0.65 * fade) }}>
      <Img src={seatTag} alt="" style={position({ ...rect, y })} />
      <div
        style={{
          ...position({ x: rect.x + 11, y: y + 53, width: 88, height: 100 }),
          ...center,
          color: ink,
          fontFamily: mono,
          fontSize: 56,
          fontVariantLigatures: "none",
        }}
      >
        {number}
      </div>
    </div>
  );
}

function DashedFrame({ rect, opacity }: { rect: Rect; opacity: number }) {
  return (
    <div
      style={{
        ...position({
          x: rect.x - 4,
          y: rect.y - 4,
          width: rect.width + 8,
          height: rect.height + 8,
        }),
        border: `4px dashed ${pink}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}

export default function QueueClosingStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 0.7, 2.1, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const sign = easeOut(progress(2, 0, 0.4));
  const fade = progress(2, 1, 0.4);
  const question = easeOut(progress(3, 0, 0.4));
  const seven = tagRect(0);
  const fifteen = tagRect(1);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <Img
        src={tagBoard}
        alt=""
        style={position({ x: board.x, y: board.y, width: 600, height: 430 })}
      />
      <div
        style={{
          ...position({ x: board.x + 90, y: board.y + 50, width: 420, height: 70 }),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        順番待ち
      </div>
      <SeatTag rect={seven} number={7} drop={progress(0, 0, 0.4)} fade={fade} />
      <SeatTag rect={fifteen} number={15} drop={progress(1, 0, 0.4)} fade={fade} />
      <DashedFrame rect={seven} opacity={fade} />
      <DashedFrame rect={fifteen} opacity={fade} />
      <div
        style={{
          ...position({ x: 1320, y: 210, width: 260, height: 100 }),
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
        閉館
      </div>
      <div
        style={{
          ...position({ x: 1340, y: 350, width: 240, height: 260 }),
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
