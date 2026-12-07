// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて受付の天板 y 640 より上)
// 0 「町の図書室に、番号の付いた本の一覧があります。」青い本が 3 冊並び、下に「1 番」「2 番」「3 番」の札が出る。見出し「本の一覧」。
// 1 「3 冊のページ数は、320 と 250 と 180 です。」本の上に「320 ページ」「250 ページ」「180 ページ」の札が出る。
// 2 「2 番の本だけ、ページ数を 400 に直した新しい一覧を作りたいと思います。」
//   右に新しい一覧が出る。2 番の本の札だけ「400 ページ」になり、ピンクの枠で囲まれる。見出し「新しい一覧」。
// 3 「番号を持つ本に限り、直す分は一部の項目だけにするには、どう書けばよいでしょうか。」中央にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本 [150,320,110,220]・[400,320,110,220]・[650,320,110,220]、番号の札 [110,570,190,56]・[360,570,190,56]・[610,570,190,56]、見出し [325,130,260,56]。
// 1: ページ数の札 [110,230,190,56]・[360,230,190,56]・[610,230,190,56]。
// 2: 新しい本 [1050,320,110,220]・[1300,320,110,220]・[1550,320,110,220]、札 [1010,230,190,56]・[1260,230,190,56]・[1510,230,190,56]、
//    番号の札 [1010,570,190,56]・[1260,570,190,56]・[1510,570,190,56]、見出し [1175,130,320,56]、ピンクの枠は 2 番目の札 [1250,220,210,76]。
// 3: 「?」 [880,330,160,160]。

import type { ReactNode } from "react";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, pink, Stage, useMotionTime } from "./replace-parts";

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

const oldPages = ["320", "250", "180"];
const newPages = ["320", "400", "180"];

export default function ReplaceIntro({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [2.4, 3.2, 5.2, 4.8]);
  const books = progress(0, 0.2, 0.8);
  const pages = progress(1, 0.2, 0.8);
  const next = progress(2, 0.3, 1.0);
  const frame = progress(2, 1.4, 2.0);
  const question = progress(3, 0, 0.4);
  const bookXs = [150, 400, 650];
  const nextXs = [1050, 1300, 1550];
  return (
    <Stage>
      <Pill x={325} y={130} width={260} label="本の一覧" opacity={books} />
      {bookXs.map((x, i) => (
        <g key={x}>
          <Pill x={x - 40} y={230} width={190} label={`${oldPages[i]} ページ`} opacity={pages} />
          <Book x={x} y={320} opacity={books} />
          <Pill x={x - 40} y={570} width={190} label={`${i + 1} 番`} opacity={books} />
        </g>
      ))}
      <Pill x={1175} y={130} width={320} label="新しい一覧" opacity={next} />
      {nextXs.map((x, i) => (
        <g key={x}>
          <Pill
            x={x - 40}
            y={230}
            width={190}
            label={`${newPages[i]} ページ`}
            opacity={next}
            frame={i === 1 ? frame : 0}
          />
          <Book x={x} y={320} opacity={next} />
          <Pill x={x - 40} y={570} width={190} label={`${i + 1} 番`} opacity={next} />
        </g>
      ))}
      <g opacity={question}>
        <rect x={880} y={330} width={160} height={160} rx={40} fill="#fff" opacity={0.92} />
        <text
          x={960}
          y={414}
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
