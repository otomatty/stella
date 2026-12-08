// 文と動きの対応 (左にコード、右に型の札と値の札)
// 0 「項目の値を受け取る引数 value は、unknown で書きます。」2 行目を明るくする。図に「key」の行 (K の札)
//   と「value」の行 (unknown の札) が出る。
// 1 「pages に、文字列の「多い」を渡してみます。」6 行目を明るくし、"pages" と "多い" に青の下線。青の札 "pages"・"多い" が出る。
// 2 「unknown にはどんな値も入るので、「多い」もそのまま受け取られます。」unknown に下線 (ピンク)。
//   ピンクの帯「どんな値でも入る」が出る。
// 3 「表示すると、pages が「多い」になっています。」7 行目を明るくする。下の行「pages」に number の札と、ピンクの「多い」の札。
// 4 「value の型が、項目の型とつながっていないからです。」3 行目に戻って 2 行目を明るくし、value 行の unknown の札にピンクの枠。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,260,976,~390]、1 行 39px)
// 0: key の行 [1056,200,720,72]、value の行 [1056,360,720,72]。型の札 [1230,200,250,72]・[1230,360,250,72]。
// 1: 値の札 [1560,200,250,72]・[1560,360,250,72]。
// 2: 帯 [1180,470,560,52]。
// 3: pages の行 [1056,590,720,72]、number の札 [1230,590,250,72]、「多い」 [1560,590,250,72]。
// 4: 枠 [1221,351,268,90]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  blue,
  Canvas,
  Cross,
  PinkTag,
  pink,
  RowLabel,
  TypeChip,
  useMotionTime,
  ValueChip,
  violet,
} from "./value-parts";

const wrongLines = [
  "function setField<T, K extends keyof T>(",
  "  item: T, key: K, value: unknown,",
  "): T {",
  "  return { ...item, [key]: value };",
  "}",
  'const wrong = setField(book, "pages", "多い");',
  "console.log(wrong.pages); // => 多い",
];

export default function UnknownWrong({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 2.4, 3.0, 2.4, 2.6]);
  const rows = progress(0, 0.3, 0.9);
  const values = progress(1, 0.4, 1.0);
  const band = progress(2, 0.5, 1.0);
  const result = progress(3, 0.3, 0.9);
  const hot = progress(3, 0.9, 1.3);
  const frame = progress(4, 0.2, 0.7);
  return (
    <Canvas>
      <CodePane
        lines={wrongLines}
        x={24}
        y={260}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [5] },
          { at: beats[2].start, lines: [1, 5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [1] },
        ]}
        underlines={[
          { line: 5, text: '"pages"', color: blue, from: beats[1].start + 0.3 },
          { line: 5, text: '"多い"', color: blue, from: beats[1].start + 0.6 },
          { line: 1, text: "unknown", color: pink, from: beats[2].start + 0.3 },
        ]}
      />
      <RowLabel x={1056} y={236} label="key" opacity={rows} />
      <TypeChip x={1230} y={200} width={250} label="K" color={violet} opacity={rows} />
      <RowLabel x={1056} y={396} label="value" opacity={rows} />
      <TypeChip
        x={1230}
        y={360}
        width={250}
        label="unknown"
        color="#6B6B76"
        opacity={rows}
        frame={frame}
      />
      <Arrow x1={1490} x2={1550} y={236} opacity={values} />
      <Arrow x1={1490} x2={1550} y={396} opacity={values} />
      <ValueChip x={1560} y={200} width={250} label={'"pages"'} opacity={values} />
      <ValueChip
        x={1560}
        y={360}
        width={250}
        label={'"多い"'}
        opacity={values}
        family="Noto Sans JP"
      />
      <PinkTag x={1180} y={470} width={560} label="どんな値でも入る" opacity={band} />
      <RowLabel x={1056} y={626} label="pages" opacity={result} />
      <TypeChip x={1230} y={590} width={250} label="number" color="#6B6B76" opacity={result} />
      <ValueChip
        x={1560}
        y={590}
        width={250}
        label={'"多い"'}
        opacity={result}
        hot={hot}
        family="Noto Sans JP"
      />
      <Cross x={1520} y={626} opacity={hot} />
    </Canvas>
  );
}
