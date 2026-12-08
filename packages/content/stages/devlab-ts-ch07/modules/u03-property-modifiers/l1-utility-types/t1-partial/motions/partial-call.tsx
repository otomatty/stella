// 文と動きの対応 (左にコード、右に図)。how の図を引き継ぎ、青の札 STANDARD_PLAN (y 170) と紫の札 patch (y 400) を同じ形で置く。
// 0 「呼ぶときは、変えたい hours だけを渡します。」10 行目を明るくし、hours に紫の下線。patch の hours に紫の「3」が入り、
//   seat と lamp は破線の枠のまま「渡さない」が出る。
// 1 「関数の中では、標準の設定の上に、渡した項目を重ねます。」8 行目を明るくし、STANDARD_PLAN に青、...patch に紫の下線。
//   戻り値の札 (y 630) が青い値 1・false・1 で出る。
// 2 「後ろに書いた patch の hours が、標準の 1 を上書きします。」...patch に紫の下線。patch の hours から戻り値の hours へ
//   紫の矢印が伸び、戻り値の hours が青い 1 から紫の 3 に変わる。
// 3 「seat は 1、lamp は false のまま、hours だけ 3 になりました。」10 行目を明るくし、戻り値の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: patch の札 [1044,400,832,190]、hours の枠 [1604,460,248,110] に「3」、破線の枠 [1068,460,248,110]・[1336,460,248,110]。
// 1: 戻り値の札 [1044,630,832,190] に 1・false・1。
// 2: 矢印 [1716,572,24,92]、戻り値の hours [1604,690,248,110] が 3。
// 3: 囲み [1036,622,848,206]。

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
  slotNames,
  slotX,
  useMotionTime,
  violet,
} from "./partial-parts";

const standard = ["1", "false", "1"] as const;

export default function PartialCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 1, 0.8]);
  const give = progress(0);
  const result = progress(1);
  const arrow = progress(2, 0, 0.4);
  const swap = progress(2, 0.3, 0.7);
  const ring = progress(3);
  const arrowX = slotX(2) + 124;
  return (
    <PlanCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [9] },
          { at: beats[1].start, lines: [7] },
          { at: beats[3].start, lines: [9] },
        ]}
        underlines={[
          { line: 9, text: "hours", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 7, text: "STANDARD_PLAN", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 7, text: "...patch", color: violet, from: beats[1].start, to: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="STANDARD_PLAN" />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={170}
          name={name}
          value={standard[index]}
          valueColor={blue}
        />
      ))}
      <CardFrame y={400} color={violet} name="patch" tail=": Partial<SeatPlan>" />
      <Slot index={0} y={400} name="seat" dashed note="渡さない" opacity={1} />
      <Slot index={1} y={400} name="lamp" dashed note="渡さない" opacity={1} />
      <Slot index={2} y={400} name="hours" value="3" valueColor={violet} opacity={give} />
      <g opacity={1 - give}>
        <Slot index={2} y={400} name="hours" dashed note="渡さない" />
      </g>
      {slotNames.map((name, index) => (
        <Badge key={name} index={index} y={400} progress={1} />
      ))}
      <CardFrame y={630} color={ink} name="戻り値" opacity={result} glow={ring} />
      <Slot index={0} y={630} name="seat" value="1" valueColor={blue} opacity={result} />
      <Slot index={1} y={630} name="lamp" value="false" valueColor={blue} opacity={result} />
      <Slot index={2} y={630} name="hours" opacity={result} />
      <Mono x={slotX(2) + 20} y={630 + 140} size={36} fill={blue} opacity={result * (1 - swap)}>
        1
      </Mono>
      <Mono x={slotX(2) + 20} y={630 + 140} size={36} fill={violet} opacity={swap}>
        3
      </Mono>
      <g opacity={arrow} fill="none" stroke={violet} strokeWidth={6} strokeLinecap="round">
        <path d={`M${arrowX} 576 V ${576 + 88 * arrow}`} />
        <path
          d={`M${arrowX - 12} ${650 - 4 + 0} L${arrowX} ${664} L${arrowX + 12} ${650 - 4}`}
          opacity={arrow > 0.9 ? 1 : 0}
        />
      </g>
    </PlanCanvas>
  );
}
