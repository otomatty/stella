// 文と動きの対応 (左にコード、右に図)。動画の文は 5 つで、5 つ目 (term) は beats に入らない。
// 0 「コードでは、連絡先は Contact 型です。」1〜3 行目を明るくし、Contact の札 (三つの枠に名前と型) を出す。
// 1 「mail と phone には、省略できる印が付いています。」2 行目の「?」にピンクの下線。mail と phone の枠にピンクの「?」が付く。
// 2 「戻り値の型は、Contact を Required で包みます。」4 行目を明るくし、Required<Contact> に紫の下線。紫の札 (三つの枠、「?」付き) を出す。
// 3 「すると、省略できる印がすべて外れます。」紫の札の「?」が消える。
// (term) 「Required は、すべての項目を必須にする型です。」画面が暗くなり用語だけが出る。動きなし。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,約 390])
// 0: Contact の札 [1044,170,832,190]。
// 1: 0 に「?」 [1458,230,44,44]・[1726,230,44,44]。
// 2: 1 に Required<Contact> の札 [1044,400,832,190]、「?」 [1458,460,44,44]・[1726,460,44,44]。
// 3: 2 から「?」が消える。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Badge,
  CardFrame,
  PlanCanvas,
  PlanCode,
  Slot,
  pink,
  slotNames,
  useMotionTime,
  violet,
} from "./required-parts";

const types = ["string", "string", "string"] as const;

export default function RequiredHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.8, 0.7, 0.8]);
  const contact = progress(0);
  const mark = (index: number) => progress(1, 0.4 * index, 0.4 * index + 0.4);
  const required = progress(2);
  const gone = progress(3, 0, 0.5);
  return (
    <PlanCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[2].start, lines: [3] },
        ]}
        underlines={[
          { line: 1, text: "?", nth: 1, color: pink, from: beats[1].start, to: beats[2].start },
          { line: 1, text: "?", nth: 2, color: pink, from: beats[1].start, to: beats[2].start },
          {
            line: 3,
            text: "Required<Contact>",
            color: violet,
            from: beats[2].start,
          },
        ]}
      />
      <CardFrame y={170} color="#0E0E10" name="Contact" opacity={contact} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={170} name={name} value={types[index]} opacity={contact} />
      ))}
      {[1, 2].map((index) => (
        <Badge key={index} index={index} y={170} progress={mark(index - 1)} />
      ))}
      <CardFrame y={400} color={violet} name="Required<Contact>" opacity={required} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={400}
          name={name}
          value={types[index]}
          opacity={required}
        />
      ))}
      {[1, 2].map((index) => (
        <Badge key={index} index={index} y={400} progress={required * (1 - gone)} />
      ))}
    </PlanCanvas>
  );
}
