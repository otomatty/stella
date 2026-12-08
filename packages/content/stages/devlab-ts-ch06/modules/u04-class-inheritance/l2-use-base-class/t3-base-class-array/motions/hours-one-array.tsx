// 文と動きの対応 (左にコード、右に図)
// 0 「配列の要素は DeskHours 型として扱います。」1 行目の DeskHours[] にピンクの下線。名前の札 hours・型の札 DeskHours[]・配列の枠が出る。
// 1 「最初に通常の値を入れます。」2 行目の new DeskHours() に青の下線。青のマス DeskHours がマス 0 に入る。
// 2 「次に、継承したクラスの週末の値を入れます。」3 行目の new WeekendHours() に紫の下線。紫のマス (extends DeskHours つき) がマス 1 に入る。
// 3 「map に、各要素で行う処理を渡します。」5 行目の hours.map にピンクの下線。図は変えない。
// 4 「渡した処理で、その要素の closingHour を呼びます。」6 行目の entry.closingHour() にピンクの下線。各マスから矢印と札 closingHour()、結果は「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,371]、1 行 45px)
// 0: 札 hours [1030,270,160,60]、型の札 [1210,270,290,60]、配列の枠 [1030,390,760,140]、添字 0・1 (中心 x 1211・1546、y 362)。
// 1: 0 に青のマス [1076,410,270,100]。
// 2: 1 に紫のマス [1376,410,340,100]。
// 4: 矢印 ([1211,540] から [1211,610])・([1546,540] から [1546,610])、札 [1066,620,290,60]・[1401,620,290,60]、「?」 [1186〜1236 / 1521〜1571, 700〜780]。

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
} from "./hours-parts";

function MethodTag({ cx, color, p }: { cx: number; color: string; p: number }) {
  return <TypeTag x={cx - 145} y={620} w={290} color={color} label="closingHour()" p={p} />;
}

export default function HoursOneArray({ beats }: MotionProps) {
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
          { line: 0, text: "DeskHours[]", color: pink, from: beats[0].start, to: beats[1].start },
          {
            line: 1,
            text: "new DeskHours()",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 2,
            text: "new WeekendHours()",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 4, text: "hours.map", color: pink, from: beats[3].start, to: beats[4].start },
          { line: 5, text: "entry.closingHour()", color: pink, from: beats[4].start },
        ]}
      />
      <NameTag x={1030} y={270} w={160} color={ink} label="hours" p={opening} />
      <TypeTag x={1210} y={270} w={290} color={blue} label="DeskHours[]" p={opening} />
      <ArrayFrame x={1030} y={390} w={760} h={140} p={opening} />
      {index(1211, "0")}
      {index(1546, "1")}
      <Cell x={1076} y={410} w={270} h={100} color={blue} label="DeskHours" p={blueIn} />
      <Cell
        x={1376}
        y={410}
        w={340}
        h={100}
        color={violet}
        label="WeekendHours"
        sub="extends DeskHours"
        p={violetIn}
      />
      <Arrow from={[1211, 540]} to={[1211, 610]} color={blue} p={call} />
      <Arrow from={[1546, 540]} to={[1546, 610]} color={violet} p={call} />
      <MethodTag cx={1211} color={blue} p={call} />
      <MethodTag cx={1546} color={violet} p={call} />
      {[1211, 1546].map((cx) => (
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
