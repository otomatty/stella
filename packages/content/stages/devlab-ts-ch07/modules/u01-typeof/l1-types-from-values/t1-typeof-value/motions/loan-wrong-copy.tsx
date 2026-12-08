// 文と動きの対応 (左にコード、右に値の札と型の札。値のパネルが上、型のパネルが下)
// 0 「定数には、日数と回数の項目があります。」1 行目を明るくし、LOAN_RULE に青の下線。青の値のパネルに札 2 つ。
// 1 「型は、同じ項目を手で書き写しました。」2 行目を明るくする。すみれ色の型のパネルに札 2 つ。
// 2 「定数に、罰金の項目を足しました。」1 行目を fine を足した形に書き換える。値のパネルに fine の札がピンクで増える。
// 3 「型は書き写したままなので、罰金の札がありません。」2 行目を明るくする。型のパネルの 3 つ目にピンクの破線の跡。
// 4 「罰金を読む行は、コンパイルエラーになります。」4 行目を rule.fine に書き換えて明るくする。間にピンクの札「コンパイルエラー」。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,236]、1 行 39px)
// 0: 値のパネル [1044,200,832,170] に札 2 つ。
// 1: 型のパネル [1044,520,832,170] に札 2 つ。
// 2: fine の札 [1600,262,250,60] がピンク。
// 3: 型の 3 つ目 [1600,582,250,60] がピンクの破線。
// 4: 札 [1204,430,512,52]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Banner,
  Canvas,
  blue,
  bottomY,
  Panel,
  pink,
  Tag,
  topY,
  useMotionTime,
  violet,
} from "./loan-parts";

const lines = [
  "const LOAN_RULE = { days: 14, renewals: 1 };",
  "type LoanRule = { days: number; renewals: number };",
  "function showFine(rule: LoanRule) {",
  "  return 0;",
  "}",
];

export default function LoanWrongCopy({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.2, 1.2, 1.2, 1.2]);
  const values = progress(0, 0.3, 0.8);
  const types = progress(1, 0.3, 0.8);
  const fine = progress(2, 0.3, 0.8);
  const gap = progress(3, 0.3, 0.8);
  const broken = progress(4, 0.3, 0.7);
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
          { at: beats[2].start, lines: [0] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [2, 3] },
        ]}
        swaps={[
          {
            line: 0,
            to: "const LOAN_RULE = { days: 14, renewals: 1, fine: 0 };",
            at: beats[2].start + 0.2,
          },
          { line: 3, to: "  return rule.fine;", at: beats[4].start + 0.2 },
        ]}
        underlines={[
          { line: 0, text: "LOAN_RULE", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "LoanRule", color: violet, from: beats[1].start, to: beats[2].start },
        ]}
      />
      <Panel top={topY} title="値 LOAN_RULE" color={blue} opacity={values} />
      <Tag col={0} top={topY} kind="value" text="days: 14" opacity={values} />
      <Tag col={1} top={topY} kind="value" text="renewals: 1" opacity={values} />
      <Tag col={2} top={topY} kind="value" text="fine: 0" opacity={fine} hot={1} />
      <Panel top={bottomY} title="型 LoanRule" color={violet} opacity={types} />
      <Tag col={0} top={bottomY} kind="type" text="days: number" opacity={types} />
      <Tag col={1} top={bottomY} kind="type" text="renewals: number" opacity={types} />
      <Tag col={2} top={bottomY} kind="type" text="fine  ✕" opacity={gap} ghost />
      <Banner text="コンパイルエラー" color={pink} opacity={broken} />
    </Canvas>
  );
}
