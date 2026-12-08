// 文と動きの対応 (左にコード、右に値の札)。動画の文は 5 つ。
// 0 「コードでは、貸出カードは LoanCard 型の loan です。」1〜2 行目を明るくし、loan に青の下線。
//   青の札 (title・days の二つの枠。「森の本」・14) と、青の名前札 loan が出る。
// 1 「引数の型を LoanCard のままにして、renew に渡します。」3 行目と 7 行目を明るくし、card: LoanCard に紫の下線。
//   同じ札に、紫の名前札 card が付く。
// 2 「card の days に 21 を代入します。」4 行目を明るくし、card.days に紫の下線。days の枠が青の 14 からピンクの 21 に変わる。
// 3 「表示すると、元の loan の days も 21 です。」8 行目を明るくし、loan.days に青の下線。loan の名前札がピンクの輪で囲まれ、
//   帯「元のカードも 21 日」が出る。
// 4 「LoanCard には、書き換えを止める印がありません。」1 行目を明るくし、days: number にピンクの下線。帯が「書き換えを止める印がない」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,200,976,368])
// 0: 札 [1044,330,832,190]、枠 [1068,390,380,110]・[1468,390,380,110]、名前札 loan [1068,264,128,52]。
// 1: 0 に名前札 card [1228,264,128,52]。
// 2: days の枠 [1468,390,380,110] が 21。
// 3: 名前札 loan [1062,258,140,64] の輪、帯 [1044,560,832,64]。
// 4: 3 の帯の文字が替わる。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  baseLines,
  blue,
  Canvas,
  CardFrame,
  Chip,
  LoanCode,
  Mono,
  Pill,
  pink,
  Slot,
  slotX,
  useMotionTime,
  violet,
} from "./readonly-parts";

export default function RenewWrong({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.0, 0.8, 1.0, 1.0]);
  const card = progress(0, 0.1, 0.5);
  const cardChip = progress(1, 0.2, 0.6);
  const change = progress(2, 0.2, 0.7);
  const ring = progress(3, 0.1, 0.5) * (1 - progress(4, 0, 0.4));
  const pillA = progress(3, 0.2, 0.6) * (1 - progress(4, 0, 0.4));
  const pillB = progress(4, 0.1, 0.5);
  const y = 330;
  return (
    <Canvas>
      <LoanCode
        lines={baseLines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2, 6] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [7] },
          { at: beats[4].start, lines: [0] },
        ]}
        underlines={[
          { line: 1, text: "loan", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 2,
            text: "card: LoanCard",
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 3, text: "card.days", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 7, text: "loan.days", color: blue, from: beats[3].start, to: beats[4].start },
          { line: 0, text: "days: number", color: pink, from: beats[4].start },
        ]}
      />
      <CardFrame y={y} color={blue} name="貸出カード" opacity={card} />
      <Slot index={0} y={y} name="title" value='"森の本"' valueColor={blue} opacity={card} />
      <Slot
        index={1}
        y={y}
        name="days"
        value="14"
        valueColor={blue}
        opacity={card * (1 - change)}
      />
      <g opacity={card * change}>
        <Slot index={1} y={y} name="days" />
        <Mono x={slotX(1) + 20} y={y + 140} size={36} fill={pink}>
          21
        </Mono>
      </g>
      <Chip x={1068} y={y - 66} color={blue} text="loan" opacity={card} ring={ring} />
      <Chip x={1228} y={y - 66} color={violet} text="card" opacity={cardChip} />
      <Pill y={560} text="元のカードも 21 日" color={pink} opacity={pillA} />
      <Pill y={560} text="書き換えを止める印がない" color={pink} opacity={pillB} />
    </Canvas>
  );
}
