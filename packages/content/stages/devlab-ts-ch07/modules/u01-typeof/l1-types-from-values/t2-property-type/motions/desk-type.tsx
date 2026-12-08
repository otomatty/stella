// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、受付表は定数 DESK です。」1〜5 行目を明るくし、青の札 DESK (place・hours・staff の三つの枠) を出す。
// 1 「まず、typeof DESK で、受付表全体の型を取ります。」6 行目を明るくし、typeof DESK に青の下線。青の札 typeof DESK (型) が出る。
// 2 「続けて、角かっこに、プロパティ名の hours を文字列で書きます。」["hours"] に紫の下線。札の hours の枠が紫になる。
// 3 「取り出した型に、DeskHours と名前を付けます。」DeskHours に紫の下線。紫の矢印が伸び、紫の札 DeskHours (open・close) が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446])
// 0: DESK の札 [1044,170,832,190]。
// 1: 0 に typeof DESK の札 [1044,400,832,190]。
// 2: 1 の hours の枠 [1336,460,248,110] が紫。
// 3: 矢印 [1442,574,36,52]、DeskHours の札 [1044,630,832,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  DeskCanvas,
  DeskCode,
  DownArrow,
  Slot,
  blue,
  useMotionTime,
  violet,
} from "./desk-parts";

export default function DeskType({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.8, 0.8, 1.4]);
  const value = progress(0);
  const whole = progress(1);
  const pick = progress(2, 0, 0.3);
  const arrow = progress(3, 0, 0.35);
  const named = progress(3, 0.35, 0.7);
  return (
    <DeskCanvas>
      <DeskCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [5] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [5] },
        ]}
        underlines={[
          { line: 5, text: "typeof DESK", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 5, text: '["hours"]', color: violet, from: beats[2].start, to: beats[3].start },
          { line: 5, text: "DeskHours", color: violet, from: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="DESK" opacity={value} />
      <Slot index={0} y={170} name="place" value={'"中央"'} valueColor={blue} opacity={value} />
      <Slot
        index={1}
        y={170}
        name="hours"
        lines={["open: 9", "close: 17"]}
        valueColor={blue}
        opacity={value}
      />
      <Slot index={2} y={170} name="staff" value="2" valueColor={blue} opacity={value} />
      <CardFrame y={400} color={blue} name="typeof DESK" opacity={whole} />
      <Slot index={0} y={400} name="place" value="string" opacity={whole} />
      <Slot
        index={1}
        y={400}
        name="hours"
        lines={["open: number", "close: number"]}
        frame={pick > 0 ? violet : undefined}
        opacity={whole}
      />
      <Slot index={2} y={400} name="staff" value="number" opacity={whole} />
      <DownArrow x={1460} y1={576} y2={626} color={violet} progress={arrow} />
      <CardFrame y={630} color={violet} name="DeskHours" opacity={named} />
      <Slot index={0} y={630} name="open" value="number" opacity={named} />
      <Slot index={1} y={630} name="close" value="number" opacity={named} />
    </DeskCanvas>
  );
}
