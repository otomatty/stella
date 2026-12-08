// 文と動きの対応 (左にコード、右に図)。how の Contact の札を中ほどに置き、上と下に札を足す。
// 場面の最初は全行が明るく、1 の文から 4 行目 (Required<Contact>) を明るくする。
// 0 「Partial は、すべての項目に省略できる印を付けます。」4 行目を明るくしたまま、Contact の札 (y 390) から上へ矢印が伸び、
//   上に Partial<Contact> の札 (y 140、三つの枠すべてにピンクの「?」) が出る。
// 1 「Required は、反対に、すべての印を外します。」Contact の札から下へ矢印が伸び、下に紫の Required<Contact> の札 (y 640、「?」なし) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: Partial<Contact> の札 [1044,140,832,190]、矢印 [1112,332,16,56]、「Partial」 [1160,360,150,30]、「?」 [1190,200,44,44]・[1458,200,44,44]・[1726,200,44,44]。
// 1: 0 に矢印 [1112,582,16,56]、「Required」 [1160,610,190,30]、Required<Contact> の札 [1044,640,832,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Badge,
  CardFrame,
  Mono,
  PlanCanvas,
  PlanCode,
  Slot,
  slotNames,
  useMotionTime,
  violet,
} from "./required-parts";

const types = ["string", "string", "string"] as const;
const mute = "#6B6B75";
const Y_UP = 140;
const Y_MID = 390;
const Y_DOWN = 640;

function Arrow({
  x,
  from,
  to,
  color,
  progress,
}: {
  x: number;
  from: number;
  to: number;
  color: string;
  progress: number;
}) {
  const end = from + (to - from) * progress;
  const dir = Math.sign(to - from);
  return (
    <g
      opacity={progress > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={6}
      strokeLinecap="round"
    >
      <path d={`M${x} ${from} V ${end}`} />
      <path
        d={`M${x - 12} ${end - dir * 14} L${x} ${end} L${x + 12} ${end - dir * 14}`}
        opacity={progress > 0.9 ? 1 : 0}
      />
    </g>
  );
}

export default function RequiredCompare({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1, 1]);
  const up = progress(0, 0, 0.5);
  const upCard = progress(0, 0.3, 0.7);
  const down = progress(1, 0, 0.5);
  const downCard = progress(1, 0.3, 0.7);
  return (
    <PlanCanvas>
      <PlanCode time={time} lit={[{ at: beats[1].start, lines: [3] }]} />
      <CardFrame y={Y_UP} color={mute} name="Partial<Contact>" opacity={upCard} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={Y_UP} name={name} value={types[index]} opacity={upCard} />
      ))}
      {[0, 1, 2].map((index) => (
        <Badge key={index} index={index} y={Y_UP} progress={upCard} />
      ))}
      <CardFrame y={Y_MID} color="#0E0E10" name="Contact" />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={Y_MID} name={name} value={types[index]} />
      ))}
      {[1, 2].map((index) => (
        <Badge key={index} index={index} y={Y_MID} progress={1} />
      ))}
      <Arrow x={1120} from={Y_MID - 2} to={Y_UP + 192} color={mute} progress={up} />
      <Mono x={1160} y={Y_MID - 30} size={28} fill={mute} opacity={up}>
        Partial
      </Mono>
      <Arrow x={1120} from={Y_MID + 192} to={Y_DOWN - 2} color={violet} progress={down} />
      <Mono x={1160} y={Y_DOWN - 30} size={28} fill={violet} opacity={down}>
        Required
      </Mono>
      <CardFrame y={Y_DOWN} color={violet} name="Required<Contact>" opacity={downCard} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={Y_DOWN}
          name={name}
          value={types[index]}
          opacity={downCard}
        />
      ))}
    </PlanCanvas>
  );
}
