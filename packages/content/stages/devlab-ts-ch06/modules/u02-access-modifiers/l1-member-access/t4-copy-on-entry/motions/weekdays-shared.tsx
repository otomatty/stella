// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、下書きは配列 weekdays です。」7 行目を明るくし、weekdays に青の下線。
//   図に青の札 weekdays、配列 ["月"]、青の矢印を出す。
// 1 「まず、受け取った配列をそのままフィールドに入れてみます。」4 行目を明るくし、weekdays にピンクの下線。図は変えない。
// 2 「closedWeekdays は、下書きと同じ配列を指します。」8 行目を明るくする。紫の札と、同じ配列への紫の矢印。
//   配列をピンクの枠で強調。
// 3 「下書きに水曜日を足します。」9 行目を明るくし、weekdays に青の下線。配列が ["月", "水"] になる。
// 4 「確定した休室曜日にも、水曜日が入ってしまいました。」4 行目を明るくし、closedWeekdays に紫の下線。
//   紫の矢印をピンクで強調し、紫の札の横に赤い ✕。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,407]、1 行 39px)
// 0: 青の札 [1320,200,270,64]、配列 [1230,345,450,130]、マス "月" [1294,365,150,90]。
// 2: 紫の札 [1275,560,360,64]、紫の矢印 ([1455,554] から [1455,487])、配列の枠 [1218,333,474,154]。
// 3: 0 にマス "水" [1464,365,150,90]。
// 4: 2 に赤い ✕ [1690,592] (中心)。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  codePane,
  lines,
  pink,
  useMotionTime,
  violet,
  WeekdaysDiagram,
} from "./weekdays-parts";

export default function WeekdaysShared({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.5, 1.8, 1.2, 1.5]);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        {...codePane}
        time={time}
        lit={[
          { at: -0.3, lines: [6] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [8] },
          { at: beats[4].start, lines: [3] },
        ]}
        underlines={[
          { line: 6, text: "weekdays", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 3, text: "weekdays", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 8, text: "weekdays", color: blue, from: beats[3].start, to: beats[4].start },
          { line: 3, text: "closedWeekdays", color: violet, from: beats[4].start },
        ]}
      />
      <WeekdaysDiagram
        blueShow={progress(0, 0.2, 0.8)}
        violetShow={progress(2, 0.2, 0.9)}
        frameA={progress(2, 0.9, 1.4) * (1 - progress(3, 0, 0.3))}
        secondA={progress(3, 0.4, 0.9)}
        violetGlow={progress(4, 0.1, 0.6)}
        cross={progress(4, 0.6, 1.1)}
      />
    </Canvas>
  );
}
