// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、整理した棚のコード C3 を渡します。」9 行目を書き入れて明るくする。枠と、青の todayShelfCodes の空の配列を出す。
// 1 「渡した C3 は code に入ります。」4 行目を明るくし、code にピンクの下線。図は変えない。
// 2 「record が今日の記録に C3 を足します。」4 行目のまま、todayShelfCodes に青の下線。青の配列に "C3" が入る。
// 3 「印刷するときに forPrint を呼びます。」10 行目を書き入れて明るくする。図は変えない。
// 4 「forPrint は記録から新しい配列を作ります。」5 行目を明るくし、[...todayShelfCodes] にピンクの下線。
//   枠の外に別の配列の箱が出て、青の "C3" が写る。
// 5 「新しい配列は sheet に入ります。」10 行目を明るくし、sheet に紫の下線。紫の札 sheet が新しい箱に付く。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 枠 [1044,190,832,190]、青の札 [1060,262,380,80]、空の青の箱 [1530,250,158,104]。
// 2: 青の箱に "C3" [1542,266,134,72]。
// 4: 紫の箱 [1530,468,158,104] に "C3" [1542,484,134,72]。
// 5: 紫の札 sheet [1060,480,200,80] と矢印を追加。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { blue, pink, ShelfCanvas, ShelfDiagram, useMotionTime, violet } from "./shelf-copy-parts";

const lines = [
  "function openShelfLog(): ShelfLog {",
  "  const todayShelfCodes: string[] = [];",
  "  return {",
  "    record: (code) => { todayShelfCodes.push(code); },",
  "    forPrint: () => [...todayShelfCodes],",
  "  };",
  "}",
  "const log = openShelfLog();",
  "",
  "",
];

export default function ShelfCopyBuild({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.5, 0.8, 0.5, 1.2, 0.8]);
  return (
    <ShelfCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: -0.3, lines: [8] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [9] },
          { at: beats[4].start, lines: [4] },
          { at: beats[5].start, lines: [9] },
        ]}
        swaps={[
          { line: 8, to: 'log.record("C3");', at: beats[0].start + 0.2 },
          { line: 9, to: "const sheet = log.forPrint();", at: beats[3].start + 0.2 },
        ]}
        underlines={[
          { line: 3, text: "code", color: pink, from: beats[1].start, to: beats[2].start },
          {
            line: 3,
            text: "todayShelfCodes",
            color: blue,
            from: beats[2].start,
            to: beats[3].start,
          },
          {
            line: 4,
            text: "[...todayShelfCodes]",
            color: pink,
            from: beats[4].start,
            to: beats[5].start,
          },
          { line: 9, text: "sheet", color: violet, from: beats[5].start },
        ]}
      />
      <ShelfDiagram
        frame={progress(0, 0.2, 0.7)}
        blueChip={progress(2, 0.2, 0.7)}
        boxB={progress(4, 0, 0.3)}
        copy={progress(4, 0.3, 1.0)}
        cardB={progress(5)}
        arrowB={progress(5, 0.2, 0.6)}
      />
    </ShelfCanvas>
  );
}
