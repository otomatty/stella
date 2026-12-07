// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、貸出日の配列が days に入ります。」2 行目を明るくする。days のマス (3、7) を出す。
// 1 「印字を入れる lines は空の配列です。」5 行目を明るくし、lines に青の下線。青の lines の札と空の箱を出す。
// 2 「貸出日を先頭から一つずつ取り出します。」6 行目を明るくする。3 のマスをピンクの枠で囲み、day の欄に 3 を出す。
// 3 「取り出した day で stamp を呼びます。」7 行目を明るくし、stamp に紫の下線。紫の stamp の箱が出て、3 が箱へ入る。
// 4 「戻ってきた印字を配列の末尾に足します。」7 行目のまま。lines に青の下線。箱から「貸出3日」が出て lines の箱に入る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: days のマス [1250,80,280,96]。
// 1: 0 に lines の札 [1060,670,170,96]、箱 [1250,670,620,96] を追加。
// 2: 1 に枠 [1255,83,134,90]、day の欄 [1250,232,140,96] を追加。
// 3: 2 に stamp の箱 [1190,390,260,96] を追加。
// 4: 3 に印字 (lines の 1 つ目) [1262,682,190,72] を追加。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  loopLines,
  SlipsCanvas,
  SlipsCode,
  SlipsDiagram,
  useMotionTime,
  violet,
} from "./slips-parts";

export default function SlipsLoop({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.5, 0.9, 0.9]);
  return (
    <SlipsCanvas>
      <SlipsCode
        time={time}
        lines={loopLines}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [5] },
          { at: beats[2].start, lines: [6] },
          { at: beats[3].start, lines: [7] },
          { at: beats[4].start, lines: [7] },
        ]}
        underlines={[
          { line: 5, text: "lines", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 7, text: "stamp", color: violet, from: beats[3].start, to: beats[4].start },
          { line: 7, text: "lines", color: blue, from: beats[4].start },
        ]}
      />
      <SlipsDiagram
        cells={progress(0)}
        lines={progress(1)}
        frame={progress(2)}
        dayRow={progress(2, 0.1, 0.45)}
        dayThree={progress(2, 0.1, 0.45)}
        stamp={progress(3)}
        token={progress(3, 0.3, 0.9)}
        first={progress(4, 0, 0.9)}
      />
    </SlipsCanvas>
  );
}
