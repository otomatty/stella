// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「返却窓口に、控え番号 12 の控えがあります。」天板の上に控えのカード (番号 12 / 棚 B2 / 受け取り ○) が出て、青の付箋 slips が貼られる。
// 1 「控えを持って来た人に、棚 B2 を案内します。」カードの「棚 B2」をピンクの枠で囲む。
// 2 「案内したら、控えに受け取り済みの印を残したいと思います。」受け取りの丸に薄い「済」が出て、ピンクの破線の枠で囲む。「棚 B2」の枠は外す。
// 3 「どう書けばよいでしょうか。」右端にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: カード [760,395,400,250]、青の付箋 slips [780,315,240,68]。
// 1: 0 に「棚 B2」の枠 [776,485,368,64]。
// 2: 「受け取り」の枠 (破線) [776,555,368,64]、「済」の印 (中心 [1056,587])。
// 3: 2 に「?」 [1700,300,200,260]。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Slip,
  Stage,
  blue,
  clamp,
  easeOut,
  japanese,
  mono,
  pink,
  pop,
  position,
} from "./slip-story-parts";

const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;
const card = { x: 760, y: 395, width: 400, height: 250 };

export default function SlipWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, [1.5, 1.5, 1.5, 1.5]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const cardIn = easeOut(progress(0, 0, 0.4));
  const note = easeOut(progress(0, 0.5, 0.4));
  const shelfFrame = progress(1, 0.2, 0.4) * (1 - progress(2, 0, 0.3));
  const stamp = easeOut(progress(2, 0.2, 0.5));
  const dashed = progress(2, 0.5, 0.4);
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <Stage>
      <Slip
        x={card.x}
        y={card.y}
        width={card.width}
        height={card.height}
        p={cardIn}
        stamp={stamp}
      />
      <div
        style={{
          ...position({ x: 780, y: 315, width: 240, height: 68 }),
          ...center,
          borderRadius: 6,
          background: blue,
          color: "#fff",
          fontFamily: mono,
          fontSize: 36,
          fontVariantLigatures: "none",
          opacity: Math.min(1, note * 1.5),
          transform: `rotate(-3deg) scale(${0.94 + 0.06 * Math.min(1, note)})`,
        }}
      >
        slips
      </div>
      <div
        style={{
          ...position({ x: 776, y: 485, width: 368, height: 64 }),
          border: `4px solid ${pink}`,
          borderRadius: 14,
          boxSizing: "border-box",
          opacity: shelfFrame,
        }}
      />
      <div
        style={{
          ...position({ x: 776, y: 555, width: 368, height: 64 }),
          border: `4px dashed ${pink}`,
          borderRadius: 14,
          boxSizing: "border-box",
          opacity: dashed,
        }}
      />
      <div
        style={{
          ...position({ x: 1700, y: 300, width: 200, height: 260 }),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
          ...pop(question),
        }}
      >
        ?
      </div>
    </Stage>
  );
}
