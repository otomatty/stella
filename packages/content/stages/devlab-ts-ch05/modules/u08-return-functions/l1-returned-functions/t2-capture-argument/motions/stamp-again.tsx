// 文と動きの対応 (左にコード、右に図と表示)
// 0 「外側の関数を呼ぶと、西棟用の関数が返ります。」6 行目を明るくし、west の札と関数をピンクの枠で囲む。
// 1 「棚番号の 3 を渡すと、西-3 が返ります。」7 行目を明るくし、shelfNo の欄に 3、表示に 西-3 を出す。
// 2 「次の棚番号は 8 です。」8 行目を書き入れて明るくし、shelfNo の欄を 3 から 8 に替える。
// 3 「棟の値は同じ西を使います。」4 行目を明るくし、wing の箱をピンクの枠で囲む (値は "西" のまま)。
// 4 「今度は西-8 が返ります。」8 行目を明るくし、表示に 西-8 を足す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,371]、1 行 45px)
// 場面 5 の最初の形 (shelfNo の欄は空、表示は空) から始める。
// 0: 札 [1520,590,240,88] と関数 [1440,290,400,172] を囲む。
// 1: 欄 [1480,365,320,70] に 3、表示 [1080,620,350,260] に 西-3 [1155,702,200,72]。
// 2: 欄が 8。
// 3: 箱 [1080,290,270,172] を囲む。
// 4: 表示に 西-8 [1155,788,200,72] を足す。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  printEight,
  printThree,
  StampCanvas,
  StampCode,
  StampDiagram,
  stampLines,
  useMotionTime,
} from "./stamp-parts";

export default function StampAgain({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.6, 0.6, 0.6, 0.7]);
  return (
    <StampCanvas>
      <StampCode
        time={time}
        lines={[...stampLines, printThree, ""]}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [8] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [8] },
        ]}
        underlines={[
          { line: 4, text: "wing", color: blue, from: beats[3].start, to: beats[4].start },
        ]}
        swaps={[{ line: 8, to: printEight, at: beats[2].start }]}
      />
      <StampDiagram
        display
        tagFocus={progress(0) * (1 - progress(1))}
        fieldThree={progress(1, 0, 0.4)}
        fieldEight={progress(2, 0.1, 0.6)}
        boxFocus={progress(3) * (1 - progress(4))}
        firstShown={progress(1, 0.1, 0.5)}
        secondShown={progress(4, 0.1, 0.5)}
      />
    </StampCanvas>
  );
}
