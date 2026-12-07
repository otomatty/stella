// 文と動きの対応 (左にコード、右に値の札と型の札。前の場面の終わりの状態から始める)
// 0 「表示すると、罰金の値は 0 です。」6 行目を明るくし、値のパネルの fine の札がピンクになる。
// 1 「定数を直せば、型も一緒に変わります。」1 行目を明るくする。間にすみれ色の札「3 つと 3 つ」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,230,976,320]、1 行 39px)
// 0: fine の札 [1600,262,250,60] がピンク。
// 1: 札 [1204,430,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  Canvas,
  blue,
  bottomY,
  Panel,
  Tag,
  topY,
  useMotionTime,
  violet,
} from "./loan-parts";

const lines = [
  "const LOAN_RULE = { days: 14, renewals: 1, fine: 0 };",
  "type LoanRule = typeof LOAN_RULE;",
  "function showFine(rule: LoanRule) {",
  "  return rule.fine;",
  "}",
  "console.log(showFine(LOAN_RULE));",
  "// => 0",
];

export default function LoanCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.2]);
  const hot = progress(0, 0.3, 0.8);
  const same = progress(1, 0.2, 0.7);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={230}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5, 6] },
          { at: beats[1].start, lines: [0, 1] },
        ]}
      />
      <Panel top={topY} title="値 LOAN_RULE" color={blue} />
      <Tag col={0} top={topY} kind="value" text="days: 14" />
      <Tag col={1} top={topY} kind="value" text="renewals: 1" />
      <Tag col={2} top={topY} kind="value" text="fine: 0" hot={hot} />
      <Panel top={bottomY} title="型 LoanRule" color={violet} />
      <Tag col={0} top={bottomY} kind="type" text="days: number" />
      <Tag col={1} top={bottomY} kind="type" text="renewals: number" />
      <Tag col={2} top={bottomY} kind="type" text="fine: number" />
      <Banner text="3 つと 3 つ" color={violet} opacity={same} />
    </Canvas>
  );
}
