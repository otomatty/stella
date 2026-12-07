// 文と動きの対応 (左にコード、右に図)。how の図を引き継ぐ。lendBook と Lender の札は薄くし、stub の札 (y 630) を主役にする。
// 0 「stub を、七番と十四日で呼びます。」6 行目を明るくし、stub の札の bookId・days の型が 7・14 に変わる。
// 1 「返る値は、仮の控えの文字です。」stub の札の戻り値が「仮の控え」に変わる。
// 2 「型を書き写さずに、同じ形の関数を用意できました。」6 行目を明るくしたまま、stub の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: stub の bookId の枠 [1068,690,248,110] に「7」、days の枠 [1336,690,248,110] に「14」。
// 1: 戻り値の枠 [1604,690,248,110] に「仮の控え」。
// 2: 囲み [1036,622,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  LendCanvas,
  LendCode,
  Slot,
  blue,
  ink,
  slotTypes,
  useMotionTime,
  violet,
} from "./lend-parts";

export default function TypeofCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 0.8]);
  const args = progress(0, 0, 0.3) > 0.5;
  const result = progress(1, 0, 0.3) > 0.5;
  const ring = progress(2);
  return (
    <LendCanvas>
      <LendCode time={time} lit={[{ at: beats[0].start, lines: [5] }]} underlines={[]} />
      <g opacity={0.35}>
        <CardFrame y={170} color={blue} name="lendBook" />
        {[0, 1, 2].map((index) => (
          <Slot key={index} index={index} y={170} value={slotTypes[index]} />
        ))}
        <CardFrame y={400} color={violet} name="Lender" />
        {[0, 1, 2].map((index) => (
          <Slot key={index} index={index} y={400} value={slotTypes[index]} valueColor={violet} />
        ))}
      </g>
      <CardFrame y={630} color={ink} name="stub" tail=": Lender" tailColor={violet} glow={ring} />
      <Slot index={0} y={630} value={args ? "7" : slotTypes[0]} />
      <Slot index={1} y={630} value={args ? "14" : slotTypes[1]} />
      <Slot index={2} y={630} value={result ? "仮の控え" : slotTypes[2]} />
    </LendCanvas>
  );
}
