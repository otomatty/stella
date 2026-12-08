// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「返却が 3 日遅れた人への案内を作ります。」天板の上に青の枠のカード「延滞 3 日」(机の内側の記録)。
// 1 「延滞の日数は、案内の中だけで使います。」カードの周りに青の破線の囲み。
// 2 「受付には、連絡が必要かどうかだけを渡したいと思います。」右に紫の枠の札「連絡: ?」 (受付で見る札)。札の右に白で塗ったピンクの破線の枠。
// 3 「日数を外から読めないようにするには、どう書けばよいでしょうか。」右端にピンクの「?」 (白い地なし)。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 青のカード [330,495,360,150] (下端は天板の上端 645)、文字「延滞 3 日」。
// 1: 青の破線の囲み [304,470,412,190]。
// 2: 紫の札 [800,495,360,150]、文字「連絡: ?」、破線の枠 [1250,495,360,150] (白で塗る、ピンクの破線、薄い灰 #A0A0A8 の文字「連絡: 要」)、ピンクの矢印 (1176,570) → (1238,570)。
// 3: 「?」 [1720,330,200,260] (白い地なし)。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import {
  Arrow,
  blue,
  center,
  ink,
  japanese,
  pink,
  pop,
  position,
  useBeatProgress,
  violet,
} from "./notice-parts";

function Card({ x, color, text, p }: { x: number; color: string; text: string; p: number }) {
  return (
    <div
      style={{
        ...position({ x, y: 495, width: 360, height: 150 }),
        ...pop(p),
        ...center,
        boxSizing: "border-box",
        borderRadius: 16,
        background: "#fff",
        border: `5px solid ${color}`,
        color: ink,
        fontFamily: japanese,
        fontSize: 56,
        fontWeight: 700,
      }}
    >
      {text}
    </div>
  );
}

export default function NoticeWishStory({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const card = progress(0, 0.5, 0.1);
  const around = progress(1, 0.5, 0.1);
  const sign = progress(2, 0.5, 0.1);
  const slot = progress(2, 0.5, 0.3);
  const question = progress(3, 0.4, 0);
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <Card x={330} color={blue} text="延滞 3 日" p={card} />
      <div
        style={{
          ...position({ x: 304, y: 470, width: 412, height: 190 }),
          ...pop(around),
          boxSizing: "border-box",
          borderRadius: 24,
          border: `5px dashed ${blue}`,
        }}
      />
      <Card x={800} color={violet} text="連絡: ?" p={sign} />
      <div
        style={{
          ...position({ x: 1250, y: 495, width: 360, height: 150 }),
          ...pop(slot),
          boxSizing: "border-box",
          borderRadius: 16,
          background: "#fff",
          border: `5px dashed ${pink}`,
          ...center,
          color: "#A0A0A8",
          fontFamily: japanese,
          fontSize: 56,
          fontWeight: 700,
        }}
      >
        連絡: 要
      </div>
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        <title>札から枠への矢印</title>
        <Arrow
          points={[
            [1176, 570],
            [1238, 570],
          ]}
          color={pink}
          show={slot}
        />
      </svg>
      <div
        style={{
          ...position({ x: 1720, y: 330, width: 200, height: 260 }),
          ...pop(question),
          ...center,
          color: pink,
          fontFamily: japanese,
          fontSize: 220,
          fontWeight: 700,
        }}
      >
        ?
      </div>
    </div>
  );
}
