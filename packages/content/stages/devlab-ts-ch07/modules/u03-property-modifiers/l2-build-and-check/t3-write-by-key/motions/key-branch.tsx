// 文と動きの対応 (左にコード、右に図)。直したコードの場面。
// 0 「そこで、key がどの項目かを、条件で分けます。」4 行目 (seat の条件) を明るくし、key === "seat" に紫の下線。
//   紫の札 result (number・boolean・number) と青の札 STANDARD_PLAN (1・false・1) が出る。
// 1 「条件の中では項目が 1 つに決まるので、型もそろいます。」4 行目を明るくし、result.seat に紫、STANDARD_PLAN.seat に青の下線。
//   seat の列に青から紫への矢印が付く。
// 2 「lamp も、同じように書きます。」5 行目を明るくする。lamp の列に矢印が付く。
// 3 「hours も、同じように書きます。」6 行目を明るくする。hours の列に矢印が付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,407]、1 行 39px)
// 0: result の札 [1044,170,832,190]、STANDARD_PLAN の札 [1044,400,832,190]。
// 1: 0 に seat の矢印 [1180,362,24,38]。
// 2: 1 に lamp の矢印 [1448,362,24,38]。
// 3: 2 に hours の矢印 [1716,362,24,38]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  CardFrame,
  PlanCanvas,
  PlanCode,
  Slot,
  blue,
  slotNames,
  slotX,
  useMotionTime,
  violet,
} from "./key-parts";

export const branchLines = [
  "function resetKeys(plan: SeatPlan, keys: Key[]): SeatPlan {",
  "  const result = { ...plan };",
  "  for (const key of keys) {",
  '    if (key === "seat") result.seat = STANDARD_PLAN.seat;',
  '    if (key === "lamp") result.lamp = STANDARD_PLAN.lamp;',
  '    if (key === "hours") result.hours = STANDARD_PLAN.hours;',
  "  }",
  "  return result;",
  "}",
];
const types = ["number", "boolean", "number"] as const;
const standard = ["1", "false", "1"] as const;

export default function KeyBranch({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.0, 0.8, 0.8]);
  const cards = progress(0);
  const arrows = [progress(1, 0.2, 0.6), progress(2, 0.1, 0.5), progress(3, 0.1, 0.5)];
  return (
    <PlanCanvas>
      <PlanCode
        lines={branchLines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [5] },
        ]}
        underlines={[
          {
            line: 3,
            text: 'key === "seat"',
            color: violet,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 3, text: "result.seat", color: violet, from: beats[1].start, to: beats[2].start },
          {
            line: 3,
            text: "STANDARD_PLAN.seat",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 4, text: "result.lamp", color: violet, from: beats[2].start, to: beats[3].start },
          {
            line: 4,
            text: "STANDARD_PLAN.lamp",
            color: blue,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 5, text: "result.hours", color: violet, from: beats[3].start },
          { line: 5, text: "STANDARD_PLAN.hours", color: blue, from: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={violet} name="result" opacity={cards} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={170} name={name} value={types[index]} opacity={cards} />
      ))}
      <CardFrame y={400} color={blue} name="STANDARD_PLAN" opacity={cards} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={400}
          name={name}
          value={standard[index]}
          valueColor={blue}
          opacity={cards}
        />
      ))}
      {arrows.map((p, index) => (
        <Arrow
          key={slotNames[index]}
          x={slotX(index) + 124}
          from={398}
          to={362}
          color={violet}
          progress={p}
        />
      ))}
    </PlanCanvas>
  );
}
