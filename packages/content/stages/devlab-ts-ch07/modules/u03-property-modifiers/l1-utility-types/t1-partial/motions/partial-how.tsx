// 文と動きの対応 (左にコード、右に図)。動画の文は 5 つで、4 つ目 (term) は beats に入らない。
// 0 「コードでは、閲覧席の設定は SeatPlan 型です。」1〜3 行目を明るくし、SeatPlan の札 (三つの枠に名前と型) を出す。
// 1 「標準の設定は、STANDARD_PLAN です。」4〜6 行目を明るくし、STANDARD_PLAN に青の下線。青い札 (1・false・1) を出す。
// 2 「引数 patch の型は、SeatPlan を Partial で包みます。」7 行目を明るくし、patch の型に紫の下線。紫の札 patch (三つの枠) を出す。
// (term) 「Partial は、すべての項目を省略できる型にします。」画面が暗くなり用語だけが出る。動きなし。
// 3 「省略できる項目には、「?」が付きます。」7 行目の Partial に紫の下線。三つの枠に順にピンクの「?」が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446])
// 0: SeatPlan の札 [1044,170,832,190]。
// 1: 0 に STANDARD_PLAN の札 [1044,400,832,190]。
// 2: 1 に patch の札 [1044,630,832,190]。
// 3: 2 に「?」 [1190,690,44,44]・[1458,690,44,44]・[1726,690,44,44]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Badge,
  CardFrame,
  PlanCanvas,
  PlanCode,
  Slot,
  blue,
  slotNames,
  useMotionTime,
  violet,
} from "./partial-parts";

const types = ["number", "boolean", "number"] as const;
const standard = ["1", "false", "1"] as const;

export default function PartialHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.6, 0.7, 1.6]);
  const plan = progress(0);
  const base = progress(1);
  const patch = progress(2);
  // 用語の文 (term) は beats に入らない。「?」は用語のあとの文 (beats[3]) で順に付ける。
  const badge = (index: number) => progress(3, 0.4 * index, 0.4 * index + 0.4);
  return (
    <PlanCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2] },
          { at: beats[1].start, lines: [3, 4, 5] },
          { at: beats[2].start, lines: [6] },
        ]}
        underlines={[
          { line: 3, text: "STANDARD_PLAN", color: blue, from: beats[1].start, to: beats[2].start },
          {
            line: 6,
            text: "patch: Partial<SeatPlan>",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 6, text: "Partial", color: violet, from: beats[3].start },
        ]}
      />
      <CardFrame y={170} color="#0E0E10" name="SeatPlan" opacity={plan} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={170} name={name} value={types[index]} opacity={plan} />
      ))}
      <CardFrame y={400} color={blue} name="STANDARD_PLAN" opacity={base} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={400}
          name={name}
          value={standard[index]}
          valueColor={blue}
          opacity={base}
        />
      ))}
      <CardFrame y={630} color={violet} name="patch" tail=": Partial<SeatPlan>" opacity={patch} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={630} name={name} value={types[index]} opacity={patch} />
      ))}
      {slotNames.map((name, index) => (
        <Badge key={name} index={index} y={630} progress={badge(index)} />
      ))}
    </PlanCanvas>
  );
}
