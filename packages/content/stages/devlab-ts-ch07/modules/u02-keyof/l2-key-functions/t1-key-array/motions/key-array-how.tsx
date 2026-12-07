// 文と動きの対応 (左にコード、右に図)。
// 0 「コードでは、本の札は変数 book です。」3〜4 行目を明るくし、book に青の下線。青の札 book (y 380) が 4 つの枠 (id 7・title 月の本・author 山田・pages 320) で出る。
// 1 「一覧に出す項目名は、並びにして SHOWN に入れます。」5 行目を明るくし、SHOWN に紫の下線。紫の札 SHOWN (y 150) に "title"・"author" の 2 枠が出る。
// 2 「その型は、読み取り専用の keyof Book の並びです。」5 行目のまま、型の部分に紫の下線。SHOWN の札の題に型の文字が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: book の札 [1044,380,832,190]、枠 [1068,440,184,110]・[1268,440,184,110]・[1468,440,184,110]・[1668,440,184,110]。
// 1: SHOWN の札 [1044,150,832,190]、枠 [1068,210,184,110]・[1268,210,184,110]。
// 2: 題の型 [1190,150,520,40]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  KeyCanvas,
  KeyCode,
  Slot,
  blue,
  cardY,
  useMotionTime,
  violet,
} from "./key-parts";

export const bookSlots = [
  ["id", "7"],
  ["title", "月の本"],
  ["author", "山田"],
  ["pages", "320"],
] as const;

export default function KeyArrayHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 0.8]);
  const book = progress(0);
  const shown = progress(1);
  const type = progress(2);
  return (
    <KeyCanvas>
      <KeyCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3] },
          { at: beats[1].start, lines: [4] },
        ]}
        underlines={[
          { line: 2, text: "book", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "SHOWN", color: violet, from: beats[1].start, to: beats[2].start },
          {
            line: 4,
            text: "readonly (keyof Book)[]",
            color: violet,
            from: beats[2].start,
          },
        ]}
      />
      <CardFrame y={cardY.book} color={blue} name="book" tail=": Book" opacity={book} />
      {bookSlots.map(([name, value], index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.book}
          name={name}
          value={value}
          valueColor={blue}
          opacity={book}
        />
      ))}
      <CardFrame
        y={cardY.shown}
        color={violet}
        name="SHOWN"
        tail=": readonly (keyof Book)[]"
        opacity={shown}
        tailOpacity={type}
      />
      <Slot
        index={0}
        y={cardY.shown}
        name="[0]"
        value={'"title"'}
        valueColor={violet}
        opacity={shown}
      />
      <Slot
        index={1}
        y={cardY.shown}
        name="[1]"
        value={'"author"'}
        valueColor={violet}
        opacity={shown}
      />
    </KeyCanvas>
  );
}
