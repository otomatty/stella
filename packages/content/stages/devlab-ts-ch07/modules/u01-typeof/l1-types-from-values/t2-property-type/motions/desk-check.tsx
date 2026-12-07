// 文と動きの対応 (左にコード、右に図)。type の図を引き継ぎ、青の札 DESK (y 170) と紫の札 h (y 400)、札 closeAt の結果 (y 630) を置く。
// 0 「この型を、関数の引数 h の型に使います。」7 行目を明るくし、DeskHours に紫の下線。紫の札 h (open・close は型) が出る。
// 1 「呼ぶときは、DESK の hours の部分だけを渡します。」10 行目を明るくし、DESK.hours に紫の下線。
//   DESK の hours の枠が紫になり、矢印が h の札へ伸びて、青い値 9・17 が入る。
// 2 「関数の中では、close の値を読みます。」8 行目を明るくし、h.close にピンクの下線。h の close の枠がピンクになる。
// 3 「返る値は、十七です。」10 行目を明るくし、結果の札に青い 17 が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446])
// 0: h の札 [1044,400,832,190]。
// 1: DESK の札 [1044,170,832,190]、hours の枠 [1336,230,248,110] が紫、矢印 [1442,364,36,32]。
// 2: h の close の枠 [1336,460,248,110] がピンク。
// 3: 結果の札 [1044,630,832,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  DeskCanvas,
  DeskCode,
  DownArrow,
  Slot,
  blue,
  ink,
  pink,
  useMotionTime,
  violet,
} from "./desk-parts";

export default function DeskCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.2, 0.8, 0.8]);
  const param = progress(0);
  const give = progress(1, 0, 0.3);
  const filled = progress(1, 0.3, 0.6);
  const read = progress(2, 0, 0.3);
  const result = progress(3);
  return (
    <DeskCanvas>
      <DeskCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [9] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [9] },
        ]}
        underlines={[
          { line: 6, text: "DeskHours", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 9, text: "DESK.hours", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 7, text: "h.close", color: pink, from: beats[2].start, to: beats[3].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="DESK" />
      <Slot index={0} y={170} name="place" value={'"中央"'} valueColor={blue} />
      <Slot
        index={1}
        y={170}
        name="hours"
        lines={["open: 9", "close: 17"]}
        valueColor={blue}
        frame={give > 0 ? violet : undefined}
      />
      <Slot index={2} y={170} name="staff" value="2" valueColor={blue} />
      <CardFrame y={400} color={violet} name="h" tail=": DeskHours" opacity={param} />
      <g opacity={1 - filled}>
        <Slot index={0} y={400} name="open" value="number" opacity={param} />
        <Slot
          index={1}
          y={400}
          name="close"
          value="number"
          frame={read > 0 ? pink : undefined}
          opacity={param}
        />
      </g>
      <g opacity={filled}>
        <Slot index={0} y={400} name="open" value="9" valueColor={blue} />
        <Slot
          index={1}
          y={400}
          name="close"
          value="17"
          valueColor={blue}
          frame={read > 0 ? pink : undefined}
        />
      </g>
      <DownArrow x={1460} y1={366} y2={396} color={violet} progress={give} />
      <CardFrame y={630} color={ink} name="closeAt(DESK.hours)" opacity={result} />
      <Slot index={0} y={630} name="返る値" value="17" valueColor={blue} opacity={result} />
    </DeskCanvas>
  );
}
