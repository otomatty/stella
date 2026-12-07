// 文と動きの対応 (左にコード、右に図と表示)
// 0 「印字は足した順のまま返ります。」7 行目を明るくする。表示に ["貸出3日", "貸出7日"] を出す。
// 1 「空の配列なら stamp を一度も呼びません。」8 行目を明るくする。days のマス・lines の中身・day の欄が消えて空になり、stamp の箱が薄くなる。
// 2 「空のままの lines が返ります。」5 行目を明るくする。空の lines の箱を強調し、表示に [] を足す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,296,976,368]、1 行 39px)
// 場面 5 の最後の形 (lines に 2 つの印字) から始める。
// 0: 表示 [1250,812,620,120] の 1 行目。
// 1: days のマス・lines の中身・day の欄が空。stamp の箱 [1190,390,260,96] は薄い。
// 2: lines の箱 [1244,664,632,108] を囲む。表示の 2 行目に [] を足す。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { emptyLines, SlipsCanvas, SlipsCode, SlipsDiagram, useMotionTime } from "./slips-parts";

export default function SlipsEmpty({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.8, 0.7]);
  const gone = progress(1, 0.1, 0.6);
  return (
    <SlipsCanvas>
      <SlipsCode
        time={time}
        lines={emptyLines}
        lit={[
          { at: beats[0].start, lines: [7] },
          { at: beats[1].start, lines: [8] },
          { at: beats[2].start, lines: [5] },
        ]}
      />
      <SlipsDiagram
        cells={1 - gone}
        cellsLabel={1}
        frame={1 - gone}
        frameAt={1}
        daySeven={1 - gone}
        stampFade={1 - 0.7 * gone}
        first={1}
        second={1}
        itemsFade={1 - gone}
        linesRing={progress(2)}
        display={progress(0)}
        displayFirst={progress(0)}
        displaySecond={progress(2, 0.15, 0.5)}
      />
    </SlipsCanvas>
  );
}
