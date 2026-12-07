// 文と動きの対応 (左にコード、右に図と表示)
// 図は、record の札・カード (2)・青の矢印から始める。
// 0 「窓口から、残り 2 回の貸出記録を渡します。」5 行目 `useRenewal(record);` を明るくし、record に青の下線。
//   図に loan の札を出し、同じカードへ紫の矢印を引く (loan に紫の下線)。
// 1 「今度は残り回数の欄から 1 を引きます。」2 行目を明るくする。欄をピンクの枠で囲み、値が 2 から 1 に替わる。
// 2 「書き戻した先は、窓口と共有する記録です。」2 行目のまま。青と紫の 2 本の矢印をピンクで強調する。
// 3 「呼び出し元から残り 1 回を読めます。」6 行目を明るくする。青の矢印を強調し、表示に 1 を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,340,976,329]、1 行 39px)
// 0: record [1045,290,250,92]、loan [1675,290,190,92]、カード [1260,450,460,140]。表示の枠 [1040,690,180,140]。
// 1: 欄の枠 [1276,478,428,84] を追加。値が 1。
// 2: 青と紫の矢印の強調。
// 3: 青の矢印の強調。表示に 1。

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
  useBeatProgress,
  useSeconds,
  violet,
} from "./loan-parts";

const lines = [
  "function useRenewal(loan: { renewalsLeft: number }): void {",
  "  loan.renewalsLeft -= 1;",
  "}",
  "const record = { renewalsLeft: 2 };",
  "useRenewal(record);",
  "console.log(record.renewalsLeft);",
];

export default function LoanRead({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const both = progress(2) * (1 - progress(3, 0.4));
  const blueFocus = Math.max(both, progress(3));
  return (
    <Diagram>
      <CodePane
        lines={lines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [5] },
        ]}
        underlines={[
          { line: 4, text: "record", color: blue, from: beats[0].start },
          { line: 0, text: "loan", color: violet, from: beats[0].start },
        ]}
      />
      <DisplayBox value={1} show={progress(3, 0.4, 0.3)} />
      <Pointer name="record" draw={1} highlight={blueFocus} />
      <Pointer name="loan" draw={progress(0, 0.45, 0.15)} highlight={both} />
      <NameCard name="record" show={1} />
      <NameCard name="loan" show={progress(0)} />
      <LoanCard
        position={firstCard}
        value={2}
        nextValue={1}
        swap={progress(1, 0.5, 0.15)}
        show={1}
        fieldFrame={progress(1)}
      />
    </Diagram>
  );
}
