// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付に、窓口の札を作るスタンプがあります。」天板の中央にスタンプが出る。濃い灰の付箋 ReturnDesk がスタンプの上に付く。
// 1 「スタンプを押すと、札が一枚できます。」スタンプ (付箋つき) が左へ動いて下がり、上がる。押した所に札「返却窓口」(青の枠) ができる。
// 2 「もう一度押すと、札がもう一枚できます。」スタンプが右へ動いて下がり、上がる。札「返却窓口」(紫の枠) ができる。
// 3 「同じスタンプで作っても、二枚は別々の札です。」スタンプが札の間 (元の位置) へ戻り、2 枚の札を、それぞれピンクの枠で囲む。
//   スタンプの画像は灰の濃淡 (grayscale) にして、紫 = 二つ目の窓口と紛れないようにする。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: スタンプ [865,360,190,280]、付箋 ReturnDesk [810,272,300,76]。
// 1: スタンプ [505,120,190,280]、付箋 [450,32,300,76]、札 (青) [420,535,360,110]。
// 2: スタンプ [1225,120,190,280]、付箋 [1170,32,300,76]、札 (紫) [1140,535,360,110]。
// 3: スタンプ [865,360,190,280]、付箋 [810,272,300,76]、札の枠 [408,523,384,134]・[1128,523,384,134] (ピンク)。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import stamp from "../assets/art/date-stamp.png";
import {
  DeskTag,
  Stage,
  blue,
  center,
  clamp,
  easeOut,
  ink,
  mono,
  position,
  pop,
  violet,
} from "./desks-story-parts";

const stampW = 190;
const stampH = 280;

export default function DeskStampStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const time = beatClock(beats, [1.4, 2.6, 2.4, 1.6]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(seconds, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  const track = (points: [number, number, number][]) =>
    interpolate(
      seconds,
      points.map(([beat, offset]) => time(beat, offset)),
      points.map(([, , value]) => value),
      clamp,
    );

  // スタンプの位置 [文, 文内の秒, 中心の x, 下端の y]: 元の位置 → 左へ → 押す → 上がる → 右へ → 押す → 上がる。
  const poses: [number, number, number, number][] = [
    [0, 0, 960, 640],
    [1, 0, 960, 640],
    [1, 0.5, 600, 400],
    [1, 1.1, 600, 600],
    [1, 1.5, 600, 600],
    [1, 2.1, 600, 400],
    [2, 0, 600, 400],
    [2, 0.6, 1320, 400],
    [2, 1.1, 1320, 600],
    [2, 1.5, 1320, 600],
    [2, 2.0, 1320, 400],
    [3, 0, 1320, 400],
    [3, 0.5, 960, 400],
    [3, 0.9, 960, 640],
  ];
  const cx = track(poses.map(([b, o, x]) => [b, o, x]));
  const bottom = track(poses.map(([b, o, , y]) => [b, o, y]));

  const stampShow = easeOut(progress(0, 0.1, 0.5));
  const sticker = easeOut(progress(0, 0.8, 0.4));
  const firstTag = easeOut(progress(1, 1.3, 0.3));
  const secondTag = easeOut(progress(2, 1.3, 0.3));
  const ring = easeOut(progress(3, 0.9, 0.4));

  return (
    <Stage>
      <DeskTag cx={600} show={firstTag} color={blue} ring={ring} />
      <DeskTag cx={1320} show={secondTag} color={violet} ring={ring} />
      <Img
        src={stamp}
        alt=""
        style={{
          ...position({ x: cx - stampW / 2, y: bottom - stampH, width: stampW, height: stampH }),
          ...pop(stampShow),
          filter: "grayscale(1)",
        }}
      />
      <div
        style={{
          ...position({ x: cx - 150, y: bottom - stampH - 88, width: 300, height: 76 }),
          ...center,
          ...pop(sticker),
          borderRadius: 20,
          background: ink,
          color: "#fff",
          fontFamily: mono,
          fontSize: 42,
          fontWeight: 700,
          fontVariantLigatures: "none",
        }}
      >
        ReturnDesk
      </div>
    </Stage>
  );
}
