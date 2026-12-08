// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「最初に載せる貸出日は 3 日です。」左に日付の札「3 日」が出る。
// 1 「次に載せる貸出日は 7 日です。」その下に日付の札「7 日」が出る。
// 2 「印字を作る処理は stamp 一つです。」中央に日付印の画像が出て、その下に紫の付箋 stamp が付く。
// 3 「二つの日付の印字を、一つの控えに並べたいと思います。」右に「控え」の紙が出る。
//   紙の中に、ピンクの破線の枠が 2 つ、薄い字で「貸出3日」「貸出7日」。
// 4 「stamp を使って、どう書けばよいでしょうか。」道具の札と控えの間にピンクの「?」を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札「3 日」 [60,250,400,150]。
// 1: 0 に札「7 日」 [60,440,400,150]。
// 2: 1 に日付印 [646,256,247,364]、付箋 stamp [640,660,260,96]。
// 3: 2 に控えの紙 [1300,200,560,430]、破線の枠 [1340,320,480,110]・[1340,460,480,110]。
// 4: 3 に「?」 [1020,330,240,260]。

import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import dateStamp from "../assets/art/date-stamp.png";
import desk from "../assets/art/reception-desk.png";
import {
  DayCard,
  type Rect,
  ReceiptPaper,
  Sticker,
  center,
  clamp,
  easeOut,
  ink,
  japanese,
  pink,
  position,
} from "./slip-story-parts";

function WishRow({ rect, text, show }: { rect: Rect; text: string; show: number }) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        boxSizing: "border-box",
        border: `4px dashed ${pink}`,
        borderRadius: 14,
        color: ink,
        fontFamily: japanese,
        fontSize: 56,
        opacity: show,
        // 文字は薄く、枠はそのまま見せる。
        background: "transparent",
      }}
    >
      <span style={{ opacity: 0.35 }}>{text}</span>
    </div>
  );
}

export default function SlipWishStory({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 短い音声でも動きが終わるように、文内の時刻をまとめて縮める。
  const time = beatClock(beats, [0.6, 0.6, 1.2, 1.5, 0.8]);
  const progress = (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);

  const three = easeOut(progress(0, 0, 0.4));
  const seven = easeOut(progress(1, 0, 0.4));
  const tool = easeOut(progress(2, 0, 0.4));
  const sticker = easeOut(progress(2, 0.4, 0.4));
  const receipt = easeOut(progress(3, 0, 0.4));
  const wish = easeOut(progress(3, 0.5, 0.4));
  const question = easeOut(progress(4, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      <DayCard rect={{ x: 60, y: 250, width: 400, height: 150 }} day={3} show={three} />
      <DayCard rect={{ x: 60, y: 440, width: 400, height: 150 }} day={7} show={seven} />
      <Img
        src={dateStamp}
        alt=""
        style={{ ...position({ x: 646, y: 256, width: 247, height: 364 }), opacity: tool }}
      />
      <Sticker rect={{ x: 640, y: 660, width: 260, height: 96 }} text="stamp" show={sticker} />
      <ReceiptPaper show={receipt} />
      <WishRow rect={{ x: 1340, y: 320, width: 480, height: 110 }} text="貸出3日" show={wish} />
      <WishRow rect={{ x: 1340, y: 460, width: 480, height: 110 }} text="貸出7日" show={wish} />
      <div
        style={{
          ...position({ x: 1020, y: 330, width: 240, height: 260 }),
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
