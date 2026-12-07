// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて受付の天板 y 640 より上)
// 0 「町の図書室の本に、著者とページ数の欄があります。」左に本と見出し「著者の欄」、右に本と見出し「ページ数の欄」が出る。
// 1 「どちらも、空のことがあります。」2 冊の下に、破線の札「空」が出る。
// 2 「著者が空なら不明、ページ数が空なら 0 を代わりに使いたいと思います。」「空」が消え、青い札「不明」「0」がピンクの枠で出る。
// 3 「文字列か数値のどちらかに限った型引数は、どう書けばよいでしょうか。」中央にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本 [425,320,110,220]・[1345,320,110,220]、見出し [350,250,260,56]・[1230,250,340,56]。
// 1: 破線の札 [380,570,200,64]・[1300,570,200,64]。
// 2: 青い札 [380,570,200,64]・[1300,570,200,64]。
// 3: 「?」 [880,300,160,160]。

import type { ReactNode } from "react";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, pink, Stage, Tile, useMotionTime } from "./union-parts";

function Book({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={110} height={220} rx={12} fill={blue} />
      <rect x={x} y={y} width={22} height={220} rx={10} fill="#1B4FC4" />
      <rect x={x + 44} y={y + 40} width={46} height={10} rx={5} fill="#fff" opacity={0.8} />
    </g>
  );
}

function Pill({
  x,
  y,
  width,
  label,
  opacity,
  frame = 0,
}: {
  x: number;
  y: number;
  width: number;
  label: ReactNode;
  opacity: number;
  frame?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={56} rx={28} fill="#fff" opacity={0.94} />
      <text
        x={x + width / 2}
        y={y + 30}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={30}
        fontWeight={700}
      >
        {label}
      </text>
      <rect
        x={x - 10}
        y={y - 10}
        width={width + 20}
        height={76}
        rx={38}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

export default function LibraryIntro({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [2.8, 2.0, 5.0, 4.4]);
  const books = progress(0, 0.2, 0.8);
  const slots = progress(1, 0.2, 0.8);
  const filled = progress(2, 0.4, 1.0);
  const frames = progress(2, 1.2, 1.8);
  const question = progress(3, 0, 0.4);
  return (
    <Stage>
      <Pill x={350} y={250} width={260} label="著者の欄" opacity={books} />
      <Book x={425} y={320} opacity={books} />
      <Pill x={1230} y={250} width={340} label="ページ数の欄" opacity={books} />
      <Book x={1345} y={320} opacity={books} />
      <Tile
        x={380}
        y={570}
        width={200}
        height={64}
        fontSize={34}
        label="空"
        tone="grey"
        dashed
        jp
        opacity={slots * (1 - filled)}
      />
      <Tile
        x={1300}
        y={570}
        width={200}
        height={64}
        fontSize={34}
        label="空"
        tone="grey"
        dashed
        jp
        opacity={slots * (1 - filled)}
      />
      <Tile
        x={380}
        y={570}
        width={200}
        height={64}
        fontSize={34}
        label="不明"
        tone="blue"
        jp
        opacity={filled}
        frame={frames}
      />
      <Tile
        x={1300}
        y={570}
        width={200}
        height={64}
        fontSize={34}
        label="0"
        tone="blue"
        opacity={filled}
        frame={frames}
      />
      <g opacity={question}>
        <rect x={880} y={300} width={160} height={160} rx={40} fill="#fff" opacity={0.92} />
        <text
          x={960}
          y={384}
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
