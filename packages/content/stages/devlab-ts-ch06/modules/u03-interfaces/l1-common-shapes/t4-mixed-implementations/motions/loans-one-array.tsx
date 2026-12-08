// 文と動きの対応 (左にコード、右に図)
// 0 「配列の要素の型は LoanPolicy です。」1 行目の LoanPolicy[] にピンクの下線。名前の札 policies・型の札 LoanPolicy[]・配列の枠が出る。
// 1 「先頭には、通常貸出の値を入れます。」2 行目の new StandardLoan() に青の下線。青のマス StandardLoan (implements LoanPolicy) がマス 0 に入る。
// 2 「次に、同じ形を持つ短期貸出の値を入れます。」3 行目の new ShortLoan() に紫の下線。紫のマス ShortLoan (implements LoanPolicy) がマス 1 に入る。
// 3 「map で、各要素を一つずつ受け取ります。」5 行目の map にピンクの下線。図は変えない。
// 4 「どちらの要素にも、同じ呼び出し方で貸出日の 3 を渡します。」6 行目の policy.dueDay(3) にピンクの下線。各マスから矢印と札 dueDay(3)、結果は「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,371]、1 行 45px)
// 0: 札 policies [1030,270,190,60]、型の札 [1240,270,290,60]、配列の枠 [1030,390,760,140]、添字 0・1 (中心 x 1234・1575、y 362)。
// 1: 0 に青のマス [1074,410,320,100]。
// 2: 1 に紫のマス [1410,410,330,100]。
// 4: 矢印 ([1234,540] から [1234,610])・([1575,540] から [1575,610])、札 [1070,620,290,60]・[1433,620,290,60]、「?」 [1190〜1240 / 1553〜1603, 700〜780]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  ArrayFrame,
  blue,
  Canvas,
  Cell,
  codeLines,
  codePane,
  easeOut,
  ink,
  japanese,
  NameTag,
  pink,
  TypeTag,
  useMotionTime,
  violet,
} from "./loans-parts";

const left = 1234;
const right = 1575;

function MethodTag({ cx, color, p }: { cx: number; color: string; p: number }) {
  return <TypeTag x={cx - 145} y={620} w={290} color={color} label="dueDay(3)" p={p} />;
}

export default function LoansOneArray({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.5, 1.2, 1.5, 1.5, 1.8]);
  const opening = easeOut(progress(0, 0.2, 0.7));
  const blueIn = easeOut(progress(1, 0.2, 0.7));
  const violetIn = easeOut(progress(2, 0.2, 0.7));
  const call = progress(4, 0.3, 0.8);
  const result = easeOut(progress(4, 0.6, 1.1));
  const index = (x: number, label: string) => (
    <text
      x={x}
      y={364}
      opacity={opening}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily="JetBrains Mono"
      fontSize={30}
      fontWeight={700}
      fill="#6B6B76"
    >
      {label}
    </text>
  );
  return (
    <Canvas>
      <CodePane
        lines={codeLines}
        {...codePane}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [5] },
        ]}
        underlines={[
          { line: 0, text: "LoanPolicy[]", color: pink, from: beats[0].start, to: beats[1].start },
          {
            line: 1,
            text: "new StandardLoan()",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 2,
            text: "new ShortLoan()",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 4, text: "map", color: pink, from: beats[3].start, to: beats[4].start },
          { line: 5, text: "policy.dueDay(3)", color: pink, from: beats[4].start },
        ]}
      />
      <NameTag x={1030} y={270} w={190} color={ink} label="policies" p={opening} />
      <TypeTag x={1240} y={270} w={290} color={blue} label="LoanPolicy[]" p={opening} />
      <ArrayFrame x={1030} y={390} w={760} h={140} p={opening} />
      {index(left, "0")}
      {index(right, "1")}
      <Cell
        x={1074}
        y={410}
        w={320}
        h={100}
        color={blue}
        label="StandardLoan"
        sub="implements LoanPolicy"
        p={blueIn}
      />
      <Cell
        x={1410}
        y={410}
        w={330}
        h={100}
        color={violet}
        label="ShortLoan"
        sub="implements LoanPolicy"
        p={violetIn}
      />
      <Arrow from={[left, 540]} to={[left, 610]} color={blue} p={call} />
      <Arrow from={[right, 540]} to={[right, 610]} color={violet} p={call} />
      <MethodTag cx={left} color={blue} p={call} />
      <MethodTag cx={right} color={violet} p={call} />
      {[left, right].map((cx) => (
        <text
          key={cx}
          x={cx}
          y={745}
          opacity={result}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={japanese}
          fontSize={72}
          fontWeight={700}
          fill={pink}
        >
          ?
        </text>
      ))}
    </Canvas>
  );
}
