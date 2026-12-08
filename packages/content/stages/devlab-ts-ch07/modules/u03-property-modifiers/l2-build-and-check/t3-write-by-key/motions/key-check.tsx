// 文と動きの対応 (左にコード、右に図)。確かめる場面。
// 0 「予約の hours だけを、戻す項目として渡します。」2 行目を明るくし、"hours" に紫の下線。紫の札 plan (4・true・3) が出る。3 は紫。
// 1 「関数の中では、hours のときだけ、標準の値が書かれます。」青の札 STANDARD_PLAN (1・false・1) と、hours の列の矢印が出る。
//   下の戻り値の札 result が出て、seat と lamp は plan の値 (4・true)、hours は紫の 3 から青の 1 に替わる。
// 2 「seat と lamp はそのままで、hours だけ 1 になりました。」3 行目を明るくし、result をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,173]、1 行 39px)
// 0: plan の札 [1044,170,832,190]。
// 1: 0 に STANDARD_PLAN の札 [1044,400,832,190]、矢印 [1716,592,24,38]、result の札 [1044,630,832,190]。
// 2: 囲み [1036,622,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  CardFrame,
  Mono,
  PlanCanvas,
  PlanCode,
  Slot,
  blue,
  ink,
  slotNames,
  slotX,
  useMotionTime,
  violet,
} from "./key-parts";

const checkLines = [
  "const plan: SeatPlan = { seat: 4, lamp: true, hours: 3 };",
  'console.log(resetKeys(plan, ["hours"]));',
  "// => { seat: 4, lamp: true, hours: 1 }",
];
const planValues = ["4", "true", "3"] as const;
const standard = ["1", "false", "1"] as const;

export default function KeyCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.0, 1.4, 1.0]);
  const give = progress(0);
  const base = progress(1, 0, 0.4);
  const arrow = progress(1, 0.2, 0.6);
  const result = progress(1, 0.3, 0.8);
  const swap = progress(1, 0.8, 1.2);
  const ring = progress(2);
  return (
    <PlanCanvas>
      <PlanCode
        lines={checkLines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
        ]}
        underlines={[
          { line: 1, text: '"hours"', color: violet, from: beats[0].start, to: beats[2].start },
        ]}
      />
      <CardFrame y={170} color={ink} name="plan" opacity={give} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={170}
          name={name}
          value={planValues[index]}
          valueColor={index === 2 ? violet : ink}
          opacity={give}
        />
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
      <CardFrame y={630} color={ink} name="result" opacity={result} glow={ring} />
      <Slot index={0} y={630} name="seat" value="4" opacity={result} />
      <Slot index={1} y={630} name="lamp" value="true" opacity={result} />
      <Slot index={2} y={630} name="hours" opacity={result} />
      <Mono x={slotX(2) + 20} y={630 + 140} size={36} fill={violet} opacity={result * (1 - swap)}>
        3
      </Mono>
      <Mono x={slotX(2) + 20} y={630 + 140} size={36} fill={blue} opacity={swap}>
        1
      </Mono>
      <Arrow x={slotX(2) + 124} from={592} to={628} color={violet} progress={arrow} />
    </PlanCanvas>
  );
}
