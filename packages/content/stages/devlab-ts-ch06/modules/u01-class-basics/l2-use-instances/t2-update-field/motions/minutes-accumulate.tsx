// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、使った分数を usedMinutes に覚えます。」2 行目を明るくし、usedMinutes に青の下線。
//   図に session の箱、青の札 usedMinutes、値のマス 0、空の 60 分の帯を出す。
// 1 「最初の呼び出しで 15 を渡します。」8 行目を明るくし、15 にピンクの下線。図は変えない。
// 2 「受け取った分数を、今の合計に足します。」4 行目を明るくし、+= minutes にピンクの下線。値が 0 から 15、帯に青のブロック 15。
// 3 「同じ session に、次の 10 を渡します。」9 行目を明るくし、10 にピンクの下線。図は変えない。
// 4 「先の 15 が残っているので、合計は 25 になります。」4 行目を明るくし、+= minutes に下線。値が 15 から 25、帯に青のブロック 10。値のマスをピンクの枠で強調。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 箱 [1040,250,820,210]、青の札 [1068,335,270,70]、値のマス [1400,340,190,90]、帯 [1060,520,780,70]。
// 2: 青のブロック 15 分 [1060,520,195,70]。
// 4: 青のブロック 10 分 [1255,520,130,70]、値のマスの枠 [1388,328,214,114]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Band,
  blue,
  Canvas,
  pink,
  SessionBox,
  sideBandProps,
  useMotionTime,
  ValueCell,
} from "./minutes-parts";

export const lines = [
  "class ReadingSession {",
  "  usedMinutes = 0;",
  "  useMinutes(minutes: number): void {",
  "    this.usedMinutes += minutes;",
  "  }",
  "}",
  "const session = new ReadingSession();",
  "session.useMinutes(15);",
  "session.useMinutes(10);",
];

export default function MinutesAccumulate({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.0, 1.5, 1.0, 1.8]);
  const open = progress(0, 0.2, 0.7);
  const to15 = progress(2, 0.3, 0.8);
  const to25 = progress(4, 0.3, 0.8);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [8] },
          { at: beats[4].start, lines: [3] },
        ]}
        underlines={[
          { line: 1, text: "usedMinutes", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 7, text: "15", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "+= minutes", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 8, text: "10", color: pink, from: beats[3].start, to: beats[4].start },
          { line: 3, text: "+= minutes", color: pink, from: beats[4].start },
        ]}
      />
      <SessionBox show={open} />
      <ValueCell
        show={open}
        values={[
          ["0", 1 - to15],
          ["15", to15 * (1 - to25)],
          ["25", to25],
        ]}
        focus={progress(4, 0.5, 0.9)}
      />
      <Band {...sideBandProps} show={open} first={to15} second={to25} />
    </Canvas>
  );
}
