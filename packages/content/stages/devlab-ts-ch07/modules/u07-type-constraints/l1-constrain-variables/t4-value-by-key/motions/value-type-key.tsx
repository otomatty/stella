// 文と動きの対応 (左にコード、右に型の札。前の場面の key の行と value の行の位置から続ける)
// 0 「コードでは、ページ数の欄に入れる値は、引数 value です。」2 行目を明るくし、value に青の下線。
//   図に key の行 (K の札) と value の行 (unknown の札) が出る。
// 1 「unknown をやめて、型を T[K] にします。」2 行目を「value: T[K],」へ書き換える。value 行の札が unknown から T[K] (紫) に替わる。
// 2 「T[K] は、T の中の K の項目の値の型です。」T[K] に紫の下線。下の行に「T = Book」「K = "pages"」の札と
//   「T[K] = number」の札が出て、最後の札にピンクの枠。
// 3 「K が pages のとき、value の型は number になります。」value 行の札の下に「= number」が出る。枠は value 行の札へ移る。
// 4 「K が title のときは、value の型は string になります。」"pages" が "title" に替わり、「= string」に替わる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,~230]、1 行 39px)
// 0: key の行 [1056,200,720,72]、value の行 [1056,380,720,72]。
// 1: T[K] の札 [1230,380,250,72]。
// 2: 札 [1056,600,250,72]・[1336,600,250,72]・[1616,600,260,72]。
// 3: 「= number」 [1230,462,250,40]、枠 [1221,371,268,90]。
// 4: 「= string」 [1230,462,250,40]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  blue,
  Canvas,
  mono,
  monoStyle,
  RowLabel,
  TypeChip,
  useMotionTime,
  ValueChip,
  violet,
} from "./value-parts";

const lines = [
  "function setField<T, K extends keyof T>(",
  "  item: T, key: K, value: unknown,",
  "): T {",
  "  return { ...item, [key]: value };",
  "}",
];

function Sub({ x, y, text, opacity }: { x: number; y: number; text: string; opacity: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={mono}
      fontWeight={700}
      fontSize={30}
      fill={violet}
      opacity={opacity}
      style={monoStyle}
    >
      {text}
    </text>
  );
}

export default function ValueTypeKey({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.6, 2.4, 2.8, 2.8, 2.8]);
  const rows = progress(0, 0.3, 0.9);
  const swap = progress(1, 0.3, 0.9);
  const defs = progress(2, 0.4, 1.0);
  const frameKey = progress(2, 1.0, 1.4) * (1 - progress(3, 0.2, 0.5));
  const frameValue = progress(3, 0.3, 0.8);
  const number = progress(3, 0.4, 0.9);
  const toTitle = progress(4, 0.2, 0.8);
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
          { at: beats[0].start, lines: [1] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[
          { line: 1, text: "value", color: blue, from: beats[0].start + 0.3, to: beats[1].start },
          { line: 1, text: "T[K]", color: violet, from: beats[2].start },
        ]}
        swaps={[{ line: 1, to: "  item: T, key: K, value: T[K],", at: beats[1].start + 0.3 }]}
      />
      <RowLabel x={1056} y={236} label="key" opacity={rows} />
      <TypeChip x={1230} y={200} width={250} label="K" color={violet} opacity={rows} />
      <Arrow x1={1490} x2={1550} y={236} opacity={rows} />
      <ValueChip x={1560} y={200} width={250} label={'"pages"'} opacity={rows * (1 - toTitle)} />
      <ValueChip x={1560} y={200} width={250} label={'"title"'} opacity={toTitle} />
      <RowLabel x={1056} y={416} label="value" opacity={rows} />
      <TypeChip
        x={1230}
        y={380}
        width={250}
        label="unknown"
        color="#6B6B76"
        opacity={rows * (1 - swap)}
      />
      <TypeChip
        x={1230}
        y={380}
        width={250}
        label="T[K]"
        color={violet}
        opacity={swap}
        frame={frameValue}
      />
      <Sub x={1355} y={486} text="= number" opacity={number * (1 - toTitle)} />
      <Sub x={1355} y={486} text="= string" opacity={toTitle} />
      <TypeChip
        x={1056}
        y={600}
        width={250}
        label="T = Book"
        color={violet}
        opacity={defs}
        fontSize={28}
      />
      <TypeChip
        x={1336}
        y={600}
        width={250}
        label={'K = "pages"'}
        color={violet}
        opacity={defs * (1 - toTitle)}
        fontSize={28}
      />
      <TypeChip
        x={1336}
        y={600}
        width={250}
        label={'K = "title"'}
        color={violet}
        opacity={toTitle}
        fontSize={28}
      />
      <TypeChip
        x={1616}
        y={600}
        width={260}
        label="T[K] = number"
        color={violet}
        opacity={defs * (1 - toTitle)}
        fontSize={28}
        frame={frameKey}
      />
      <TypeChip
        x={1616}
        y={600}
        width={260}
        label="T[K] = string"
        color={violet}
        opacity={toTitle}
        fontSize={28}
      />
    </Canvas>
  );
}
