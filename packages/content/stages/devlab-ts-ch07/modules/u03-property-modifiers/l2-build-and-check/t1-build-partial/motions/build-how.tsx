// 文と動きの対応 (左にコード、右に図)。first (青)・second (すみれ色)・result (黒) の札を縦に 3 枚置く。
// 0 「コードでは、二つの予約は first と second です。」1・2 行目を明るくし、first と second に青とすみれ色の下線。
//   青の札 first (y 170) とすみれ色の札 second (y 400) が出る。
// 1 「集める箱は、変数 result です。」4 行目を明るくし、result に黒の下線。黒の札 result (y 630) が破線の枠 3 つで出る。
// 2 「型は Partial で、最初は空っぽのオブジェクトです。」4 行目の Partial<SeatPlan> = {} にピンクの下線。
//   札に型の続きが付き、三つの破線の枠にピンクの「?」が付く。
// 3 「seat は同じなので、足しません。」5 行目を明るくし、条件にピンクの下線。result の seat の枠に「足さない」。
// 4 「lamp も同じなので、足しません。」6 行目を明るくし、条件にピンクの下線。result の lamp の枠に「足さない」。
// 5 「hours は違うので、second の値を足します。」7 行目を明るくし、代入にすみれ色の下線。
//   second の hours から result の hours へすみれ色の矢印が伸び、すみれ色の「3」が入る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446])
// 0: first の札 [1044,170,832,190]、second の札 [1044,400,832,190]。
// 1: result の札 [1044,630,832,190]、破線の枠 [1068,690,248,110]・[1336,690,248,110]・[1604,690,248,110]。
// 2: 1 に「?」 [1190,720,44,44]・[1458,720,44,44]・[1726,720,44,44]。
// 3: seat の枠 [1068,690,248,110] に「足さない」。
// 4: lamp の枠 [1336,690,248,110] に「足さない」。
// 5: 矢印 [1716,572,24,92]、hours の枠 [1604,690,248,110] に「3」。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Badge,
  CardFrame,
  Mono,
  PlanCanvas,
  PlanCode,
  Slot,
  blue,
  ink,
  pink,
  slotNames,
  slotX,
  useMotionTime,
  violet,
} from "./build-parts";

const firstValues = ["1", "false", "1"] as const;
const secondValues = ["1", "false", "3"] as const;

export default function BuildHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.6, 0.8, 0.6, 0.6, 1.2]);
  const pair = progress(0);
  const box = progress(1);
  const partial = progress(2);
  const seatSkip = progress(3);
  const lampSkip = progress(4);
  const arrow = progress(5, 0, 0.5);
  const hours = progress(5, 0.4, 0.8);
  const arrowX = slotX(2) + 124;
  return (
    <PlanCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [6] },
        ]}
        underlines={[
          { line: 0, text: "first", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "second", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 3, text: "result", color: ink, from: beats[1].start, to: beats[2].start },
          {
            line: 3,
            text: "Partial<SeatPlan> = {}",
            color: pink,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 4,
            text: "a.seat !== b.seat",
            color: pink,
            from: beats[3].start,
            to: beats[4].start,
          },
          {
            line: 5,
            text: "a.lamp !== b.lamp",
            color: pink,
            from: beats[4].start,
            to: beats[5].start,
          },
          {
            line: 6,
            text: "result.hours = b.hours",
            color: violet,
            from: beats[5].start,
          },
        ]}
      />
      <CardFrame y={170} color={blue} name="first" tail=": SeatPlan" opacity={pair} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={170}
          name={name}
          value={firstValues[index]}
          valueColor={blue}
          opacity={pair}
        />
      ))}
      <CardFrame y={400} color={violet} name="second" tail=": SeatPlan" opacity={pair} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={400}
          name={name}
          value={secondValues[index]}
          valueColor={violet}
          opacity={pair}
        />
      ))}
      <CardFrame y={630} color={ink} name="result" opacity={box} />
      <Mono x={1068 + 6 * 18} y={630 + 32} opacity={partial}>
        : Partial&lt;SeatPlan&gt;
      </Mono>
      <Slot index={0} y={630} name="seat" dashed opacity={box} />
      <Slot index={1} y={630} name="lamp" dashed opacity={box} />
      <Slot index={2} y={630} name="hours" dashed opacity={box} />
      <Slot index={0} y={630} name="seat" dashed note="足さない" opacity={seatSkip} />
      <Slot index={1} y={630} name="lamp" dashed note="足さない" opacity={lampSkip} />
      <Slot index={2} y={630} name="hours" value="3" valueColor={violet} opacity={hours} />
      {slotNames.map((name, index) => (
        <Badge
          key={name}
          index={index}
          y={630}
          progress={partial * (1 - (index === 2 ? hours : 0))}
        />
      ))}
      <g opacity={arrow} fill="none" stroke={violet} strokeWidth={6} strokeLinecap="round">
        <path d={`M${arrowX} 576 V ${576 + 88 * arrow}`} />
        <path
          d={`M${arrowX - 12} ${646} L${arrowX} ${664} L${arrowX + 12} ${646}`}
          opacity={arrow > 0.9 ? 1 : 0}
        />
      </g>
    </PlanCanvas>
  );
}
