// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、点検記録は配列 auditRows です。」2 行目を明るくし、auditRows に青の下線。
//   図に青の見出し auditRows、配列の枠、青の矢印、行のカード (aisle 3) を出す。
// 1 「まず、配列をコピーして返してみます。」4 行目を明るくし、[...this.auditRows] にピンクの下線。図は変えない。
// 2 「noticeRows は、新しい配列です。」8 行目を明るくし、noticeRows に紫の下線。図に紫の配列の枠と見出し (矢印はまだ無い)。
// 3 「ところが、中の行は、点検記録と同じ行です。」図の紫の配列から同じカードへ紫の矢印。カードをピンクの枠で強調。
// 4 「掲示用の通路番号を 9 に変えます。」9 行目を明るくする。カードの aisle が 3 から 9。
// 5 「点検記録を読み直すと、通路番号も 9 になっています。」10 行目を明るくする。青の矢印をピンクで強調し、aisle 9 の横に赤い ✕。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 青の見出し [1060,230,270,60]、青の配列 [1060,310,108,100]、カード [1500,300,320,130]。
// 2: 紫の配列 [1060,570,108,100]、紫の見出し [1060,690,290,60]。
// 3: 紫の矢印 (紫の配列からカードの下 [1530,440] へ)、カードの枠 [1490,290,340,150]。
// 5: 赤い ✕ [1840,372,36,36] (中心 [1856,392])。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { AuditCanvas, AuditDiagram, blue, pink, useMotionTime, violet } from "./audit-parts";

export const lines = [
  "class ShelfAudit {",
  '  private readonly auditRows = [{ shelf: "B2", aisle: 3 }];',
  "  list(): AuditRow[] {",
  "    return [...this.auditRows];",
  "  }",
  "}",
  "const audit = new ShelfAudit();",
  "const noticeRows = audit.list();",
  "for (const row of noticeRows) row.aisle = 9;",
  "audit.list()[0]?.aisle;",
];

export default function AuditShallowCopy({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 0.8, 1.0, 1.2, 1.2, 1.5]);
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
          { at: -0.3, lines: [1] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [7] },
          { at: beats[3].start, lines: [7] },
          { at: beats[4].start, lines: [8] },
          { at: beats[5].start, lines: [9] },
        ]}
        underlines={[
          { line: 1, text: "auditRows", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 3,
            text: "[...this.auditRows]",
            color: pink,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 7, text: "noticeRows", color: violet, from: beats[2].start, to: beats[4].start },
        ]}
      />
      <AuditDiagram
        blueShow={progress(0, 0.2, 0.7)}
        violetChip={progress(2, 0.2, 0.6)}
        violetArray={progress(2, 0.4, 0.8)}
        violetToCard={progress(3, 0.1, 0.6)}
        cardFrame={progress(3, 0.5, 0.9)}
        aisle={progress(4, 0.4, 0.8)}
        blueGlow={progress(5, 0.1, 0.5)}
        cross={progress(5, 0.5, 0.9)}
      />
    </AuditCanvas>
  );
}
