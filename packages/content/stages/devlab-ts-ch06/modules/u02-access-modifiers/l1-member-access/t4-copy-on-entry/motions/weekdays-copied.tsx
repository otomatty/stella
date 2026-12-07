// 文と動きの対応 (左にコード、右に図)
// 場面の最初から、図は場面 2 の最初の状態 (青の札 weekdays → 配列 ["月"])。
// 0 「コードでも、受け取った配列の写しを作ります。」4 行目を明るくし、
//   `this.closedWeekdays = weekdays;` を `this.closedWeekdays = [...weekdays];` に書き換える。図は変えない。
// 1 「スプレッド構文で、月曜日を別の配列に入れます。」4 行目の [...weekdays] にピンクの下線。
//   元の配列の下に、もう 1 つの配列 ["月"] が出る。
// 2 「そのコピーを、休室曜日として保存します。」4 行目の this.closedWeekdays に紫の下線。
//   紫の札 closedWeekdays から、新しい配列へ紫の矢印。
// 3 「下書きに水曜日を足します。」9 行目を明るくし、weekdays に青の下線。青の札の配列だけ ["月", "水"] になる。
// 4 「確定した休室曜日は、月曜日のままです。」4 行目を明るくする。紫の札の配列 ["月"] をピンクの枠で強調し、横に緑の○。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,407]、1 行 39px)
// 開始時: 青の札 [1320,200,270,64]、配列 A [1230,345,450,130]。
// 1: 配列 B [1230,585,450,130]、マス "月" [1294,605,150,90]。
// 2: 紫の札 [1275,800,360,64]、紫の矢印 ([1455,794] から [1455,727])。
// 3: 配列 A にマス "水" [1464,365,150,90]。
// 4: 配列 B の枠 [1218,573,474,154]、緑の○ [1719,624,52,52] (中心 [1745,650])。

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

const copyLine = "    this.closedWeekdays = [...weekdays];";

export default function WeekdaysCopied({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.5, 1.5, 1.2, 1.5]);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[3].start, lines: [8] },
          { at: beats[4].start, lines: [3] },
        ]}
        swaps={[{ line: 3, to: copyLine, at: beats[0].start + 0.2 }]}
        underlines={[
          { line: 3, text: "[...weekdays]", color: pink, from: beats[1].start, to: beats[2].start },
          {
            line: 3,
            text: "this.closedWeekdays",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 8, text: "weekdays", color: blue, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <WeekdaysDiagram
        target="b"
        arrayB={progress(1, 0.3, 1.0)}
        violetShow={progress(2, 0.2, 0.9)}
        secondA={progress(3, 0.4, 0.9)}
        frameB={progress(4, 0.2, 0.7)}
        check={progress(4, 0.7, 1.2)}
      />
    </Canvas>
  );
}
