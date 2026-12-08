// 文と動きの対応 (背景は白。物はすべて y 800 より上。下 120px は字幕の領域)
// 0 「町の図書室の棚に、本が三冊あります。」棚の板が出て、本が 1 冊ずつ並ぶ。
// 1 「星の庭と月の船は、同じ著者の本です。」本の下に著者の札が出る。森田の 2 枚をピンクの枠が囲んで結ぶ。
// 2 「著者ごとに、最初の一冊だけを一覧に残したいと思います。」
//   右へ矢印が伸び、ピンクの破線の枠に、薄い星の庭と海の地図が出る。月の船は薄くなる。
// 3 「すでに見たものを覚えながら、重複を除くには、どう書けばよいでしょうか。」枠の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 棚の板 [80,545,740,16]、本 [100,260,200,270] [340,260,200,270] [580,260,200,270]。
// 1: 0 に著者の札 [100,590,200,60] [340,590,200,60] [580,590,200,60]、枠 [92,582,216,76] [332,582,216,76]。
// 2: 1 に矢印 [850,395,300,24]、枠 [1190,200,520,540]、薄い本 [1220,260,200,270] [1480,260,200,270]、
//    薄い札 [1220,590,200,60] [1480,590,200,60]。月の船は不透明度 0.35。
// 3: 2 に「?」 [880,100,160,160]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  appear,
  authors,
  Diagram,
  easeOut,
  KeyChip,
  midGrey,
  PinkFrame,
  pink,
  titles,
  useBeatProgress,
} from "./seen-parts";

const bookX = [100, 340, 580] as const;
const bookY = 260;

function Book({ x, y, title, opacity }: { x: number; y: number; title: string; opacity: number }) {
  return (
    <g opacity={opacity} transform={appear(x + 100, y + 135, opacity)}>
      <rect x={x} y={y} width={200} height={270} rx={16} fill="#2563EB" />
      <rect x={x} y={y} width={22} height={270} rx={11} fill="#1B4FC4" />
      <text
        x={x + 111}
        y={y + 135}
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={700}
        fontSize={title.length > 3 ? 36 : 46}
        fill="#fff"
      >
        {title}
      </text>
    </g>
  );
}

export default function ShelfIntro({ beats }: MotionProps) {
  const progress = useBeatProgress(beats, [2.4, 2.4, 3.0, 1.4]);
  const shelf = easeOut(progress(0, 0, 0.4));
  const books = [0, 1, 2].map((index) => easeOut(progress(0, 0.3 + index * 0.4, 0.4)));
  const tags = [0, 1, 2].map((index) => easeOut(progress(1, index * 0.25, 0.35)));
  const link = easeOut(progress(1, 0.9, 0.4));
  const arrow = easeOut(progress(2, 0, 0.5));
  const result = easeOut(progress(2, 0.5, 0.5));
  const dimmed = easeOut(progress(2, 0.5, 0.5));
  const question = easeOut(progress(3, 0, 0.4));

  return (
    <Diagram>
      <rect x={80} y={545} width={740} height={16} rx={8} fill={midGrey} opacity={shelf} />
      {titles.map((title, index) => (
        <Book
          key={title}
          x={bookX[index] ?? 0}
          y={bookY}
          title={title}
          opacity={index === 1 ? books[index] * (1 - 0.65 * dimmed) : (books[index] ?? 0)}
        />
      ))}
      {authors.map((author, index) => (
        <KeyChip
          key={titles[index]}
          x={bookX[index] ?? 0}
          y={590}
          width={200}
          label={author}
          opacity={(tags[index] ?? 0) * (index === 1 ? 1 - 0.65 * dimmed : 1)}
        />
      ))}
      <PinkFrame x={100} y={590} width={200} height={60} opacity={link} radius={20} />
      <PinkFrame x={340} y={590} width={200} height={60} opacity={link} radius={20} />
      <path d="M300 620 H340" stroke={pink} strokeWidth={5} opacity={link} />
      <g
        opacity={arrow}
        stroke="#0E0E10"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d={`M850 407 H${850 + 300 * arrow}`} />
        <path
          d={`M${850 + 300 * arrow - 22} 389 L${850 + 300 * arrow} 407 L${850 + 300 * arrow - 22} 425`}
        />
      </g>
      <rect
        x={1190}
        y={200}
        width={520}
        height={540}
        rx={26}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        strokeDasharray="14 10"
        opacity={result}
      />
      <Book x={1220} y={bookY} title="星の庭" opacity={0.55 * result} />
      <Book x={1480} y={bookY} title="海の地図" opacity={0.55 * result} />
      <KeyChip x={1220} y={590} width={200} label="森田" opacity={0.55 * result} />
      <KeyChip x={1480} y={590} width={200} label="岡本" opacity={0.55 * result} />
      <g opacity={question} transform={appear(960, 180, question)}>
        <rect
          x={880}
          y={100}
          width={160}
          height={160}
          rx={40}
          fill="#fff"
          stroke={pink}
          strokeWidth={5}
        />
        <text
          x={960}
          y={185}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={130}
          fontWeight={700}
          fill={pink}
        >
          ?
        </text>
      </g>
    </Diagram>
  );
}
