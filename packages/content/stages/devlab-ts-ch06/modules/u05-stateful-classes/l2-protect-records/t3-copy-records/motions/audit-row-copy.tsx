// 文と動きの対応 (左にコード、右に図)
// 場面の最初から、図は場面 2 の最初の状態 (青の見出し・配列・矢印・カード aisle 3)。
// 0 「コードでも、行ごとに写しを作ります。」4 行目を明るくし、`return [...this.auditRows];` を
//   `return this.auditRows.map((row) => ({ ...row }));` に書き換える。図は変えない。
// 1 「map は、記録を一行ずつ row に渡します。」4 行目の (row) に下線。青の矢印の先のカードをピンクの枠で強調。
// 2 「スプレッド構文で、その行のコピーを作ります。」4 行目の { ...row } に下線。元のカードの下に、
//   紫の点線の枠のカードの写し (aisle 3) が出る。
// 3 「map は、行のコピーを新しい配列に入れます。」8 行目を明るくし、noticeRows に紫の下線。
//   紫の配列の枠と見出しが出て、写しへ紫の矢印。
// 4 「掲示用の通路番号を 9 に変えます。」9 行目を明るくする。写しの aisle が 3 から 9。
// 5 「点検記録を読み直すと、通路番号は 3 のままです。」10 行目を明るくする。元のカードの aisle 3 の横に緑の○ (チェック)。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 1: カード [1500,300,320,130]、枠 [1490,290,340,150]。
// 2: 写しのカード [1500,555,320,130]。
// 3: 紫の配列 [1060,570,108,100]、紫の見出し [1060,690,290,60]、紫の矢印 ([1162,620] から [1492,620])。
// 5: 緑の○ [1830,366,52,52] (中心 [1856,392])。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AuditCanvas, AuditDiagram, pink, useMotionTime, violet } from "./audit-parts";
import { lines } from "./audit-shallow-copy";

const mapLine = "    return this.auditRows.map((row) => ({ ...row }));";

export default function AuditRowCopy({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.2, 1.2, 1.5, 1.2, 1.5]);
  return (
    <AuditCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={257}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [7] },
          { at: beats[4].start, lines: [8] },
          { at: beats[5].start, lines: [9] },
        ]}
        swaps={[{ line: 3, to: mapLine, at: beats[0].start + 0.2 }]}
        underlines={[
          { line: 3, text: "(row)", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "{ ...row }", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 7, text: "noticeRows", color: violet, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <AuditDiagram
        cardFrame={progress(1, 0.3, 0.7) * (1 - progress(2, 0, 0.3))}
        copyShow={progress(2, 0.4, 0.9)}
        violetChip={progress(3, 0.1, 0.5)}
        violetArray={progress(3, 0.2, 0.6)}
        violetToCopy={progress(3, 0.6, 1.0)}
        copyAisle={progress(4, 0.4, 0.8)}
        check={progress(5, 0.5, 0.9)}
      />
    </AuditCanvas>
  );
}
