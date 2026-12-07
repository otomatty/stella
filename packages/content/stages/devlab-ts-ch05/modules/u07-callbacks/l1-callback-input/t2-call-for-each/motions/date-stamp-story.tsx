// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付には、日付を合わせて押す日付印が一つあります。」日付印をピンクの枠で一度囲む。
//   左に札「3 日」「7 日」、中央に日付印と付箋 stamp、右に控えの紙 (灰の細い枠の空欄 2 つ)。
// 1 「3 日に合わせて押すと、一つ目の印字ができます。」札「3 日」が紫の枠で明るくなり「7 日」は薄くなる。
//   日付印が控えの 1 つ目の欄の上へ動いて下がり (押す)、上がって左の脇へ寄ると、欄に「貸出3日」が残る。
// 2 「7 日に合わせて、同じ日付印をもう一度押します。」札「7 日」が明るく、「3 日」は薄くなる。
//   日付印が 2 つ目の欄を押し、「貸出7日」が残る。日付印は紙の左の脇へ寄る。
// 3 「日付の数だけ、同じ日付印を押していきます。」日付印が元の位置に戻る。
//   2 枚の札が元の明るさに戻り、控えの 2 つの印字をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札「3 日」 [60,250,400,150]・「7 日」 [60,440,400,150]、日付印 [646,256,247,364]、
//    付箋 stamp [640,660,260,96]、控えの紙 [1300,200,560,430]、空欄 [1340,320,480,110]・[1340,460,480,110]、
//    日付印のピンクの枠 [626,236,287,404]。
// 1: 日付印 [1085,140,190,280] (紙の左の脇)、印字「貸出3日」 [1340,320,480,110]。
// 2: 日付印 [1085,200,190,280]、印字「貸出7日」 [1340,460,480,110]。
// 3: 日付印は 0 と同じ位置。印字 2 つとピンクの枠 [1340,320,480,110]・[1340,460,480,110]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import dateStamp from "../assets/art/date-stamp.png";
import desk from "../assets/art/reception-desk.png";
import {
  DayCard,
  ReceiptPaper,
  Sticker,
  type Rect,
  center,
  clamp,
  easeOut,
  ink,
  japanese,
  pink,
  position,
} from "./slip-story-parts";

type Pose = { cx: number; bottom: number; scale: number };

const home: Pose = { cx: 770, bottom: 620, scale: 1.3 };
const aboveReceipt: Pose = { cx: 1580, bottom: 290, scale: 1 };
const pressFirst: Pose = { cx: 1580, bottom: 400, scale: 1 };
const pressSecond: Pose = { cx: 1580, bottom: 540, scale: 1 };
const sideFirst: Pose = { cx: 1180, bottom: 420, scale: 1 };
const sideSecond: Pose = { cx: 1180, bottom: 480, scale: 1 };

const firstSlot: Rect = { x: 1340, y: 320, width: 480, height: 110 };
const secondSlot: Rect = { x: 1340, y: 460, width: 480, height: 110 };

function Slot({
  rect,
  text,
  printed,
  frame,
}: {
  rect: Rect;
  text: string;
  printed: number;
  frame: number;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        boxSizing: "border-box",
        border: "2px solid #DDDDE2",
        borderRadius: 14,
        color: ink,
        fontFamily: japanese,
        fontSize: 56,
        fontWeight: 700,
      }}
    >
      <span style={{ opacity: printed }}>{text}</span>
      {frame > 0 ? (
        <div
          style={{
            position: "absolute",
            inset: -6,
            boxSizing: "border-box",
            border: `4px solid ${pink}`,
            borderRadius: 18,
            opacity: frame,
          }}
        />
      ) : null}
    </div>
  );
}

export default function DateStampStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [1.0, 2.0, 1.5, 1.6]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(seconds, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
  // [文, 文内の秒, 値] を時刻順に並べた折れ線。
  const track = (points: [number, number, number][]) =>
    interpolate(
      seconds,
      points.map(([beat, offset]) => time(beat, offset)),
      points.map(([, , value]) => value),
      clamp,
    );

  // 日付印の位置: 元の位置 → 欄の上 → 押す → 上がる → 紙の脇 → ... → 元の位置。
  const poses: [number, number, Pose][] = [
    [1, 0, home],
    [1, 0.6, aboveReceipt],
    [1, 1.0, pressFirst],
    [1, 1.4, aboveReceipt],
    [1, 1.9, sideFirst],
    [2, 0, sideFirst],
    [2, 0.5, aboveReceipt],
    [2, 0.9, pressSecond],
    [2, 1.4, sideSecond],
    [3, 0, sideSecond],
    [3, 0.8, home],
  ];
  const at = (pick: (pose: Pose) => number) =>
    track([
      [0, 0, pick(home)],
      ...poses.map(([b, o, pose]): [number, number, number] => [b, o, pick(pose)]),
    ]);
  const pose: Pose = {
    cx: at((p) => p.cx),
    bottom: at((p) => p.bottom),
    scale: at((p) => p.scale),
  };

  const cards = easeOut(progress(0, 0, 0.01));
  const ring = track([
    [0, 0.3, 0],
    [0, 0.6, 1],
    [1, 0, 1],
    [1, 0.3, 0],
  ]);
  const markThree = track([
    [1, 0, 0],
    [1, 0.3, 1],
    [2, 0, 1],
    [2, 0.3, 0],
  ]);
  const markSeven = track([
    [2, 0, 0],
    [2, 0.3, 1],
    [3, 0, 1],
    [3, 0.3, 0],
  ]);
  const fadeThree = track([
    [1, 0, 0],
    [1, 0.3, 0],
    [2, 0, 0],
    [2, 0.3, 1],
    [3, 0, 1],
    [3, 0.5, 0],
  ]);
  const fadeSeven = track([
    [1, 0, 0],
    [1, 0.3, 1],
    [2, 0, 1],
    [2, 0.3, 0],
  ]);
  const printFirst = interpolate(seconds, [time(1, 1.0), time(1, 1.2)], [0, 1], clamp);
  const printSecond = interpolate(seconds, [time(2, 0.9), time(2, 1.1)], [0, 1], clamp);
  const frames = easeOut(progress(3, 0.9, 0.4));

  const width = 190 * pose.scale;
  const height = 280 * pose.scale;

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <DayCard
        rect={{ x: 60, y: 250, width: 400, height: 150 }}
        day={3}
        show={cards}
        mark={markThree}
        fade={fadeThree}
      />
      <DayCard
        rect={{ x: 60, y: 440, width: 400, height: 150 }}
        day={7}
        show={cards}
        mark={markSeven}
        fade={fadeSeven}
      />
      <Sticker rect={{ x: 640, y: 660, width: 260, height: 96 }} text="stamp" show={1} />
      <ReceiptPaper show={1} />
      <Slot rect={firstSlot} text="貸出3日" printed={printFirst} frame={frames} />
      <Slot rect={secondSlot} text="貸出7日" printed={printSecond} frame={frames} />
      <div
        style={{
          ...position({
            x: pose.cx - width / 2 - 20,
            y: pose.bottom - height - 20,
            width: width + 40,
            height: height + 40,
          }),
          boxSizing: "border-box",
          border: `4px solid ${pink}`,
          borderRadius: 20,
          opacity: ring,
        }}
      />
      <Img
        src={dateStamp}
        alt=""
        style={position({
          x: pose.cx - width / 2,
          y: pose.bottom - height,
          width,
          height,
        })}
      />
    </div>
  );
}
