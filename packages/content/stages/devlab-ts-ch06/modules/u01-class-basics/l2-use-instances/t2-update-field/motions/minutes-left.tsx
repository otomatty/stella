// 文と動きの対応 (左にコード、右に図)
// 図は場面 2 の終わりの状態 (値 25、帯に 15 分と 10 分) から始まり、帯の下に紫の札「戻り値」と空のマスがある。
// 0 「二回の記録を終えると、合計は 25 分です。」2 行目を明るくする。値 25 のマスをピンクの枠で強調。
// 1 「minutesLeft は、60 からその時点の合計を引きます。」5 行目を明るくし、60 - this.usedMinutes にピンクの下線。帯の残りの部分を紫で塗る。
// 2 「残りは 35 分です。」9 行目を明るくする。戻り値のマスに 35、帯の紫の部分に「35 分」。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 箱 [1040,250,820,210]、値のマス [1400,340,190,90] とその枠 [1388,328,214,114]、帯 [1060,520,780,70] (青 15 分・10 分)、紫の札 [1060,700,250,70]、戻り値のマス [1360,690,200,90]。
// 1: 帯の紫 [1255+130,520,455,70] (x 1385 から 1840)。
// 2: 戻り値のマスに 35、帯の紫の部分に「35 分」。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Band,
  Canvas,
  pink,
  ReturnRow,
  SessionBox,
  sideBandProps,
  useMotionTime,
  ValueCell,
} from "./minutes-parts";

export const lines = [
  "class ReadingSession {",
  "  usedMinutes = 0;",
  "  // useMinutes は前の場面と同じ",
  "  minutesLeft(): number {",
  "    return 60 - this.usedMinutes;",
  "  }",
  "}",
  "// useMinutes(15) と useMinutes(10) のあと",
  "session.minutesLeft();",
];

export default function MinutesLeft({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.8, 1.2]);
  const focusOn = progress(0, 0.2, 0.6);
  const focusOff = progress(1, 0, 0.4);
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
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [8] },
        ]}
        underlines={[
          {
            line: 4,
            text: "60 - this.usedMinutes",
            color: pink,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <SessionBox show={1} />
      <ValueCell show={1} values={[["25", 1]]} focus={focusOn * (1 - focusOff)} />
      <Band
        {...sideBandProps}
        first={1}
        second={1}
        fill={progress(1, 0.3, 0.8)}
        leftText={progress(2, 0.3, 0.7)}
      />
      <ReturnRow show={1} value={progress(2, 0.2, 0.6)} />
    </Canvas>
  );
}
