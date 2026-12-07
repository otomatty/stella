// 文と動きの対応 (左にコード、右に図)。how の図を引き継ぐ。first (y 170)・second (y 400)・result (y 630)。
// 0 「最後に、result を返します。」8 行目を明るくし、result に黒の下線。result の札をピンクの枠で囲む。
// 1 「表示すると、hours だけの値が出ます。」10 行目を明るくする。札の下に「表示」の帯が出て、{ hours: 3 } が入る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 囲み [1036,622,848,206]。
// 1: 0 に帯 [1044,850,832,64]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Mono,
  PlanCanvas,
  PlanCode,
  Slot,
  blue,
  ink,
  slotNames,
  useMotionTime,
  violet,
} from "./build-parts";

const firstValues = ["1", "false", "1"] as const;
const secondValues = ["1", "false", "3"] as const;

export default function BuildCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.2]);
  const ring = progress(0);
  const out = progress(1);
  return (
    <PlanCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [7] },
          { at: beats[1].start, lines: [9] },
        ]}
        underlines={[
          { line: 7, text: "result", color: ink, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="first" tail=": SeatPlan" />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={170}
          name={name}
          value={firstValues[index]}
          valueColor={blue}
        />
      ))}
      <CardFrame y={400} color={violet} name="second" tail=": SeatPlan" />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={400}
          name={name}
          value={secondValues[index]}
          valueColor={violet}
        />
      ))}
      <CardFrame y={630} color={ink} name="result" glow={ring} />
      <Mono x={1068 + 6 * 18} y={630 + 32}>
        : Partial&lt;SeatPlan&gt;
      </Mono>
      <Slot index={0} y={630} name="seat" dashed note="足さない" />
      <Slot index={1} y={630} name="lamp" dashed note="足さない" />
      <Slot index={2} y={630} name="hours" value="3" valueColor={violet} />
      <g opacity={out}>
        <rect
          x={1044}
          y={850}
          width={832}
          height={64}
          rx={16}
          fill="#fff"
          stroke={ink}
          strokeWidth={3}
        />
        <text
          x={1068}
          y={882}
          fontSize={30}
          fontWeight={700}
          fill="#6B6B75"
          dominantBaseline="central"
        >
          表示
        </text>
        <Mono x={1204} y={882} size={30}>
          {"{ hours: "}
        </Mono>
        <Mono x={1204 + 9 * 18} y={882} size={30} fill={violet}>
          3
        </Mono>
        <Mono x={1204 + 11 * 18} y={882} size={30}>
          {"}"}
        </Mono>
      </g>
    </PlanCanvas>
  );
}
