// 文と動きの対応 (左にコード、右に図と表示)
// 0 「同じ貸出記録で、引数への代入を試します。」4 行目 `const record = ...` を明るくし、record に青の下線。
//   図に record の札・カード (2)・青の矢印を出す。
// 1 「呼ばれた直後の loan は同じ記録を指します。」1 行目を明るくし、loan に紫の下線。図に loan の札と同じカードへの紫の矢印。
// 2 「引数だけが残り 1 回の別の記録を指します。」2 行目を明るくし、2 行目の loan に紫の下線。
//   2 枚目のカード (1) が出て、紫の矢印だけがそちらへ移る。青の矢印は元のカードのまま。
// 3 「呼び出し元が読むのは、残り 2 回の元の記録です。」6 行目を明るくする。青の矢印と元のカードをピンクで強調し、
//   loan の札・矢印・2 枚目のカードを薄める。表示に 2 を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,340,976,329]、1 行 39px)
// 0: record [1045,290,250,92]、カード [1260,450,460,140]、表示の枠 [1040,690,180,140]。
// 1: 0 に loan [1675,290,190,92] を追加。
// 2: 1 に 2 枚目のカード [1260,690,460,140] を追加。loan の矢印の先が [1722,760] へ。
// 3: 元のカードの枠 [1252,442,476,156]。loan・2 枚目のカードは不透明度 0.25。表示に 2。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  codePane,
  Diagram,
  DisplayBox,
  firstCard,
  LoanCard,
  NameCard,
  Pointer,
  secondCard,
  useBeatProgress,
  useSeconds,
  violet,
} from "./loan-parts";

const lines = [
  "function useRenewal(loan: { renewalsLeft: number }): void {",
  "  loan = { renewalsLeft: 1 };",
  "}",
  "const record = { renewalsLeft: 2 };",
  "useRenewal(record);",
  "console.log(record.renewalsLeft);",
];

export default function LoanReassign({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const focus = progress(3);
  const fade = 1 - 0.75 * progress(3, 0.6);
  return (
    <Diagram>
      <CodePane
        lines={lines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [5] },
        ]}
        underlines={[
          { line: 3, text: "record", color: blue, from: beats[0].start },
          { line: 0, text: "loan", color: violet, from: beats[1].start },
          { line: 1, text: "loan", color: violet, from: beats[2].start },
        ]}
      />
      <DisplayBox value={2} show={progress(3, 0.4, 0.3)} />
      <Pointer name="record" draw={progress(0, 0.45, 0.15)} highlight={focus} />
      <Pointer
        name="loan"
        draw={progress(1, 0.45, 0.15)}
        move={progress(2, 0.7, 0.25)}
        opacity={fade}
      />
      <NameCard name="record" show={progress(0)} />
      <NameCard name="loan" show={progress(1)} opacity={fade} />
      <LoanCard position={firstCard} value={2} show={progress(0)} highlight={focus} />
      <LoanCard position={secondCard} value={1} show={progress(2)} opacity={fade} />
    </Diagram>
  );
}
