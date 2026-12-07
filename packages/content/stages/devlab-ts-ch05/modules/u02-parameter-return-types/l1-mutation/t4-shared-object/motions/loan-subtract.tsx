// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、貸出記録はオブジェクト record です。」4 行目 `const record = ...` を明るくし、青の下線を record に引く。
//   図に record の札・カード (renewalsLeft 2)・青の矢印を出す。
// 1 「呼び出しでは record を渡します。」5 行目 `useRenewal(record);` を明るくし、青の下線を record に引く。図に loan の札を出す (矢印はまだ無い)。
// 2 「loan も同じ貸出記録を指します。」1 行目を明るくし、loan に紫の下線。loan の札から同じカードへ紫の矢印が届く。
// 3 「残り回数の欄から、今回使った 1 を引きます。」2 行目を明るくする。欄をピンクの枠で囲み、値の横に「− 1」を出す。
// 4 「引いた結果を、同じ欄に書き戻します。」2 行目のまま。「− 1」が消え、値が 2 から 1 に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,340,976,290]、1 行 39px)
// 0: record [1045,290,250,92]、カード [1260,450,460,140]。
// 1: 0 に loan [1675,290,190,92] を追加。
// 2: 1 に loan の矢印を追加。
// 3: 2 に欄の枠 [1276,478,428,84]、「− 1」[1744,500,100,48] を追加。
// 4: 「− 1」が消え、値が 1。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  codePane,
  Diagram,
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
];

export default function LoanSubtract({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  const first = progress(0);
  const second = progress(1);
  const minus = progress(3) * (1 - progress(4, 0.3));
  return (
    <Diagram>
      <CodePane
        lines={lines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [0] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[
          { line: 3, text: "record", color: blue, from: beats[0].start },
          { line: 4, text: "record", color: blue, from: beats[1].start },
          { line: 0, text: "loan", color: violet, from: beats[2].start },
        ]}
      />
      <Pointer name="record" draw={progress(0, 0.45, 0.15)} />
      <Pointer name="loan" draw={progress(2, 0.45, 0.15)} />
      <NameCard name="record" show={first} />
      <NameCard name="loan" show={second} />
      <LoanCard
        position={firstCard}
        value={2}
        nextValue={1}
        swap={progress(4, 0.5, 0.15)}
        show={first}
        fieldFrame={progress(3)}
        minus={minus}
      />
    </Diagram>
  );
}
