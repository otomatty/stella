// 文と動きの対応 (左にコード、右に図)。how の図を引き継ぎ、空の row の札 (y 610) を足す。
// 0 「map は、項目名を 1 つずつ key に受け取ります。」6 行目を明るくし、key に紫の下線。SHOWN の [0] の枠が紫の線で囲まれる。row の札が破線の 2 枠で出る。
// 1 「key が title のとき、book の title を読みます。」紫の矢印が SHOWN の [0] から book の title へ伸び、title の枠が紫で囲まれる。
// 2 「読んだ値の月の本が、row の先頭に入ります。」青の矢印が book の title から row の [0] へ伸び、row の [0] に青い「月の本」。
// 3 「key が author のときも、同じように読みます。」前の矢印が薄くなる。SHOWN の [1] が紫で囲まれ、紫の矢印が book の author へ伸びる。
// 4 「山田が 2 番目に入り、値が項目名の順に並びました。」7 行目を明るくし、青の矢印が row の [1] へ伸び、青い「山田」。row の札がピンクの枠で囲まれる。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: SHOWN [0] の囲み [1062,204,196,122]、row の札 [1044,610,832,190]。
// 1: 矢印 [1160,322,200,118]、book の title の囲み [1262,434,196,122]。
// 2: 矢印 [1160,550,200,120]、row の [0] [1068,670,184,110] に月の本。
// 3: SHOWN [1] の囲み [1262,204,196,122]、矢印 [1360,322,200,118]。
// 4: 矢印 [1360,550,200,120]、row の [1] [1268,670,184,110] に山田、囲み [1036,602,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { bookSlots } from "./key-array-how";
import {
  Arrow,
  CardFrame,
  KeyCanvas,
  KeyCode,
  Slot,
  blue,
  cardY,
  ink,
  slotCenter,
  useMotionTime,
  violet,
} from "./key-parts";

const rowTop = cardY.row + 60;
const bookTop = cardY.book + 60;
const shownBottom = cardY.shown + 170;
const bookBottom = cardY.book + 170;

export default function KeyArrayMap({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.9, 1, 0.9, 1.1]);
  const rowCard = progress(0);
  const pick0 = progress(0, 0.2, 0.6);
  const read0 = progress(1, 0, 0.5);
  const put0 = progress(2, 0, 0.5);
  const value0 = progress(2, 0.4, 0.8);
  const pick1 = progress(3, 0, 0.4);
  const read1 = progress(3, 0.2, 0.7);
  const put1 = progress(4, 0, 0.5);
  const value1 = progress(4, 0.4, 0.8);
  const ring = progress(4, 0.6, 1);
  const fade0 = 1 - 0.6 * pick1;
  return (
    <KeyCanvas>
      <KeyCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[4].start, lines: [6] },
        ]}
        underlines={[{ line: 5, text: "key", color: violet, from: beats[0].start, nth: 1 }]}
      />
      <CardFrame y={cardY.shown} color={violet} name="SHOWN" tail=": readonly (keyof Book)[]" />
      <Slot
        index={0}
        y={cardY.shown}
        name="[0]"
        value={'"title"'}
        valueColor={violet}
        ring={violet}
        ringOpacity={pick0 * (1 - pick1)}
      />
      <Slot
        index={1}
        y={cardY.shown}
        name="[1]"
        value={'"author"'}
        valueColor={violet}
        ring={violet}
        ringOpacity={pick1}
      />
      <CardFrame y={cardY.book} color={blue} name="book" tail=": Book" />
      {bookSlots.map(([name, value], index) => (
        <Slot
          key={name}
          index={index}
          y={cardY.book}
          name={name}
          value={value}
          valueColor={blue}
          ring={index === 1 ? violet : index === 2 ? violet : undefined}
          ringOpacity={index === 1 ? read0 * (1 - 0.7 * pick1) : index === 2 ? read1 : 0}
        />
      ))}
      <CardFrame y={cardY.row} color={ink} name="row" opacity={rowCard} glow={ring} />
      <Slot
        index={0}
        y={cardY.row}
        name="[0]"
        dashed={value0 < 0.5}
        opacity={rowCard}
        value="月の本"
        valueColor={blue}
        valueOpacity={value0}
      />
      <Slot
        index={1}
        y={cardY.row}
        name="[1]"
        dashed={value1 < 0.5}
        opacity={rowCard}
        value="山田"
        valueColor={blue}
        valueOpacity={value1}
      />
      <Arrow
        from={[slotCenter(0), shownBottom + 2]}
        to={[slotCenter(1), bookTop - 6]}
        color={violet}
        progress={read0}
        faded={fade0}
      />
      <Arrow
        from={[slotCenter(1), bookBottom + 2]}
        to={[slotCenter(0), rowTop - 6]}
        color={blue}
        progress={put0}
        faded={fade0}
      />
      <Arrow
        from={[slotCenter(1), shownBottom + 2]}
        to={[slotCenter(2), bookTop - 6]}
        color={violet}
        progress={read1}
      />
      <Arrow
        from={[slotCenter(2), bookBottom + 2]}
        to={[slotCenter(1), rowTop - 6]}
        color={blue}
        progress={put1}
      />
    </KeyCanvas>
  );
}
