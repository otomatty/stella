// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「予約窓口では、予約が入るたびに控えを渡します。」天板に番号の無い控えが 1 枚立つ。紫の付箋 desk が天板の左に貼られる。
// 1 「控えには、R-01、R-02 と、続きの番号を振りたいと思います。」1 枚目に R-01 が入り、右に 2 枚目の R-02 が薄く出る。
// 2 「番号を続けるには、どうすればよいでしょうか。」2 枚目の右にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 控え 1 [760,455,150,190]、付箋 desk [420,560,200,68]。
// 1: 0 に R-01 の文字 [762,463,146,180]、2 枚目 [960,455,150,190] (不透明度 0.4、R-02 の文字つき)。
// 2: 1 に「?」 [1700,300,200,220] (本棚より右、背景なし)。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import ticketImage from "../assets/art/number-ticket.png";
import {
  centeredText,
  easeOut,
  Note,
  pink,
  position,
  useMotionTime,
  violet,
  ink,
} from "./notice-parts";

const ticketSize = { width: 150, height: 190 };
const deskTop = 645;

function Ticket({
  x,
  text,
  opacity,
  reveal,
}: {
  x: number;
  text: string;
  opacity: number;
  reveal: number;
}) {
  const shown = easeOut(reveal);
  return (
    <div
      style={{
        ...position(x, deskTop - ticketSize.height, ticketSize.width, ticketSize.height),
        opacity: opacity * Math.min(1, reveal * 3),
        transform: `scale(${0.94 + 0.06 * shown})`,
      }}
    >
      <Img src={ticketImage} alt="" style={position(0, 0, ticketSize.width, ticketSize.height)} />
      <div
        style={{
          ...position(2, 8, 146, 180),
          ...centeredText,
          color: ink,
          fontSize: 40,
          fontWeight: 700,
        }}
      >
        {text}
      </div>
    </div>
  );
}

export default function NoticeWishStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.2, 1.4, 0.6]);
  const first = progress(0, 0, 0.4);
  const note = progress(0, 0.5, 0.9);
  const code = progress(1, 0, 0.4);
  const second = progress(1, 0.5, 0.9);
  const question = easeOut(progress(2, 0, 0.4));

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position(0, 0, 1920, 960)} />
      <Ticket x={760} text={code > 0.5 ? "R-01" : ""} opacity={1} reveal={first} />
      <Ticket x={960} text="R-02" opacity={0.4} reveal={second} />
      <Note name="desk" x={420} y={560} reveal={note} color={violet} />
      <div
        style={{
          ...position(1700, 300, 200, 220),
          ...centeredText,
          color: pink,
          fontFamily: "Noto Sans JP",
          fontSize: 180,
          fontWeight: 700,
          opacity: question,
          transform: `scale(${0.94 + 0.06 * question})`,
        }}
      >
        ?
      </div>
    </div>
  );
}
