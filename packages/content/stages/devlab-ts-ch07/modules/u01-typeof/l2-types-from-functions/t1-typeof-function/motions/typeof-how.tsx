// 文と動きの対応 (左にコード、右に図)。動画の文は 6 つ。
// 0 「コードでは、貸出の関数は lendBook です。」1〜3 行目を明るくし、lendBook に青の下線。青の札 lendBook (bookId・days・戻り値の型) が出る。
// 1 「引数の型は二つで、戻り値の型は string です。」1 行目の型の部分にピンクの下線。lendBook の札をピンクの枠で囲む。
// 2 「型の位置で、typeof のあとに lendBook を書きます。」4 行目を明るくし、lendBook に青の下線。青の矢印が下へ伸び、紫の空の札 Lender が出る。
// 3 「取り出した関数の型に、Lender と名前を付けます。」Lender に紫の下線。lendBook の札から 3 つの枠が降りて、Lender の札に並ぶ。
// 4 「stub の型に、Lender を書きます。」5 行目を明るくし、Lender に紫の下線。札 stub (題の続きに紫の「: Lender」) と 3 つの枠が出る。
// 5 「Lender と同じ形の関数を、stub に入れられます。」5 行目の関数にピンクの下線。stub の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,約 300])
// 0: lendBook の札 [1044,170,832,190]。
// 1: 0 に囲み [1036,162,848,206]。
// 2: 矢印 [1448,364,24,36]、空の札 Lender [1044,400,832,190]。
// 3: Lender の 3 つの枠 [1068,460,248,110]・[1336,460,248,110]・[1604,460,248,110]。
// 4: stub の札 [1044,630,832,190] と 3 つの枠 [1068,690,248,110]・[1336,690,248,110]・[1604,690,248,110]。
// 5: 囲み [1036,622,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  LendCanvas,
  LendCode,
  Slot,
  blue,
  ink,
  pink,
  slotTypes,
  useMotionTime,
  violet,
} from "./lend-parts";

export default function TypeofHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.6, 0.7, 0.8, 0.6, 0.6]);
  const lend = progress(0);
  const ring1 = progress(1) * (1 - progress(2, 0, 0.2));
  const arrow = progress(2, 0, 0.4);
  const lender = progress(2, 0.2, 0.5);
  const copy = progress(3, 0, 0.6);
  const stub = progress(4);
  const ring3 = progress(5);
  return (
    <LendCanvas>
      <LendCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [3] },
          { at: beats[4].start, lines: [4] },
        ]}
        underlines={[
          { line: 0, text: "lendBook", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 0,
            text: "(bookId: number, days: number): string",
            color: pink,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 3, text: "lendBook", color: blue, from: beats[2].start, to: beats[3].start },
          { line: 3, text: "Lender", color: violet, from: beats[3].start, to: beats[4].start },
          { line: 4, text: "Lender", color: violet, from: beats[4].start, to: beats[5].start },
          {
            line: 4,
            text: '(bookId, days) => "仮の控え"',
            color: pink,
            from: beats[5].start,
          },
        ]}
      />
      <CardFrame y={170} color={blue} name="lendBook" opacity={lend} glow={ring1} />
      {[0, 1, 2].map((index) => (
        <Slot key={index} index={index} y={170} value={slotTypes[index]} opacity={lend} />
      ))}
      <g opacity={arrow} fill="none" stroke={blue} strokeWidth={6} strokeLinecap="round">
        <path d={`M1460 364 V ${364 + 30 * arrow}`} />
        <path d="M1448 386 L1460 398 L1472 386" opacity={arrow > 0.9 ? 1 : 0} />
      </g>
      <CardFrame y={400} color={violet} name="Lender" opacity={lender} />
      {[0, 1, 2].map((index) => (
        <Slot
          key={index}
          index={index}
          y={400}
          value={slotTypes[index]}
          valueColor={violet}
          opacity={copy}
          lift={230 * (1 - copy)}
        />
      ))}
      <CardFrame
        y={630}
        color={ink}
        name="stub"
        tail=": Lender"
        tailColor={violet}
        opacity={stub}
        glow={ring3}
      />
      {[0, 1, 2].map((index) => (
        <Slot key={index} index={index} y={630} value={slotTypes[index]} opacity={stub} />
      ))}
    </LendCanvas>
  );
}
