// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物は机の天板 y 645 より上)
// 0 「受付の机に、本の情報カードがあります。」左に白いカードが出る。題名「月の庭」、ページ数「240」の青い札が付く。
// 1 「ページ数だけを入れ替えた新しいカードを、作りたいと思います。」右に新しいカードが出る。矢印が伸び、
//   ページ数の札だけが「400」で、元のカードのページ数の札は薄くなる。
// 2 「ただし、ページ数の欄に、文字を書いてしまう間違いは、起こらないようにします。」右から青い札「多い」が来て、
//   新しいカードのページ数の欄の手前で止まり、ピンクの ✕ が付く。
// 3 「項目に合った型の値だけを受け取るには、どう書けばよいでしょうか。」上の中央にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 左のカード [220,200,460,340]、題名の札 [400,310,250,70]、ページ数の札 [400,430,250,70]。
// 1: 右のカード [1000,200,460,340]、矢印 [700,360,280,40]、ページ数の札 [1180,430,250,70]。
// 2: 「多い」 [1490,430,170,70]、✕ [1565,372,40,40]。
// 3: 「?」 [880,40,160,160]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  blue,
  Cross,
  easeOut,
  lerp,
  pink,
  Stage,
  useMotionTime,
  ValueChip,
} from "./value-parts";

function Card({
  x,
  y,
  opacity,
  pages,
  pagesOpacity = 1,
}: {
  x: number;
  y: number;
  opacity: number;
  pages: string;
  pagesOpacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={460}
        height={340}
        rx={26}
        fill="#fff"
        stroke={blue}
        strokeWidth={6}
      />
      <text
        x={x + 230}
        y={y + 52}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={34}
        fontWeight={700}
      >
        本の情報カード
      </text>
      <text x={x + 36} y={y + 145} dominantBaseline="central" fontSize={32} fontWeight={700}>
        題名
      </text>
      <ValueChip x={x + 180} y={y + 110} width={250} label="月の庭" family="Noto Sans JP" />
      <text x={x + 36} y={y + 265} dominantBaseline="central" fontSize={32} fontWeight={700}>
        ページ数
      </text>
      <ValueChip x={x + 180} y={y + 230} width={250} label={pages} opacity={pagesOpacity} />
    </g>
  );
}

export default function CardIntroStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [2.0, 3.0, 3.4, 3.4]);
  const first = progress(0, 0.2, 0.8);
  const second = progress(1, 0.2, 0.8);
  const arrow = progress(1, 0.5, 1.0);
  const stray = progress(2, 0.2, 1.4);
  const cross = progress(2, 1.4, 1.9);
  const question = progress(3, 0, 0.4);
  const strayX = lerp(1760, 1490, easeOut(stray));
  return (
    <Stage>
      <Card x={220} y={200} opacity={first} pages="240" pagesOpacity={1 - 0.7 * second} />
      <Arrow x1={700} x2={980} y={370} opacity={arrow} />
      <Card x={1000} y={200} opacity={second} pages="400" />
      <ValueChip
        x={strayX}
        y={430}
        width={170}
        label="多い"
        family="Noto Sans JP"
        opacity={stray * (1 - 0.0)}
      />
      <Cross x={1585} y={392} opacity={cross} />
      <g opacity={question}>
        <rect x={880} y={40} width={160} height={160} rx={40} fill="#fff" opacity={0.92} />
        <text
          x={960}
          y={124}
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
