// 文と動きの対応 (左にコード、右に図)
// 0 「整理した棚は C3 です。」2 行目を明るくする。枠と青の todayShelfCodes の配列 "C3" を出す。
// 1 「印刷用には、同じ要素を持つ別の配列を受け取ります。」3 行目を明るくし、枠の外に紫の sheet の配列 "C3" を出す。
// 2 「印刷用の配列にだけ控えを追加します。」4 行目を書き入れて明るくし、紫の配列に "控え" を足す。青は "C3" のまま。
// 3 「読み直した記録にも C3 だけが入っています。」5 行目を書き入れて明るくし、灰の recorded の配列 "C3" を出す。青の配列をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,290,976,371]、1 行 45px)
// 0: 枠 [1044,190,832,190]、青の札 [1060,262,380,80]、青の箱 [1530,250,158,104]。
// 1: 紫の札 [1060,480,200,80]、紫の箱 [1530,468,158,104]。
// 2: 紫の箱 [1530,468,337,104] に "控え" [1696,484,169,72]。
// 3: 灰の札 [1060,700,260,80]、灰の箱 [1530,688,158,104]、青の箱の枠 [1520,240,178,124]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ShelfCanvas, ShelfDiagram, useMotionTime } from "./shelf-copy-parts";

const lines = [
  "const log = openShelfLog();",
  'log.record("C3");',
  "const sheet = log.forPrint();",
  "",
  "",
  'console.log(sheet.join(","));',
  'console.log(recorded.join(","));',
];

export default function ShelfCopyTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.9, 0.9, 0.9, 1.2]);
  return (
    <ShelfCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={290}
        width={976}
        time={time}
        lit={[
          { at: -0.3, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
        ]}
        swaps={[
          { line: 3, to: 'sheet.push("控え");', at: beats[2].start + 0.2 },
          { line: 4, to: "const recorded = log.forPrint();", at: beats[3].start + 0.2 },
        ]}
      />
      <ShelfDiagram
        frame={progress(0, 0.1, 0.6)}
        boxB={progress(1, 0.1, 0.5)}
        cardB={progress(1, 0.1, 0.5)}
        arrowB={progress(1, 0.2, 0.6)}
        copy={1}
        second={progress(2, 0.2, 0.8)}
        recorded={progress(3, 0, 0.4)}
        recordedChip={progress(3, 0.3, 0.7)}
        blueFocus={progress(3, 0.7, 1.0)}
      />
    </ShelfCanvas>
  );
}
