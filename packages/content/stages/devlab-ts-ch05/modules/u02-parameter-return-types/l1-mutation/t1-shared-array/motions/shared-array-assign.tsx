// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、seats が 5 の配列を指しています。」4 行目 `const seats = [5];` を明るくし、
//   青の下線を seats に引く。図に seats の札・[5]・青の矢印を出す。
// 1 「呼び出すと、takenSeats も同じ配列を指します。」5 行目を明るくし、続けて 1 行目の takenSeats を
//   明るくして紫の下線を引く。図に takenSeats の札を出し、同じ箱へ紫の矢印を引く。
// 2 「代入の行で、takenSeats は新しい配列を指します。」2 行目を明るくし、2 行目の takenSeats に紫の下線。
//   図に [12] の箱を出し、紫の矢印の先を新しい箱へつなぎ替える。
// 3 「seats が指す配列は、5 のままです。」4 行目と、図の青の矢印・[5] をピンクの枠で囲む。
//   takenSeats の札・矢印・[12] を 0.2 に薄める。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,340,976,281]、1 行 45px)
// 0: seats [1060,290,260,92]、[5] [1230,560,300,130]。
// 1: 0 に takenSeats [1520,290,340,92] を追加。
// 2: 1 に [12] [1580,640,300,130] を追加。
// 3: 2 に [5] の枠 [1222,552,316,146] を追加。takenSeats・[12] は不透明度 0.2。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  ArrayBox,
  blue,
  codeLines,
  codePane,
  Diagram,
  NameCard,
  newArray,
  newArrayTarget,
  Pointer,
  seatsTarget,
  sharedArray,
  takenSeatsTarget,
  useBeatProgress,
  useSeconds,
  violet,
} from "./shared-array-parts";

export default function SharedArrayAssign({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const opening = progress(0);
  const call = progress(1);
  const reassign = progress(2, 0.72, 0.22);
  const seatsFocus = progress(3);
  const functionOpacity = 1 - 0.8 * progress(3, 0.6);
  const callMid = beats[1].start + (beats[1].end - beats[1].start) * 0.5;
  // 矢印の先をいったん上げ、元の箱の右端を通り越してから新しい箱へ下ろす。
  const reassignedTarget = {
    x: takenSeatsTarget.x + (newArrayTarget.x - takenSeatsTarget.x) * reassign,
    y:
      takenSeatsTarget.y +
      (newArrayTarget.y - takenSeatsTarget.y) * reassign -
      95 * Math.sin(Math.PI * reassign),
  };

  return (
    <Diagram>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: callMid, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [3] },
        ]}
        underlines={[
          { line: 3, text: "seats", color: blue, from: beats[0].start },
          { line: 4, text: "seats", color: blue, from: beats[1].start },
          { line: 0, text: "takenSeats", color: violet, from: callMid },
          { line: 1, text: "takenSeats", color: violet, from: beats[2].start },
        ]}
      />
      <Pointer
        name="seats"
        target={seatsTarget}
        draw={progress(0, 0.45, 0.15)}
        highlight={seatsFocus}
      />
      <Pointer
        name="takenSeats"
        target={reassignedTarget}
        draw={progress(1, 0.45, 0.15)}
        opacity={functionOpacity}
      />
      <NameCard name="seats" show={opening} />
      <NameCard name="takenSeats" show={call} opacity={functionOpacity} />
      <ArrayBox position={sharedArray} value="[5]" show={opening} highlight={seatsFocus} />
      <ArrayBox position={newArray} value="[12]" show={progress(2)} opacity={functionOpacity} />
    </Diagram>
  );
}
