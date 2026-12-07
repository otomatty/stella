// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「棚札 C3 を刷るには、札の幅を求めます。」左に棚札「C3」が出る。その下に定規が出て、看板「幅 4」が付く。
// 1 「同じ棚札 C3 を、もう一度刷ります。」右に、同じ棚札「C3」が出る。
// 2 「二度目は、前に求めた幅をそのまま使いたいと思います。」右の棚札の下に、ピンクの破線の枠。中に薄い字で「幅 4」。
// 3 「求めた幅は、どこに覚えておけばよいでしょうか。」2 枚の棚札の間にピンクの大きな「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 棚札 [240,230,300,190]、定規 [130,470,520,72]、看板「幅 4」 [700,462,220,90]。
// 1: 0 に右の棚札 [1250,230,300,190]。
// 2: 1 に破線の枠 [1190,455,420,120]。
// 3: 2 に「?」 [840,200,240,240]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import ruler from "../assets/art/ruler.png";
import {
  center,
  clamp,
  easeOut,
  ink,
  japanese,
  PinkFrame,
  pink,
  position,
  ShelfTag,
  Sign,
} from "./card-box-parts";

export default function WidthWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.5, 0.8, 1.2, 1.0]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const left = easeOut(progress(0, 0, 0.4));
  const rulerIn = easeOut(progress(0, 0.5, 0.4));
  const sign = easeOut(progress(0, 1.0, 0.4));
  const right = easeOut(progress(1, 0, 0.4));
  const wish = easeOut(progress(2, 0, 0.4));
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <ShelfTag rect={{ x: 240, y: 230, width: 300, height: 190 }} opacity={left} />
      <Img
        src={ruler}
        alt=""
        style={{
          ...position({ x: 130, y: 470, width: 520, height: 72 }),
          opacity: rulerIn,
          transform: `translateY(${20 * (1 - rulerIn)}px)`,
        }}
      />
      <Sign rect={{ x: 700, y: 462, width: 220, height: 90 }} opacity={sign} fontSize={56}>
        幅 4
      </Sign>
      <ShelfTag rect={{ x: 1250, y: 230, width: 300, height: 190 }} opacity={right} />
      <PinkFrame rect={{ x: 1190, y: 455, width: 420, height: 120 }} opacity={wish} dashed />
      <div
        style={{
          ...position({ x: 1190, y: 455, width: 420, height: 120 }),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 56,
          fontWeight: 700,
          opacity: wish * 0.35,
        }}
      >
        幅 4
      </div>
      <div
        style={{
          ...position({ x: 840, y: 200, width: 240, height: 240 }),
          ...center,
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
