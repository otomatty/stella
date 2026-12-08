// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。物はすべて受付の天板 y 640 より上)
// 0 「町の図書室に、本の一覧があります。」青い本が 2 冊並び、下に「320 ページ」「250 ページ」の札が出る。見出し「本の一覧」。
// 1 「会員の一覧も、あります。」右に青い会員証が 2 枚並び、下に「3 年」「5 年」の札が出る。見出し「会員の一覧」。
// 2 「本の一覧からはページ数の合計を、会員の一覧からは年数の合計を、同じ関数で出したいと思います。」
//   4 枚の札がピンクの枠で囲まれ、上に「合計 570」「合計 8」が出る。
// 3 「要素から数を取り出す処理を、呼ぶ側に任せるには、どう書けばよいでしょうか。」中央にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 本 [230,320,110,220]・[480,320,110,220]、札 [190,570,190,56]・[440,570,190,56]、見出し [280,250,260,56]。
// 1: 会員証 [1100,390,230,150]・[1390,390,230,150]、札 [1120,570,190,56]・[1410,570,190,56]、見出し [1170,250,320,56]。
// 2: 枠 [180,560,220,76]・[430,560,220,76]・[1110,560,220,76]・[1400,560,220,76]、合計 [300,130,220,76]・[1200,130,220,76]。
// 3: 「?」 [880,300,160,160]。

import type { ReactNode } from "react";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, pink, Stage, useMotionTime } from "./callback-parts";

function Book({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={110} height={220} rx={12} fill={blue} />
      <rect x={x} y={y} width={22} height={220} rx={10} fill="#1B4FC4" />
      <rect x={x + 44} y={y + 40} width={46} height={10} rx={5} fill="#fff" opacity={0.8} />
    </g>
  );
}

function MemberCard({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={230} height={150} rx={18} fill={blue} />
      <circle cx={x + 60} cy={y + 62} r={26} fill="#fff" opacity={0.9} />
      <rect x={x + 30} y={y + 98} width={60} height={26} rx={13} fill="#fff" opacity={0.9} />
      <rect x={x + 112} y={y + 44} width={86} height={12} rx={6} fill="#fff" opacity={0.8} />
      <rect x={x + 112} y={y + 76} width={60} height={12} rx={6} fill="#fff" opacity={0.8} />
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
  const { progress } = useMotionTime(beats, [2.0, 1.6, 4.6, 4.0]);
  const books = progress(0, 0.2, 0.8);
  const members = progress(1, 0.1, 0.7);
  const frames = progress(2, 0.5, 1.1);
  const totals = progress(2, 1.4, 2.0);
  const question = progress(3, 0, 0.4);
  return (
    <Stage>
      <Pill x={280} y={250} width={260} label="本の一覧" opacity={books} />
      <Book x={230} y={320} opacity={books} />
      <Book x={480} y={320} opacity={books} />
      <Pill x={190} y={570} width={190} label="320 ページ" opacity={books} frame={frames} />
      <Pill x={440} y={570} width={190} label="250 ページ" opacity={books} frame={frames} />
      <Pill x={1170} y={250} width={320} label="会員の一覧" opacity={members} />
      <MemberCard x={1100} y={390} opacity={members} />
      <MemberCard x={1390} y={390} opacity={members} />
      <Pill x={1120} y={570} width={190} label="3 年" opacity={members} frame={frames} />
      <Pill x={1410} y={570} width={190} label="5 年" opacity={members} frame={frames} />
      <Pill x={300} y={130} width={220} label="合計 570" opacity={totals} frame={totals} />
      <Pill x={1200} y={130} width={220} label="合計 8" opacity={totals} frame={totals} />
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
