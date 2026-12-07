// 文と動きの対応 (左にコード、右に図)
// 0 「受け取る処理は呼び出し元の stamp です。」7 行目を明るくし、stamp に紫の下線。紫の stamp の箱を強調する。
// 1 「一回目の day は 3 です。」2 行目を明るくする。3 のマスをピンクの枠で囲み、day の欄に 3 を出す。
// 2 「一回目には貸出3日が返ります。」3 行目を明るくする。stamp から「貸出3日」が出て lines に入る。
// 3 「二回目の day は 7 です。」2 行目を明るくする。ピンクの枠が 7 のマスへ移り、day の欄が 7 になる。
// 4 「二回目には貸出7日が返ります。」3 行目を明るくする。「貸出7日」が lines の 2 つ目に入る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,296,976,368]、1 行 39px)
// 図の初めは days (3、7)・空の day の欄・stamp の箱・空の lines。
// 0: stamp の箱 [1184,384,272,108] を囲む。
// 1: 枠 [1255,83,134,90]、day の欄 3 [1250,232,140,96]。
// 2: 印字 [1262,682,190,72]。
// 3: 枠 [1395,83,134,90]、day の欄 7。
// 4: 印字 2 つ目 [1470,682,190,72]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  SlipsCanvas,
  SlipsCode,
  SlipsDiagram,
  traceLines,
  useMotionTime,
  violet,
} from "./slips-parts";

export default function SlipsTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.9, 0.7, 0.9]);
  return (
    <SlipsCanvas>
      <SlipsCode
        time={time}
        lines={traceLines}
        lit={[
          { at: beats[0].start, lines: [7] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [3] },
        ]}
        underlines={[
          { line: 7, text: "stamp", color: violet, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <SlipsDiagram
        dayRow={1}
        stampRing={progress(0) * (1 - progress(1, 0, 0.2))}
        frame={progress(1)}
        frameAt={progress(3, 0, 0.5)}
        dayThree={progress(1, 0.1, 0.4) * (1 - progress(3, 0.2, 0.5))}
        daySeven={progress(3, 0.2, 0.5)}
        first={progress(2, 0, 0.9)}
        second={progress(4, 0, 0.9)}
      />
    </SlipsCanvas>
  );
}
