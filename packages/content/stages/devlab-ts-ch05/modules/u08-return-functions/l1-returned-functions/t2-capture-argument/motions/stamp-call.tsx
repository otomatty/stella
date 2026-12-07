// 文と動きの対応 (左にコード、右に図と表示)
// 0 「西棟用の関数を取り出します。」6 行目を明るくし、west の札と関数をピンクの枠で囲む。
// 1 「west に棚番号の 3 を渡します。」7 行目を書き入れて明るくし、関数の shelfNo の欄をピンクの枠で囲む。
// 2 「3 は返した関数の shelfNo に入ります。」4 行目を明るくし、shelfNo の欄に 3 を入れる。
// 3 「棟の値は外側の wing から読みます。」4 行目のまま。wing の下線を引き、関数から箱への線を強調する。
// 4 「西-3 が棚札の文字列として返ります。」7 行目を明るくし、表示に 西-3 を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,326]、1 行 45px)
// 場面 2 の最後の形 (囲みは無し。枠 [1044,188,832,330]、箱 [1080,290,270,172]、関数 [1440,290,400,172]、
// west の札 [1520,590,240,88]) から始める。
// 0: 札と関数を囲む。
// 1: shelfNo の欄 [1480,365,320,70] を囲む。
// 2: 欄に 3。
// 3: 線 [1360,366,80,20] を強調する。
// 4: 表示 [1080,620,350,260] に 西-3 [1155,702,200,72] を出す。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  printThree,
  StampCanvas,
  StampCode,
  StampDiagram,
  stampLines,
  useMotionTime,
  violet,
} from "./stamp-parts";

export default function StampCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.6, 0.6, 0.7]);
  return (
    <StampCanvas>
      <StampCode
        time={time}
        lines={[...stampLines, ""]}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [4] },
          { at: beats[4].start, lines: [7] },
        ]}
        underlines={[
          { line: 6, text: "west", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "wing", color: blue, from: beats[3].start, to: beats[4].start },
        ]}
        swaps={[{ line: 7, to: printThree, at: beats[1].start }]}
      />
      <StampDiagram
        display
        tagFocus={progress(0) * (1 - progress(1))}
        fieldFocus={progress(1) * (1 - progress(2))}
        fieldThree={progress(2, 0, 0.4)}
        linkFocus={progress(3) * (1 - progress(4))}
        firstShown={progress(4, 0.1, 0.5)}
      />
    </StampCanvas>
  );
}
