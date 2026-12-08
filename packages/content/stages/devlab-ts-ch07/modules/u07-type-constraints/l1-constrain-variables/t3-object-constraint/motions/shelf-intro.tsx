// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて机の天板 y 640 より上)
// 0 「町の図書室に、本の情報の札があります。」青い札 (書名「月の本」) が左に出る。上に「いまの札」の札。
// 1 「札には、書名だけが書いてあります。」書名の行にピンクの枠が付く。
// 2 「この札に、棚の項目を足した新しい札を作りたいと思います。」右に矢印が伸び、新しい札 (書名の行と、ピンクの「棚 B2」の行) が出る。上に「新しい札」の札。
// 3 「オブジェクトに限った型引数で、足した型も書くには、どう書けばよいでしょうか。」中央の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [200,300,420,240]、「いまの札」 [270,200,280,56]。
// 1: 枠 [210,310,400,110]。
// 2: 矢印 [690,400,190,10]、新しい札 [960,300,420,240]、「棚 B2」 [960,548,420,76]、「新しい札」 [1030,200,280,56]。
// 3: 「?」 [740,100,160,160]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, ink, Stage, pink, useMotionTime } from "./shelf-parts";

function BookCard({
  x,
  y,
  opacity,
  frame = 0,
}: {
  x: number;
  y: number;
  opacity: number;
  frame?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={420} height={240} rx={26} fill={blue} />
      <rect x={x} y={y} width={36} height={240} rx={18} fill="#1B4FC4" />
      <text
        x={x + 90}
        y={y + 60}
        dominantBaseline="central"
        fontSize={30}
        fontWeight={700}
        fill="#fff"
        opacity={0.85}
      >
        書名
      </text>
      <text
        x={x + 90}
        y={y + 150}
        dominantBaseline="central"
        fontSize={64}
        fontWeight={700}
        fill="#fff"
      >
        月の本
      </text>
      <rect
        x={x + 10}
        y={y + 10}
        width={400}
        height={110}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={frame}
      />
    </g>
  );
}

function Caption({
  x,
  width,
  label,
  opacity,
  tone = ink,
}: {
  x: number;
  width: number;
  label: string;
  opacity: number;
  tone?: string;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={200} width={width} height={56} rx={28} fill="#fff" opacity={0.92} />
      <text
        x={x + width / 2}
        y={228}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={30}
        fontWeight={700}
        fill={tone}
      >
        {label}
      </text>
    </g>
  );
}

export default function ShelfIntro({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [2.4, 2.4, 3.4, 4.0]);
  const oldCard = progress(0, 0.2, 0.8);
  const frame = progress(1, 0.3, 0.8);
  const arrow = progress(2, 0.4, 1.2);
  const newCard = progress(2, 1.0, 1.8);
  const question = progress(3, 0, 0.4);
  const arrowEnd = 690 + 190 * arrow;
  return (
    <Stage>
      <BookCard x={200} y={300} opacity={oldCard} frame={frame} />
      <Caption x={270} width={280} label="いまの札" opacity={oldCard} />
      <g
        opacity={Math.min(1, arrow * 3)}
        stroke={ink}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d={`M690 420 H${arrowEnd}`} />
        <path d={`M${arrowEnd - 22} 402 L${arrowEnd} 420 L${arrowEnd - 22} 438`} />
      </g>
      <BookCard x={960} y={300} opacity={newCard} />
      <g opacity={newCard}>
        <rect x={960} y={548} width={420} height={76} rx={20} fill={pink} />
        <text
          x={1170}
          y={586}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={42}
          fontWeight={700}
          fill="#fff"
        >
          棚 B2
        </text>
      </g>
      <Caption x={1030} width={280} label="新しい札" opacity={newCard} />
      <g opacity={question}>
        <rect x={740} y={100} width={160} height={160} rx={40} fill="#fff" opacity={0.92} />
        <text
          x={820}
          y={184}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={140}
          fontWeight={700}
          fill={pink}
        >
          ?
        </text>
      </g>
    </Stage>
  );
}
