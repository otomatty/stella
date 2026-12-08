// 文と動きの対応 (左にコード、右に値の札と型の札。前の場面の終わりの状態から始める)
// 0 「コードでは、貸出の決まりは定数 LOAN_RULE です。」1 行目を明るくし、LOAN_RULE に青の下線。値のパネルに札 3 つ、型のパネルに札 2 つとピンクの破線の跡。
// 1 「型は、手で書かずに、typeof の右に定数を書きます。」2 行目を typeof LOAN_RULE に書き換え、すみれ色の下線。
// 2 「typeof を書くと、定数から型が作られます。」値のパネルから型のパネルへ、すみれ色の矢印と札「typeof」。
// 3 「罰金の札も、型に増えました。」型のパネルの 3 つ目の破線の跡が、すみれ色の札 fine: number に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,236]、1 行 39px)
// 0: 値のパネル [1044,200,832,170]、型のパネル [1044,520,832,170]。
// 2: 矢印 [1432,380,56,120]、札 [1500,418,190,52]。
// 3: 型の 3 つ目 [1600,582,250,60]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  blue,
  bottomY,
  Panel,
  Tag,
  topY,
  TypeofArrow,
  useMotionTime,
  violet,
} from "./loan-parts";

const lines = [
  "const LOAN_RULE = { days: 14, renewals: 1, fine: 0 };",
  "type LoanRule = { days: number; renewals: number };",
  "function showFine(rule: LoanRule) {",
  "  return rule.fine;",
  "}",
];

export default function LoanTypeof({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.2, 1.2, 1.2]);
  const arrow = progress(2, 0.3, 0.8);
  const filled = progress(3, 0.3, 0.8);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [3] },
        ]}
        swaps={[{ line: 1, to: "type LoanRule = typeof LOAN_RULE;", at: beats[1].start + 0.2 }]}
        underlines={[
          { line: 0, text: "LOAN_RULE", color: blue, from: beats[0].start, to: beats[1].start },
          {
            line: 1,
            text: "typeof LOAN_RULE",
            color: violet,
            from: beats[1].start + 0.5,
          },
        ]}
      />
      <Panel top={topY} title="値 LOAN_RULE" color={blue} />
      <Tag col={0} top={topY} kind="value" text="days: 14" />
      <Tag col={1} top={topY} kind="value" text="renewals: 1" />
      <Tag col={2} top={topY} kind="value" text="fine: 0" />
      <Panel top={bottomY} title="型 LoanRule" color={violet} />
      <Tag col={0} top={bottomY} kind="type" text="days: number" />
      <Tag col={1} top={bottomY} kind="type" text="renewals: number" />
      <Tag col={2} top={bottomY} kind="type" text="fine  ✕" opacity={1 - filled} ghost />
      <Tag col={2} top={bottomY} kind="type" text="fine: number" opacity={filled} />
      <TypeofArrow opacity={arrow} />
    </Canvas>
  );
}
